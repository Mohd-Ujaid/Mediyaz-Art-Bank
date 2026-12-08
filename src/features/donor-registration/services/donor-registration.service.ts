import { connectToDatabase } from "@/lib/mongodb";
import { EggDonorRegistration } from "@/models/EggDonorRegistration";
import { SpermDonorRegistration } from "@/models/SpermDonorRegistration";
import { Notification } from "@/models/Notification";
import { Hospital } from "@/models/Hospital";
import { Agent } from "@/models/Agent";
import { escapeRegex } from "@/lib/sanitize";
import { isDonorSessionOwner } from "@/lib/donor-session";
import {
  checkDuplicateBeforeSubmit,
  enforceVerifiedDonorIdentity,
  evaluateReferralReward,
} from "@/features/donor-registration/utils/registration-security";

function generateRegistrationId(donorType: string): string {
  const prefix = donorType === "egg" ? "MED-ED" : "MED-SD";
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  const ts = Date.now().toString().slice(-4);
  return `${prefix}-${year}-${rand}${ts}`;
}

async function findRegistrationInModels(id: string) {
  // Check sperm prefix first
  if (id.startsWith("MED-SD") || id.startsWith("SPM")) {
    const spermDoc = await SpermDonorRegistration.findOne({
      $or: [
        { registrationId: id },
        { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }
      ]
    });
    if (spermDoc) return { registration: spermDoc, model: SpermDonorRegistration, donorType: "sperm" as const };
  }

  const eggDoc = await EggDonorRegistration.findOne({
    $or: [
      { registrationId: id },
      { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }
    ]
  });
  if (eggDoc) return { registration: eggDoc, model: EggDonorRegistration, donorType: "egg" as const };

  const spermDoc = await SpermDonorRegistration.findOne({
    $or: [
      { registrationId: id },
      { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }
    ]
  });
  if (spermDoc) return { registration: spermDoc, model: SpermDonorRegistration, donorType: "sperm" as const };

  return null;
}

