"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { EggDonorRegistration } from "@/models/EggDonorRegistration";
import { SpermDonorRegistration } from "@/models/SpermDonorRegistration";
import { PreviousDonor } from "@/models/PreviousDonor";

import { Notification } from "@/models/Notification";
import { escapeRegex } from "@/lib/sanitize";
import {
  getDonorSession,
  isDonorSessionOwner,
  normalizeDigits,
  normalizePhone10,
  setDonorSessionCookie,
} from "@/lib/donor-session";
import {
  checkDuplicateBeforeSubmit,
  enforceVerifiedDonorIdentity,
  evaluateReferralReward,
  GENERIC_DUPLICATE_REGISTRATION_ERROR,
} from "@/features/donor-registration/utils/registration-security";

function generateEggRegistrationId(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  const ts = Date.now().toString().slice(-4);
  return `MED-ED-${year}-${rand}${ts}`;
}

export async function createDraftEggRegistrationAction(bodyData: any) {
  try {
    const donorSession = await getDonorSession();
    if (!donorSession) {
      return {
        success: false,
        error: "Unauthorized: Please complete WhatsApp OTP verification before starting registration.",
      };
    }

    await connectToDatabase();

    const { personalInfo, contactInfo, referral } = bodyData || {};

    const aadhaar = normalizeDigits(personalInfo?.aadhaarNumber?.toString()) || donorSession.aadhaar;
    const phone = normalizePhone10(contactInfo?.mobileNumber?.toString()) || donorSession.phone;
    const email = contactInfo?.emailAddress?.toString().trim().toLowerCase();

    if (donorSession.phone && phone && phone !== donorSession.phone) {
      return {
        success: false,
        error: "Forbidden: Mobile number does not match your verified OTP session.",
      };
    }
    if (donorSession.aadhaar && aadhaar && aadhaar !== donorSession.aadhaar) {
      return {
        success: false,
        error: "Forbidden: Aadhaar number does not match your verified OTP session.",
      };
    }

    if (aadhaar || phone || email) {
      // 0. Check Historical / Previous Donor Records
      if (aadhaar || phone) {
        const prevMatch = await PreviousDonor.findOne({
          $or: [
            ...(aadhaar ? [{ "personalInfo.aadhaarNumber": aadhaar }] : []),
            ...(phone ? [{ "contactInfo.mobileNumber": phone }] : []),
          ],
        });
        if (prevMatch) {
          return {
            success: false,
            isSubmitted: true,
            error: GENERIC_DUPLICATE_REGISTRATION_ERROR,
          };
        }
      }

      const orQuery: any[] = [];
      if (aadhaar) orQuery.push({ "personalInfo.aadhaarNumber": aadhaar });
      if (phone) orQuery.push({ "contactInfo.mobileNumber": phone });
      if (email) orQuery.push({ "contactInfo.emailAddress": email });

      // 1. Strict Duplicate Check: If already registered across any registry, reject
      const registries = [
        { name: "Egg Donor Registry", model: EggDonorRegistration },
        { name: "Sperm Donor Registry", model: SpermDonorRegistration },
      ];

      for (const reg of registries) {
        const alreadySubmitted = await reg.model.findOne({
          $or: orQuery,
          status: { $nin: ["DRAFT", "REJECTED"] },
        });

        if (alreadySubmitted) {
          return {
            success: false,
            isSubmitted: true,
            error: GENERIC_DUPLICATE_REGISTRATION_ERROR,
          };
        }
      }

      // 2. Draft Resume: Both Aadhaar AND Mobile Phone must match to resume an existing draft
      // Prevents PII exposure where an attacker with only a target's phone number could extract their draft
      let existingDraft = null;
      if (aadhaar && phone) {
        existingDraft = await EggDonorRegistration.findOne({
          "personalInfo.aadhaarNumber": aadhaar,
          "contactInfo.mobileNumber": phone,
          status: "DRAFT",
        }).sort({ updatedAt: -1 });
      }

      if (existingDraft) {
        let modified = false;
        if (email && !existingDraft.contactInfo?.emailAddress) {
          existingDraft.contactInfo = { ...(existingDraft.contactInfo || {}), emailAddress: email };
          modified = true;
        }
        if (phone && !existingDraft.contactInfo?.mobileNumber) {
          existingDraft.contactInfo = { ...(existingDraft.contactInfo || {}), mobileNumber: phone };
          modified = true;
        }
        if (modified) {
          await existingDraft.save();
        }
        await setDonorSessionCookie({
          phone: donorSession.phone || phone,
          aadhaar: donorSession.aadhaar || aadhaar,
          registrationId: existingDraft.registrationId,
        });
        return {
          success: true,
          registrationId: existingDraft.registrationId,
          isExisting: true,
          registration: JSON.parse(JSON.stringify(existingDraft)),
        };
      }
    }

    const registrationId = generateEggRegistrationId();

    const rawAgentCode = (bodyData?.agentCode || (referral?.sourceReferralType === "Refer" ? referral?.patientOrDonorId : null) || "").toString().trim().toUpperCase();
    let linkedAgentId = null;
    if (rawAgentCode) {
      try {
        const escapedCode = escapeRegex(rawAgentCode);
        const { Agent } = await import("@/models/Agent");
        const ag = await Agent.findOne({
          $or: [
            { referName: rawAgentCode },
            { agentCode: rawAgentCode },
            { referName: new RegExp(`^${escapedCode}$`, "i") },
            { agentCode: new RegExp(`^${escapedCode}$`, "i") },
            { fullName: new RegExp(`^${escapedCode}$`, "i") }
          ]
        });
        if (ag) linkedAgentId = ag._id;
      } catch {}
    }

    const newRecord = await EggDonorRegistration.create({
      registrationId,
      donorType: "egg",
      agentCode: rawAgentCode || undefined,
      agentId: linkedAgentId || undefined,
      status: "DRAFT",
      currentStep: 1,
      personalInfo: {
        ...personalInfo,
        aadhaarNumber: aadhaar || personalInfo?.aadhaarNumber,
        gender: "Female",
      },
      contactInfo: {
        ...(contactInfo || {}),
        emailAddress: email || contactInfo?.emailAddress || "",
        mobileNumber: phone || contactInfo?.mobileNumber || "",
      },
      referral: referral || {},
    });

    await setDonorSessionCookie({
      phone: donorSession.phone || phone,
      aadhaar: donorSession.aadhaar || aadhaar,
      registrationId,
    });

    return {
      success: true,
      registrationId,
      isExisting: false,
      registration: JSON.parse(JSON.stringify(newRecord)),
    };
  } catch (error: any) {
    console.error("Create draft egg registration error:", error);
    return { success: false, error: "Failed to create egg donor draft registration." };
  }
}