export async function createDraftRegistration(donorType: string, bodyData: any) {
  await connectToDatabase();

  if (!donorType || !["sperm", "egg"].includes(donorType)) {
    throw new Error("Valid donorType (sperm/egg) is required.");
  }

  const Model = donorType === "egg" ? EggDonorRegistration : SpermDonorRegistration;

  const {
    personalInfo, contactInfo, medicalInfo, donorInfo,
    labReports, documents, emergencyContact, consent, referral
  } = bodyData;

  const aadhaarNum = personalInfo?.aadhaarNumber?.trim();
  const mobileNum = contactInfo?.mobileNumber?.trim();
  const emailAddr = contactInfo?.emailAddress?.trim().toLowerCase();
  const cleanAgentCode = donorType === "egg" ? (bodyData.agentCode
    ? String(bodyData.agentCode).trim().toUpperCase()
    : (bodyData.referral?.sourceReferralType === "Agent / Referral Partner" && bodyData.referral?.patientOrDonorId
        ? String(bodyData.referral.patientOrDonorId).trim().toUpperCase()
        : undefined)) : undefined;

  let matchedAgent: any = null;
  let commissionAmount = 0;
  if (cleanAgentCode) {
    matchedAgent = await Agent.findOne({
      $or: [
        { agentCode: new RegExp(`^${escapeRegex(cleanAgentCode)}$`, "i") },
        { mobileNumber: cleanAgentCode }
      ]
    });
    if (matchedAgent) {
      commissionAmount = donorType === "egg"
        ? (matchedAgent.commissionRates?.eggDonorCommission || 5000)
        : (matchedAgent.commissionRates?.spermDonorCommission || 2000);
    }
  }

  if (aadhaarNum || mobileNum || emailAddr) {
    const orQuery: any[] = [];
    if (aadhaarNum) orQuery.push({ "personalInfo.aadhaarNumber": aadhaarNum });
    if (mobileNum) orQuery.push({ "contactInfo.mobileNumber": mobileNum });
    if (emailAddr) orQuery.push({ "contactInfo.emailAddress": emailAddr });

    // Block if already submitted/approved in this specific donor type collection
    const duplicateSubmitted = await Model.findOne({
      $or: orQuery,
      status: { $nin: ["DRAFT", "REJECTED"] }
    });
    if (duplicateSubmitted) {
      let matchedField = "credentials";
      if (duplicateSubmitted.personalInfo?.aadhaarNumber === aadhaarNum) matchedField = "Aadhaar number";
      else if (duplicateSubmitted.contactInfo?.mobileNumber === mobileNum) matchedField = "Mobile number";
      else if (duplicateSubmitted.contactInfo?.emailAddress?.toLowerCase() === emailAddr) matchedField = "Email address";
      throw new Error(`An application with this ${matchedField} has already been registered (ID: ${duplicateSubmitted.registrationId}). Under ART Act regulations, duplicate registrations are not permitted.`);
    }

    // Resume existing draft ONLY when verified Aadhaar AND mobile both match (never email alone)
    const draftMatchQuery: Record<string, any> = { status: "DRAFT" };
    if (aadhaarNum && mobileNum) {
      draftMatchQuery["personalInfo.aadhaarNumber"] = aadhaarNum;
      draftMatchQuery["contactInfo.mobileNumber"] = mobileNum;
    } else if (aadhaarNum) {
      draftMatchQuery["personalInfo.aadhaarNumber"] = aadhaarNum;
    } else if (mobileNum) {
      draftMatchQuery["contactInfo.mobileNumber"] = mobileNum;
    }

    const existingDraft = (aadhaarNum || mobileNum) ? await Model.findOne(draftMatchQuery) : null;
    if (existingDraft) {
      return {
        registrationId: existingDraft.registrationId,
        registration: JSON.parse(JSON.stringify(existingDraft)),
      };
    }
  }

  const registrationId = generateRegistrationId(donorType);

  const initialPayout = matchedAgent ? {
    amount: commissionAmount,
    status: "PENDING",
    notes: `Referred by Agent ${matchedAgent.fullName} (${matchedAgent.agentCode})`
  } : undefined;

  const registration = await Model.create({
    registrationId,
    donorType,
    registrationSource: bodyData.registrationSource || "walk_in",
    createdByEmployee: bodyData.createdByEmployee || null,
    status: "DRAFT",
    currentStep: 1,
    personalInfo: personalInfo || {},
    contactInfo: contactInfo || {},
    medicalInfo: medicalInfo || {},
    donorInfo: donorInfo || {},
    labReports: labReports || {},
    documents: documents || {},
    emergencyContact: emergencyContact || {},
    consent: consent || {},
    referral: referral || {},
    agentCode: cleanAgentCode || null,
    agentId: matchedAgent ? matchedAgent._id : null,
    agentPayout: initialPayout,
  });

  return {
    registrationId: registration.registrationId,
    registration: JSON.parse(JSON.stringify(registration)),
  };
}

/**
 * Admin/Staff: Create a new registration for a walk-in donor directly.
 */
export async function createAdminRegistration(body: {
  donorType: string;
  fullName: string;
  aadhaarNumber: string;
  mobileNumber: string;
  dateOfBirth?: string;
  gender?: string;
  bloodGroup?: string;
  registrationSource?: "walk_in" | "admin_created";
  createdByEmployee?: string;
  adminNotes?: string;
}, session: any) {
  await connectToDatabase();

  const role = session?.user?.role || "";
  if (!["ADMIN", "SUPER_ADMIN", "STAFF"].includes(role)) {
    throw new Error("Unauthorized. Only admin or staff can create walk-in registrations.");
  }

  const { donorType, fullName, aadhaarNumber, mobileNumber } = body;

  if (!donorType || !["sperm", "egg"].includes(donorType)) {
    throw new Error("Valid donorType (sperm/egg) is required.");
  }
  if (!fullName?.trim()) throw new Error("Full name is required.");
  if (!aadhaarNumber || aadhaarNumber.replace(/\D/g, "").length !== 12) {
    throw new Error("Valid 12-digit Aadhaar number is required.");
  }
  if (!mobileNumber || mobileNumber.replace(/\D/g, "").length < 10) {
    throw new Error("Valid mobile number is required.");
  }

  const Model = donorType === "egg" ? EggDonorRegistration : SpermDonorRegistration;

  const existing = await Model.findOne({
    $or: [
      { "personalInfo.aadhaarNumber": aadhaarNumber.replace(/\D/g, "") },
      { "contactInfo.mobileNumber": mobileNumber }
    ]
  });
  if (existing) {
    throw new Error(
      `A registration for this Aadhaar/Mobile already exists: ${existing.registrationId}`
    );
  }

  const registrationId = generateRegistrationId(donorType);

  const registration = await Model.create({
    registrationId,
    donorType,
    registrationSource: body.registrationSource || "admin_created",
    createdByEmployee: body.createdByEmployee || session?.user?.id || null,
    status: "DRAFT",
    currentStep: 1,
    personalInfo: {
      fullName: fullName.trim(),
      aadhaarNumber: aadhaarNumber.replace(/\D/g, ""),
      dateOfBirth: body.dateOfBirth || "",
      gender: body.gender || (donorType === "egg" ? "Female" : "Male"),
      bloodGroup: body.bloodGroup || "",
    },
    contactInfo: {
      mobileNumber,
    },
    adminNotes: body.adminNotes || "",
  });

  return {
    registrationId: registration.registrationId,
    registration: JSON.parse(JSON.stringify(registration)),
  };
}

export async function getRegistrationById(id: string, session: any) {
  await connectToDatabase();
  const found = await findRegistrationInModels(id);

  if (!found) {
    throw new Error("Registration not found.");
  }

  const registration = found.registration;
  const role = session?.user?.role || "";
  const isAdminOrStaff = Boolean(session && ["ADMIN", "SUPER_ADMIN", "STAFF"].includes(role));
  const isOwner = Boolean(
    (session?.donorSession && isDonorSessionOwner(session.donorSession, {
      registrationId: registration.registrationId,
      mobileNumber: registration.contactInfo?.mobileNumber,
      aadhaarNumber: registration.personalInfo?.aadhaarNumber,
    })) ||
    (session?.user && (
      (session.user.email && registration.contactInfo?.emailAddress && session.user.email.toLowerCase() === registration.contactInfo.emailAddress.toLowerCase()) ||
      ((session.user as any)?.phone && registration.contactInfo?.mobileNumber && (session.user as any).phone === registration.contactInfo.mobileNumber)
    ))
  );

  if (isAdminOrStaff || isOwner) {
    return { authorized: true, registration: JSON.parse(JSON.stringify(registration)) };
  }

  // Guest / Unauthenticated: return sanitized profile
  const sanitized = {
    registrationId: registration.registrationId,
    donorType: registration.donorType,
    status: registration.status,
    createdAt: registration.createdAt,
    updatedAt: registration.updatedAt,
    personalInfo: {
      fullName: registration.personalInfo?.fullName ? registration.personalInfo.fullName.replace(/(?<=.).(?=.)/g, "*") : "Altruistic Donor",
      bloodGroup: registration.personalInfo?.bloodGroup || "TBD",
    }
  };

  return { authorized: false, registration: sanitized };
}