export async function findEggDraftAction(identifier: string) {
  try {
    const donorSession = await getDonorSession();
    if (!donorSession) {
      return {
        success: false,
        error: "Unauthorized: Please verify your mobile number via OTP to resume a draft.",
      };
    }

    await connectToDatabase();
    const clean = typeof identifier === "string" ? identifier.trim() : "";

    // Only look up drafts belonging to the verified OTP session
    const ownerFilter: any[] = [];
    if (donorSession.phone && donorSession.phone.length === 10) {
      ownerFilter.push({ "contactInfo.mobileNumber": donorSession.phone });
    }
    if (donorSession.aadhaar && donorSession.aadhaar.length === 12) {
      ownerFilter.push({ "personalInfo.aadhaarNumber": donorSession.aadhaar });
    }
    if (ownerFilter.length === 0) {
      return { success: false, error: "Unauthorized: Invalid donor session." };
    }

    const query: any = { $and: [{ $or: ownerFilter }] };
    if (clean) {
      const cleanDigits = normalizeDigits(clean);
      const idMatch: any[] = [{ registrationId: new RegExp(`^${escapeRegex(clean)}$`, "i") }];
      if (cleanDigits.length === 10) idMatch.push({ "contactInfo.mobileNumber": cleanDigits });
      if (cleanDigits.length === 12) idMatch.push({ "personalInfo.aadhaarNumber": cleanDigits });
      query.$and.push({ $or: idMatch });
    }

    const draft = await EggDonorRegistration.findOne({
      ...query,
      status: "DRAFT",
    }).sort({ updatedAt: -1 });

    if (draft) {
      await setDonorSessionCookie({
        phone: donorSession.phone,
        aadhaar: donorSession.aadhaar,
        registrationId: draft.registrationId,
      });
      return {
        success: true,
        registration: JSON.parse(JSON.stringify(draft)),
      };
    }

    const submitted = await EggDonorRegistration.findOne({
      ...query,
      status: { $ne: "DRAFT" },
    }).sort({ updatedAt: -1 });

    if (submitted) {
      return {
        success: false,
        error: `Registration ${submitted.registrationId} was already submitted (Status: ${submitted.status}). You do not need to resume it.`,
      };
    }

    return {
      success: false,
      error: "No incomplete draft found for your verified credentials.",
    };
  } catch (error: any) {
    console.error("Find egg draft error:", error);
    return { success: false, error: "Failed to find egg donor draft." };
  }
}