export async function updateRegistrationStep(id: string, bodyData: any, session: any) {
  await connectToDatabase();

  const found = await findRegistrationInModels(id);
  if (!found) {
    throw new Error("Registration not found.");
  }

  const registration = found.registration;
  const role = session?.user?.role || "";
  const isAdminOrStaff = ["ADMIN", "SUPER_ADMIN", "STAFF"].includes(role);
  const isOwner = Boolean(
    session?.donorSession && isDonorSessionOwner(session.donorSession, {
      registrationId: registration.registrationId,
      mobileNumber: registration.contactInfo?.mobileNumber,
      aadhaarNumber: registration.personalInfo?.aadhaarNumber,
    })
  );

  if (!isAdminOrStaff && !isOwner) {
    throw new Error("Forbidden: Access denied.");
  }
  if (registration.status !== "DRAFT" && !isAdminOrStaff) {
    throw new Error("Forbidden: Registration has already been submitted and cannot be modified.");
  }

  const safeBody = bodyData && typeof bodyData === "object" ? bodyData : {};

  if (!isAdminOrStaff) {
    const identityCheck = enforceVerifiedDonorIdentity(session?.donorSession, safeBody, registration);
    if (!identityCheck.ok) {
      throw new Error(identityCheck.error);
    }
  }

  const update: any = {};
  const allowedKeys = [
    "personalInfo", "contactInfo", "medicalInfo", "donorInfo",
    "labReports", "documents", "emergencyContact",
    "consent", "referral", "currentStep"
  ];

  for (const key of allowedKeys) {
    if (safeBody[key] !== undefined) {
      if (typeof safeBody[key] === "object" && !Array.isArray(safeBody[key]) && safeBody[key] !== null) {
        for (const [subKey, subVal] of Object.entries(safeBody[key])) {
          update[`${key}.${subKey}`] = subVal;
        }
      } else {
        update[key] = safeBody[key];
      }
    }
  }

  if (!isAdminOrStaff && session?.donorSession) {
    if (session.donorSession.aadhaar) {
      update["personalInfo.aadhaarNumber"] = session.donorSession.aadhaar;
    } else if (registration.personalInfo?.aadhaarNumber) {
      update["personalInfo.aadhaarNumber"] = registration.personalInfo.aadhaarNumber;
    }
    if (session.donorSession.phone) {
      update["contactInfo.mobileNumber"] = session.donorSession.phone;
    } else if (registration.contactInfo?.mobileNumber) {
      update["contactInfo.mobileNumber"] = registration.contactInfo.mobileNumber;
    }
  }

  const updateFilter = isAdminOrStaff
    ? { registrationId: registration.registrationId }
    : { registrationId: registration.registrationId, status: "DRAFT" };

  const updatedRegistration = await found.model.findOneAndUpdate(
    updateFilter,
    { $set: update },
    { returnDocument: 'after' }
  );

  return updatedRegistration ? JSON.parse(JSON.stringify(updatedRegistration)) : null;
}