export async function getEggRegistrationAction(id: string) {
  try {
    await connectToDatabase();
    const cleanId = String(id || "").trim();
    if (!cleanId) {
      return { success: false, error: "Egg donor registration ID is required." };
    }

    const orClauses: any[] = [
      { registrationId: cleanId },
      { registrationId: new RegExp(`^${escapeRegex(cleanId)}$`, "i") },
    ];
    if (/^[0-9a-fA-F]{24}$/.test(cleanId)) {
      orClauses.push({ _id: cleanId });
    }

    const registration = await EggDonorRegistration.findOne({ $or: orClauses });
    if (!registration) {
      return { success: false, error: "Egg donor registration not found." };
    }

    // If registration is not DRAFT (i.e. already submitted), sanitize PII for public tracking
    if (registration.status !== "DRAFT") {
      const rawName = registration.personalInfo?.fullName || "Candidate Donor";
      const nameParts = rawName.trim().split(" ");
      const maskedName = nameParts.length > 1 
        ? `${nameParts[0]} ${nameParts[nameParts.length - 1][0]}.` 
        : nameParts[0];

      const sanitized = {
        registrationId: registration.registrationId,
        donorType: registration.donorType,
        status: registration.status,
        currentStep: registration.currentStep,
        createdAt: registration.createdAt,
        updatedAt: registration.updatedAt,
        personalInfo: {
          fullName: maskedName,
          bloodGroup: registration.personalInfo?.bloodGroup || "—",
          gender: registration.personalInfo?.gender || "Female",
        },
        contactInfo: {
          city: registration.contactInfo?.city || "—",
          state: registration.contactInfo?.state || "—",
        },
      };
      return {
        success: true,
        registration: sanitized,
      };
    }

    // Draft access requires verified OTP session ownership
    const donorSession = await getDonorSession();
    if (
      !donorSession ||
      !isDonorSessionOwner(donorSession, {
        registrationId: registration.registrationId,
        mobileNumber: registration.contactInfo?.mobileNumber,
        aadhaarNumber: registration.personalInfo?.aadhaarNumber,
      })
    ) {
      return {
        success: false,
        error: "Unauthorized: OTP verification is required to access this draft registration.",
      };
    }

    return {
      success: true,
      registration: JSON.parse(JSON.stringify(registration)),
    };
  } catch (error: any) {
    console.error("Get egg registration error:", error);
    return { success: false, error: "Failed to load egg donor registration." };
  }
}