export async function submitRegistration(id: string, bodyData: any, session: any) {
  await connectToDatabase();

  const found = await findRegistrationInModels(id);
  if (!found) {
    throw new Error("Registration not found.");
  }

  const registration = found.registration;
  const role = session?.user?.role || "";
  const isAdminOrStaff = ["ADMIN", "SUPER_ADMIN", "STAFF"].includes(role);
  const isOwner = Boolean(
    session?.donorSession && isDonorSessionOwner(session.donorSession, {
      registrationId: registration.registrationId,
      mobileNumber: registration.contactInfo?.mobileNumber,
      aadhaarNumber: registration.personalInfo?.aadhaarNumber,
    })
  );

  if (!isAdminOrStaff && !isOwner) {
    throw new Error("Forbidden: Access denied.");
  }
  if (registration.status !== "DRAFT" && !isAdminOrStaff) {
    throw new Error("Forbidden: Registration has already been submitted.");
  }

  const safeBody = bodyData && typeof bodyData === "object" ? bodyData : {};

  if (!isAdminOrStaff) {
    const identityCheck = enforceVerifiedDonorIdentity(session?.donorSession, safeBody, registration);
    if (!identityCheck.ok) {
      throw new Error(identityCheck.error);
    }
  }

  const allowedKeys = [
    "personalInfo", "contactInfo", "medicalInfo", "donorInfo",
    "labReports", "documents", "emergencyContact", "consent", "referral"
  ];

  const mergedFields: Record<string, any> = {};
  for (const key of allowedKeys) {
    const existingSection = (registration as any)[key]?.toObject?.() || (registration as any)[key] || {};
    if (safeBody[key] && typeof safeBody[key] === "object" && !Array.isArray(safeBody[key])) {
      mergedFields[key] = { ...existingSection, ...safeBody[key] };
    } else {
      mergedFields[key] = existingSection;
    }
  }

  if (!isAdminOrStaff && session?.donorSession) {
    mergedFields.personalInfo = {
      ...(mergedFields.personalInfo || {}),
      ...(session.donorSession.aadhaar
        ? { aadhaarNumber: session.donorSession.aadhaar }
        : registration.personalInfo?.aadhaarNumber
        ? { aadhaarNumber: registration.personalInfo.aadhaarNumber }
        : {}),
    };
    mergedFields.contactInfo = {
      ...(mergedFields.contactInfo || {}),
      ...(session.donorSession.phone
        ? { mobileNumber: session.donorSession.phone }
        : registration.contactInfo?.mobileNumber
        ? { mobileNumber: registration.contactInfo.mobileNumber }
        : {}),
    };
  }

  const dupCheck = await checkDuplicateBeforeSubmit({
    aadhaar: mergedFields.personalInfo?.aadhaarNumber,
    phone: mergedFields.contactInfo?.mobileNumber,
    email: mergedFields.contactInfo?.emailAddress,
    excludeRegistrationId: registration.registrationId,
  });
  if (dupCheck.isDuplicate) {
    throw new Error(dupCheck.error || "Duplicate registration detected.");
  }

  const isEgg = found.donorType === "egg";
  const cleanAgentCode = isEgg ? (safeBody.agentCode
    ? String(safeBody.agentCode).trim().toUpperCase()
    : (safeBody.referral?.sourceReferralType === "Agent / Referral Partner" && safeBody.referral?.patientOrDonorId
        ? String(safeBody.referral.patientOrDonorId).trim().toUpperCase()
        : (registration.agentCode || undefined))) : undefined;

  let matchedAgent: any = null;
  let commissionAmount = 0;
  const setPayload: Record<string, any> = {
    ...mergedFields,
    status: "SUBMITTED",
    currentStep: 3,
    submittedAt: new Date(),
  };

  if (cleanAgentCode) {
    setPayload.agentCode = cleanAgentCode;
    try {
      matchedAgent = await Agent.findOne({
        $or: [
          { agentCode: new RegExp(`^${escapeRegex(cleanAgentCode)}$`, "i") },
          { mobileNumber: cleanAgentCode }
        ]
      });
      if (matchedAgent) {
        setPayload.agentId = matchedAgent._id;
        commissionAmount = isEgg
          ? (matchedAgent.commissionRates?.eggDonorCommission || 5000)
          : (matchedAgent.commissionRates?.spermDonorCommission || 2000);
        if (!registration.agentPayout || !registration.agentPayout.amount) {
          setPayload.agentPayout = {
            amount: commissionAmount,
            status: "PENDING",
            notes: `Referred by Agent ${matchedAgent.fullName} (${matchedAgent.agentCode})`
          };
        }
      }
    } catch (agErr) {
      console.warn("Error associating agent during submission:", agErr);
    }
  }

  const submitFilter = isAdminOrStaff
    ? { registrationId: registration.registrationId }
    : { registrationId: registration.registrationId, status: "DRAFT" };

  const submittedDoc = await found.model.findOneAndUpdate(
    submitFilter,
    { $set: setPayload },
    { returnDocument: "after" }
  );

  if (!submittedDoc) {
    throw new Error("Forbidden: Registration has already been submitted.");
  }

  if (matchedAgent) {
    try {
      await Agent.updateOne(
        { _id: matchedAgent._id },
        {
          $inc: {
            ...(isEgg ? { "stats.totalEggDonors": 1 } : { "stats.totalSpermDonors": 1 }),
            "stats.pendingPayout": commissionAmount,
            "stats.totalEarnings": commissionAmount,
          },
        }
      );
    } catch (agErr) {
      console.warn("Error updating agent stats during submission:", agErr);
    }
  }

  const notif = await Notification.create({
    title: "New Donor Registration",
    message: `A new ${submittedDoc.donorType} donor registration (${submittedDoc.registrationId}) has been submitted.`,
    type: "REGISTRATION",
    referenceId: submittedDoc.registrationId,
  });

  try {
    const { pusherServer } = await import("@/lib/pusher");
    await pusherServer.trigger("notifications", "new_notification", notif);
  } catch (pushErr) {
    console.error("Failed to push notification via Pusher:", pushErr);
  }

  // Process referral reward using merged draft + submit referral data
  const effectiveReferral = submittedDoc.referral || safeBody.referral;
  if (effectiveReferral && effectiveReferral.sourceReferralType) {
    const {
      sourceReferralType,
      referrerName,
      patientOrDonorId,
      mobileNumber,
      relationship,
      clinicName,
      department,
      employeeId,
      otherSourceDetails
    } = effectiveReferral;

    const { rewardEligible, rewardAmount, rewardStatus } = await evaluateReferralReward(
      found.donorType,
      effectiveReferral,
      cleanAgentCode
    );

    const Referral = (await import("@/models/Referral")).Referral;
    await Referral.findOneAndUpdate(
      { referredRegistrationId: submittedDoc.registrationId },
      {
        $set: {
          sourceReferralType,
          referrerName: referrerName || "Anonymous",
          patientOrDonorId,
          mobileNumber,
          relationship,
          clinicName,
          department,
          employeeId,
          otherSourceDetails,
          referredDonorName: submittedDoc.personalInfo?.fullName || "Altruistic Donor",
          rewardEligible,
          rewardAmount,
          rewardStatus,
        }
      },
      { upsert: true, returnDocument: 'after' }
    );
  }

  // Trigger completed notification
  try {
    const isEmployee = ["SUPER_ADMIN", "ADMIN", "STAFF", "DOCTOR", "RECEPTIONIST"].includes(role);
    if (!isEmployee) {
      const { triggerWorkflowNotifications } = await import("@/features/notifications/services/workflow-notification.service");
      await triggerWorkflowNotifications(
        "registration_completed",
        submittedDoc.personalInfo?.fullName || "Donor Candidate",
        submittedDoc.contactInfo?.mobileNumber || "",
        {
          registrationId: submittedDoc.registrationId,
          email: submittedDoc.contactInfo?.emailAddress || "",
          interest: submittedDoc.donorType || (isEgg ? "egg" : "sperm"),
          bloodGroup: submittedDoc.personalInfo?.bloodGroup || "N/A"
        }
      );
    }
  } catch (notifErr) {
    console.error("Failed to trigger registration completed notification:", notifErr);
  }

  return JSON.parse(JSON.stringify(submittedDoc));
}

export async function deleteDraftRegistration(id: string, session: any) {
  await connectToDatabase();

  const found = await findRegistrationInModels(id);
  if (!found) {
    throw new Error("Registration not found.");
  }

  const registration = found.registration;
  const role = session?.user?.role || "";
  const isAdminOrStaff = ["ADMIN", "SUPER_ADMIN", "STAFF"].includes(role);
  const isOwner = Boolean(
    (session?.donorSession && isDonorSessionOwner(session.donorSession, {
      registrationId: registration.registrationId,
      mobileNumber: registration.contactInfo?.mobileNumber,
      aadhaarNumber: registration.personalInfo?.aadhaarNumber,
    })) ||
    (session?.user && (
      (session.user.email && registration.contactInfo?.emailAddress && session.user.email.toLowerCase() === registration.contactInfo.emailAddress.toLowerCase()) ||
      ((session.user as any)?.phone && registration.contactInfo?.mobileNumber && (session.user as any).phone === registration.contactInfo.mobileNumber)
    ))
  );

  if (!isAdminOrStaff && !isOwner) {
    throw new Error("Forbidden: Access Denied.");
  }

  if (registration.status !== "DRAFT" && !isAdminOrStaff) {
    throw new Error("Forbidden: Only DRAFT registrations can be deleted.");
  }

  const deleteFilter = isAdminOrStaff
    ? { registrationId: registration.registrationId }
    : { registrationId: registration.registrationId, status: "DRAFT" };

  const result = await found.model.deleteOne(deleteFilter);
  return result.deletedCount > 0;
}