export async function updateEggRegistrationStepAction(id: string, stepData: any) {
  try {
    const donorSession = await getDonorSession();
    if (!donorSession) {
      return { success: false, error: "Unauthorized: OTP verification is required." };
    }

    await connectToDatabase();

    const existing = await EggDonorRegistration.findOne({ registrationId: id });
    if (!existing) {
      return { success: false, error: "Egg donor registration not found." };
    }
    if (
      !isDonorSessionOwner(donorSession, {
        registrationId: existing.registrationId,
        mobileNumber: existing.contactInfo?.mobileNumber,
        aadhaarNumber: existing.personalInfo?.aadhaarNumber,
      })
    ) {
      return { success: false, error: "Forbidden: You are not authorized to update this registration." };
    }

    const safeStepData = stepData && typeof stepData === "object" ? stepData : {};
    const identityCheck = enforceVerifiedDonorIdentity(donorSession, safeStepData, existing);
    if (!identityCheck.ok) {
      return { success: false, error: identityCheck.error };
    }

    const update: any = {};
    const allowedKeys = [
      "personalInfo", "contactInfo", "medicalInfo", "donorInfo",
      "labReports", "documents",
      "emergencyContact", "consent", "referral", "agentCode", "currentStep",
    ];

    for (const key of allowedKeys) {
      if (safeStepData[key] !== undefined) {
        if (typeof safeStepData[key] === "object" && !Array.isArray(safeStepData[key]) && safeStepData[key] !== null) {
          for (const [subKey, subVal] of Object.entries(safeStepData[key])) {
            if (subVal !== undefined) {
              update[`${key}.${subKey}`] = subVal;
            }
          }
        } else {
          update[key] = safeStepData[key];
        }
      }
    }

    // Lock OTP-verified Aadhaar and mobile number
    if (identityCheck.verifiedAadhaar) {
      update["personalInfo.aadhaarNumber"] = identityCheck.verifiedAadhaar;
    }
    if (identityCheck.verifiedPhone) {
      update["contactInfo.mobileNumber"] = identityCheck.verifiedPhone;
    }

    // Auto-link Refer partner if Refer Name or code provided
    const referIdToLink = update.agentCode || (safeStepData.referral?.sourceReferralType === "Refer" ? safeStepData.referral?.patientOrDonorId : null);
    if (referIdToLink) {
      const cleanCode = String(referIdToLink).trim().toUpperCase();
      const escapedCode = escapeRegex(cleanCode);
      update.agentCode = cleanCode;
      try {
        const { Agent } = await import("@/models/Agent");
        const ag = await Agent.findOne({
          $or: [
            { referName: cleanCode },
            { agentCode: cleanCode },
            { referName: new RegExp(`^${escapedCode}$`, "i") },
            { agentCode: new RegExp(`^${escapedCode}$`, "i") },
            { fullName: new RegExp(`^${escapedCode}$`, "i") }
          ]
        });
        if (ag) {
          update.agentId = ag._id;
          update.agentCode = ag.referName || ag.agentCode;
          if (!update["referral.referrerName"]) {
            update["referral.referrerName"] = ag.fullName;
          }
        }
      } catch (err) {
        console.warn("Agent lookup error:", err);
      }
    }

    // Enforce female gender for egg donor
    if (update["personalInfo.gender"]) {
      update["personalInfo.gender"] = "Female";
    }

    // Enforce update only on DRAFT status (locked post-submission)
    const updated = await EggDonorRegistration.findOneAndUpdate(
      { registrationId: id, status: "DRAFT" },
      { $set: update },
      { returnDocument: 'after' }
    );

    if (!updated) {
      return { success: false, error: "Registration record not found or has already been submitted for review." };
    }

    return {
      success: true,
      registrationId: updated.registrationId,
      currentStep: updated.currentStep,
    };
  } catch (error: any) {
    console.error("Update egg registration step error:", error);
    return { success: false, error: "Failed to save egg donor registration progress." };
  }
}