export async function getAdminRegistrations(filters: {
  search?: string;
  donorType?: string;
  status?: string;
  bloodGroup?: string;
  hospital?: string;
  page?: number;
  limit?: number;
}, session: any) {
  if (!session) {
    throw new Error("Unauthorized: Access Denied.");
  }
  const role = (session.user as any).role;
  const permissions = (session.user as any).permissions || [];
  const isAllowed = ["ADMIN", "SUPER_ADMIN", "STAFF", "DOCTOR", "RECEPTIONIST"].includes(role) || permissions.includes("VIEW_REGISTRATIONS") || permissions.includes("VIEW_REG_CHECKS");
  
  if (!isAllowed) {
    throw new Error("Forbidden: Admins or Authorized Staff only.");
  }

  await connectToDatabase();
  const _forceRegisterHospital = Hospital.modelName;

  const isSperm = filters.donorType === "sperm";
  const Model = isSperm ? SpermDonorRegistration : EggDonorRegistration;

  const { search = "", status = "", bloodGroup = "", hospital = "", page = 1, limit = 10 } = filters;
  const skip = (page - 1) * limit;

  const query: any = {};
  if (status) query.status = status;
  if (bloodGroup) query["personalInfo.bloodGroup"] = bloodGroup;
  if (hospital) query.assignedHospital = hospital;

  if (search) {
    const escapedSearch = search.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
    query.$or = [
      { registrationId: { $regex: escapedSearch, $options: "i" } },
      { "personalInfo.fullName": { $regex: escapedSearch, $options: "i" } },
      { "contactInfo.emailAddress": { $regex: escapedSearch, $options: "i" } },
      { "contactInfo.mobileNumber": { $regex: escapedSearch, $options: "i" } },
    ];
  }

  const total = await Model.countDocuments(query);
  const registrationsRaw = await Model.find(query)
    .populate("assignedHospital")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const registrations = registrationsRaw.map((r: any) => JSON.parse(JSON.stringify(r)));

  return {
    registrations,
    pagination: {
      total,
      pages: Math.ceil(total / limit),
      current: page,
      limit
    }
  };
}

export async function updateAdminRegistrationStatus(bodyData: any, session: any) {
  if (!session) {
    throw new Error("Unauthorized: Access Denied.");
  }
  const role = (session.user as any).role;
  const permissions = (session.user as any).permissions || [];
  const isAllowed = ["ADMIN", "SUPER_ADMIN", "STAFF", "DOCTOR", "RECEPTIONIST"].includes(role) || permissions.includes("VIEW_REGISTRATIONS") || permissions.includes("VIEW_REG_CHECKS");

  if (!isAllowed) {
    throw new Error("Forbidden: Admins or Authorized Staff only.");
  }

  await connectToDatabase();
  const { registrationId, status, adminNotes, assignedHospitalId } = bodyData;

  if (!registrationId) {
    throw new Error("Registration ID is required.");
  }

  const found = await findRegistrationInModels(registrationId);
  if (!found) {
    throw new Error("Registration profile not found.");
  }

  const { registration, donorType } = found;
  const oldValues = registration.toObject();
  const statusChanged = status && status !== registration.status;

  if (status) registration.status = status;
  if (adminNotes !== undefined) registration.adminNotes = adminNotes;
  
  if (assignedHospitalId !== undefined) {
    const oldHospitalId = registration.assignedHospital;
    if (String(oldHospitalId) !== String(assignedHospitalId)) {
      const historyEntry = {
        oldHospital: oldHospitalId || null,
        newHospital: assignedHospitalId || null,
        assignedBy: session.user.name || session.user.email,
        assignedAt: new Date(),
        reason: bodyData.reason || "Reassigned by administrator"
      };
      
      if (!registration.assignmentHistory) {
        registration.assignmentHistory = [];
      }
      registration.assignmentHistory.push(historyEntry as any);

      registration.assignedHospital = assignedHospitalId || null;
      registration.assignedBy = assignedHospitalId ? (session.user.name || session.user.email) : null;
      registration.assignedAt = assignedHospitalId ? new Date() : null;
    }
  }
  
  registration.reviewedBy = session.user.name || session.user.email;
  registration.reviewedAt = new Date();
  registration.updatedBy = session.user.name || session.user.email;

  if (status === "APPROVED") {
    const { User, UserRole } = await import("@/models/User");
    
    let user = await User.findOne({ email: registration.contactInfo.emailAddress.toLowerCase() });
    if (!user) {
      user = await User.create({
        name: registration.personalInfo.fullName,
        email: registration.contactInfo.emailAddress.toLowerCase(),
        phone: registration.contactInfo.mobileNumber,
        role: UserRole.DONOR,
        status: "ACTIVE",
        emailVerified: true
      });
    } else {
      user.role = UserRole.DONOR;
      await user.save();
    }

    const targetModel: any = donorType === "egg"
      ? (await import("@/models/EggDonorRegistration")).EggDonorRegistration
      : (await import("@/models/SpermDonorRegistration")).SpermDonorRegistration;
    const count = await targetModel.countDocuments({ donorId: { $exists: true, $ne: "" } });
    const prefix = donorType === "egg" ? "MED-ED" : "MED-SD";
    const resolvedDonorId = registration.donorId || `${prefix}-${new Date().getFullYear()}-${String(count + 1001).padStart(4, "0")}`;

    registration.donorId = resolvedDonorId;

    await registration.save();

    const Referral = (await import("@/models/Referral")).Referral;
    const ref = await Referral.findOneAndUpdate(
      { referredRegistrationId: registrationId },
      { 
        $set: { 
          referredDonorId: resolvedDonorId,
          rewardStatus: "Approved"
        }
      },
      { returnDocument: 'after' }
    );

    const { triggerWorkflowNotifications } = await import("@/features/notifications/services/workflow-notification.service");
    await triggerWorkflowNotifications(
      "registration_approved",
      registration.personalInfo.fullName,
      registration.contactInfo.mobileNumber,
      {
        registrationId,
        email: registration.contactInfo.emailAddress
      }
    );

    if (ref && ref.rewardEligible) {
      await triggerWorkflowNotifications(
        "referral_approved",
        ref.referrerName,
        ref.mobileNumber || "",
        {
          amount: String(ref.rewardAmount),
          referredDonor: registration.personalInfo.fullName
        }
      );
    }
  } else {
    await registration.save();
  }

  // Track Audit Log for registration status change
  if (statusChanged) {
    try {
      const { createAuditLog } = await import("@/features/audit-logs/services/audit-log.service");
      await createAuditLog(
        null,
        "Registration Status Changed",
        donorType === "egg" ? "EggDonorRegistration" : "SpermDonorRegistration",
        registration._id.toString(),
        session.user.name || session.user.email,
        oldValues.status,
        status,
        `Changed status of registration ${registration.registrationId} from "${oldValues.status}" to "${status}"`
      );
    } catch (auditErr) {
      console.error("Failed to log donor registration update audit:", auditErr);
    }
  }

  return JSON.parse(JSON.stringify(registration));
}

export async function getAdminRegistrationById(id: string, session: any) {
  if (!session) {
    throw new Error("Unauthorized");
  }
  const role = (session.user as any).role;
  if (!["ADMIN", "SUPER_ADMIN", "STAFF", "DOCTOR", "RECEPTIONIST"].includes(role)) {
    throw new Error("Forbidden");
  }

  await connectToDatabase();
  const found = await findRegistrationInModels(id);
  if (!found) {
    throw new Error("Not found");
  }

  return JSON.parse(JSON.stringify(found.registration));
}

export async function patchAdminRegistrationFields(id: string, updateObj: Record<string, any>, session: any) {
  if (!session) {
    throw new Error("Unauthorized");
  }
  const role = (session.user as any).role;
  const permissions = (session.user as any).permissions || [];
  const isAllowed = ["ADMIN", "SUPER_ADMIN", "STAFF", "DOCTOR", "RECEPTIONIST"].includes(role) || permissions.includes("VIEW_REGISTRATIONS");
  if (!isAllowed) {
    throw new Error("Forbidden");
  }

  await connectToDatabase();

  const allowedFields = [
    "personalInfo.fullName",
    "personalInfo.dateOfBirth",
    "personalInfo.aadhaarNumber",
    "personalInfo.age",
    "contactInfo.currentAddress",
    "contactInfo.mobileNumber",
    "consent.signatureDate",
    "documents.extraAttachment",
  ];

  const filteredUpdate: Record<string, any> = {};
  for (const key of Object.keys(updateObj)) {
    if (allowedFields.includes(key)) {
      filteredUpdate[key] = updateObj[key];
    }
  }

  if (Object.keys(filteredUpdate).length === 0) {
    throw new Error("No valid fields to update.");
  }

  const found = await findRegistrationInModels(id);
  if (!found) {
    throw new Error("Registration not found.");
  }

  const updated = await found.model.findOneAndUpdate(
    { registrationId: found.registration.registrationId },
    { $set: filteredUpdate },
    { returnDocument: 'after' }
  );

  return JSON.parse(JSON.stringify(updated));
}