export async function submitEggRegistrationAction(id: string, bodyData: any) {
  try {
    const donorSession = await getDonorSession();
    if (!donorSession) {
      return { success: false, error: "Unauthorized: OTP verification is required." };
    }

    await connectToDatabase();

    const registration = await EggDonorRegistration.findOne({ registrationId: id });
    if (!registration) {
      return { success: false, error: "Egg donor registration not found." };
    }
    if (
      !isDonorSessionOwner(donorSession, {
        registrationId: registration.registrationId,
        mobileNumber: registration.contactInfo?.mobileNumber,
        aadhaarNumber: registration.personalInfo?.aadhaarNumber,
      })
    ) {
      return { success: false, error: "Forbidden: You are not authorized to submit this registration." };
    }

    // Prevent duplicate submission and multiple agent stats increments
    if (registration.status !== "DRAFT") {
      return { success: false, error: "This registration has already been submitted and is currently under review." };
    }

    const safeBody = bodyData && typeof bodyData === "object" ? bodyData : {};
    const identityCheck = enforceVerifiedDonorIdentity(donorSession, safeBody, registration);
    if (!identityCheck.ok) {
      return { success: false, error: identityCheck.error };
    }

    const allowedKeys = [
      "personalInfo", "contactInfo", "medicalInfo", "donorInfo",
      "labReports", "documents",
      "emergencyContact", "consent", "referral",
    ];

    const mergedSections: Record<string, any> = {};
    for (const key of allowedKeys) {
      const existingSection = (registration as any)[key]?.toObject?.() || (registration as any)[key] || {};
      if (safeBody[key] && typeof safeBody[key] === "object" && !Array.isArray(safeBody[key])) {
        mergedSections[key] = { ...existingSection, ...safeBody[key] };
      } else {
        mergedSections[key] = existingSection;
      }
    }

    mergedSections.personalInfo = {
      ...(mergedSections.personalInfo || {}),
      gender: "Female",
      ...(identityCheck.verifiedAadhaar ? { aadhaarNumber: identityCheck.verifiedAadhaar } : {}),
    };
    mergedSections.contactInfo = {
      ...(mergedSections.contactInfo || {}),
      ...(identityCheck.verifiedPhone ? { mobileNumber: identityCheck.verifiedPhone } : {}),
    };

    const dupCheck = await checkDuplicateBeforeSubmit({
      aadhaar: mergedSections.personalInfo?.aadhaarNumber,
      phone: mergedSections.contactInfo?.mobileNumber,
      email: mergedSections.contactInfo?.emailAddress,
      excludeRegistrationId: registration.registrationId,
    });
    if (dupCheck.isDuplicate) {
      return { success: false, isSubmitted: true, error: dupCheck.error };
    }

    const finalAgentCode =
      safeBody.agentCode ||
      (safeBody.referral?.sourceReferralType === "Refer" ? safeBody.referral?.patientOrDonorId : null) ||
      registration.agentCode ||
      null;

    let resolvedAgent: any = null;
    const setPayload: Record<string, any> = {
      ...mergedSections,
      status: "SUBMITTED",
      currentStep: 9,
      submittedAt: new Date(),
    };

    if (finalAgentCode) {
      const cleanCode = String(finalAgentCode).trim().toUpperCase();
      const escapedCode = escapeRegex(cleanCode);
      setPayload.agentCode = cleanCode;
      try {
        const { Agent } = await import("@/models/Agent");
        resolvedAgent = await Agent.findOne({
          $or: [
            { referName: cleanCode },
            { agentCode: cleanCode },
            { referName: new RegExp(`^${escapedCode}$`, "i") },
            { agentCode: new RegExp(`^${escapedCode}$`, "i") },
            { fullName: new RegExp(`^${escapedCode}$`, "i") }
          ]
        }).select("_id referName agentCode").lean();
        if (resolvedAgent) {
          setPayload.agentId = resolvedAgent._id;
          setPayload.agentCode = resolvedAgent.referName || resolvedAgent.agentCode;
        }
      } catch (agErr) {
        console.warn("Agent lookup warning:", agErr);
      }
    }

    // Atomic state transition from DRAFT -> SUBMITTED prevents TOCTOU double submission
    const submitted = await EggDonorRegistration.findOneAndUpdate(
      { registrationId: id, status: "DRAFT" },
      { $set: setPayload },
      { returnDocument: "after" }
    );

    if (!submitted) {
      return { success: false, error: "This registration has already been submitted and is currently under review." };
    }

    if (resolvedAgent?._id) {
      try {
        const { Agent } = await import("@/models/Agent");
        await Agent.updateOne(
          { _id: resolvedAgent._id },
          { $inc: { "stats.totalEggDonors": 1 } }
        );
      } catch (agErr) {
        console.warn("Agent stats update warning:", agErr);
      }
    }

    // Create system notification
    try {
      const notif = await Notification.create({
        title: "New Egg Donor Registration",
        message: `A new female oocyte donor registration (${submitted.registrationId}) has been submitted by ${submitted.personalInfo?.fullName || "Donor"}.`,
        type: "REGISTRATION",
        referenceId: submitted.registrationId,
      });

      const { pusherServer } = await import("@/lib/pusher");
      await pusherServer.trigger("notifications", "new_notification", notif);
    } catch (e) {
      console.warn("Notification error:", e);
    }

    // Process referral if applicable (using merged draft + submit referral data)
    const effectiveReferral = submitted.referral || safeBody.referral;
    if (effectiveReferral?.sourceReferralType) {
      try {
        const srcType = effectiveReferral.sourceReferralType;
        const { rewardEligible, rewardAmount, rewardStatus } = await evaluateReferralReward(
          "egg",
          effectiveReferral,
          setPayload.agentCode || finalAgentCode
        );

        const { Referral } = await import("@/models/Referral");
        await Referral.findOneAndUpdate(
          { referredRegistrationId: id },
          {
            $set: {
              sourceReferralType: srcType,
              referrerName: effectiveReferral.referrerName || "Anonymous",
              patientOrDonorId: effectiveReferral.patientOrDonorId,
              mobileNumber: effectiveReferral.mobileNumber,
              relationship: effectiveReferral.relationship,
              clinicName: effectiveReferral.clinicName,
              department: effectiveReferral.department,
              employeeId: effectiveReferral.employeeId,
              otherSourceDetails: effectiveReferral.otherSourceDetails,
              referredDonorName: submitted.personalInfo?.fullName || "Altruistic Donor",
              rewardEligible,
              rewardAmount,
              rewardStatus,
            },
          },
          { upsert: true, returnDocument: 'after' }
        );
      } catch (refErr) {
        console.warn("Referral processing error:", refErr);
      }
    }

    return {
      success: true,
      registration: JSON.parse(JSON.stringify(submitted)),
    };
  } catch (error: any) {
    console.error("Submit egg registration error:", error);
    return { success: false, error: "Failed to submit egg donor registration." };
  }
}
