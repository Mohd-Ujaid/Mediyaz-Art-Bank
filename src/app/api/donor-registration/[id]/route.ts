import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { EggDonorRegistration } from "@/models/EggDonorRegistration";
import { SpermDonorRegistration } from "@/models/SpermDonorRegistration";
import { Notification } from "@/models/Notification";
import { getDonorSession, isDonorSessionOwner } from "@/lib/donor-session";
import {
  checkDuplicateBeforeSubmit,
  enforceVerifiedDonorIdentity,
  evaluateReferralReward,
} from "@/features/donor-registration/utils/registration-security";

async function findRegistration(id: string) {
  if (id.startsWith("MED-SD") || id.startsWith("SPM")) {
    const doc = await SpermDonorRegistration.findOne({ registrationId: id });
    if (doc) return { doc, model: SpermDonorRegistration, donorType: "sperm" as const };
  }
  const eggDoc = await EggDonorRegistration.findOne({ registrationId: id });
  if (eggDoc) return { doc: eggDoc, model: EggDonorRegistration, donorType: "egg" as const };
  const spermDoc = await SpermDonorRegistration.findOne({ registrationId: id });
  if (spermDoc) return { doc: spermDoc, model: SpermDonorRegistration, donorType: "sperm" as const };
  return null;
}

// GET single registration
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const donorSession = await getDonorSession(req);
    if (!donorSession) {
      return NextResponse.json(
        { success: false, error: "Unauthorized: OTP verification required." },
        { status: 401 }
      );
    }

    await connectToDatabase();
    const { id } = await params;
    const found = await findRegistration(id);

    if (!found) {
      return NextResponse.json(
        { success: false, error: "Registration not found." },
        { status: 404 }
      );
    }

    const registration = found.doc;
    if (
      !isDonorSessionOwner(donorSession, {
        registrationId: registration.registrationId,
        mobileNumber: registration.contactInfo?.mobileNumber,
        aadhaarNumber: registration.personalInfo?.aadhaarNumber,
      })
    ) {
      return NextResponse.json(
        { success: false, error: "Forbidden: You do not have access to this registration." },
        { status: 403 }
      );
    }

    const sanitized = {
      registrationId: registration.registrationId,
      donorType: registration.donorType,
      status: registration.status,
      currentStep: registration.currentStep,
      createdAt: registration.createdAt,
    };

    return NextResponse.json({ success: true, registration: sanitized });
  } catch (error: any) {
    console.error("Get donor registration error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to load registration." },
      { status: 500 }
    );
  }
}

// PATCH — Update specific step data (auto-save)
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const donorSession = await getDonorSession(req);
    if (!donorSession) {
      return NextResponse.json(
        { success: false, error: "Unauthorized: OTP verification required." },
        { status: 401 }
      );
    }

    await connectToDatabase();
    const { id } = await params;
    const body = await req.json();

    const found = await findRegistration(id);
    if (!found) {
      return NextResponse.json(
        { success: false, error: "Registration not found." },
        { status: 404 }
      );
    }

    const registration = found.doc;
    if (
      !isDonorSessionOwner(donorSession, {
        registrationId: registration.registrationId,
        mobileNumber: registration.contactInfo?.mobileNumber,
        aadhaarNumber: registration.personalInfo?.aadhaarNumber,
      })
    ) {
      return NextResponse.json(
        { success: false, error: "Forbidden: You do not have access to this registration." },
        { status: 403 }
      );
    }

    if (registration.status !== "DRAFT") {
      return NextResponse.json(
        { success: false, error: "Registration is already submitted and locked." },
        { status: 400 }
      );
    }

    const safeBody = body && typeof body === "object" ? body : {};
    const identityCheck = enforceVerifiedDonorIdentity(donorSession, safeBody, registration);
    if (!identityCheck.ok) {
      return NextResponse.json(
        { success: false, error: identityCheck.error },
        { status: 403 }
      );
    }

    // Donor/user-allowed fields (safe for registration owner to update)
    const allowedKeys = [
      "personalInfo", "contactInfo", "medicalInfo", "donorInfo",
      "labReports", "documents", "emergencyContact",
      "consent", "referral", "currentStep",
    ];

    const update: any = {};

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

    if (identityCheck.verifiedAadhaar) {
      update["personalInfo.aadhaarNumber"] = identityCheck.verifiedAadhaar;
    }
    if (identityCheck.verifiedPhone) {
      update["contactInfo.mobileNumber"] = identityCheck.verifiedPhone;
    }

    const updatedRegistration = await found.model.findOneAndUpdate(
      { registrationId: id, status: "DRAFT" },
      { $set: update },
      { new: true, select: "registrationId donorType status currentStep updatedAt" }
    );

    if (!updatedRegistration) {
      return NextResponse.json(
        { success: false, error: "Registration is already submitted and locked." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Registration updated successfully.",
      registration: {
        registrationId: updatedRegistration?.registrationId,
        donorType: updatedRegistration?.donorType,
        status: updatedRegistration?.status,
        currentStep: updatedRegistration?.currentStep,
      },
    });
  } catch (error: any) {
    console.error("Update donor registration error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update registration." },
      { status: 500 }
    );
  }
}

// PUT — Final submission
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const donorSession = await getDonorSession(req);
    if (!donorSession) {
      return NextResponse.json(
        { success: false, error: "Unauthorized: OTP verification required." },
        { status: 401 }
      );
    }

    await connectToDatabase();
    const { id } = await params;
    const body = await req.json();

    const found = await findRegistration(id);
    if (!found) {
      return NextResponse.json(
        { success: false, error: "Registration not found." },
        { status: 404 }
      );
    }

    const registration = found.doc;
    if (
      !isDonorSessionOwner(donorSession, {
        registrationId: registration.registrationId,
        mobileNumber: registration.contactInfo?.mobileNumber,
        aadhaarNumber: registration.personalInfo?.aadhaarNumber,
      })
    ) {
      return NextResponse.json(
        { success: false, error: "Forbidden: You do not have access to this registration." },
        { status: 403 }
      );
    }

    if (registration.status !== "DRAFT") {
      return NextResponse.json(
        { success: false, error: "Registration is already submitted and locked." },
        { status: 400 }
      );
    }

    const safeBody = body && typeof body === "object" ? body : {};
    const identityCheck = enforceVerifiedDonorIdentity(donorSession, safeBody, registration);
    if (!identityCheck.ok) {
      return NextResponse.json(
        { success: false, error: identityCheck.error },
        { status: 403 }
      );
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

    if (identityCheck.verifiedAadhaar) {
      mergedFields.personalInfo = {
        ...(mergedFields.personalInfo || {}),
        aadhaarNumber: identityCheck.verifiedAadhaar,
      };
    }
    if (identityCheck.verifiedPhone) {
      mergedFields.contactInfo = {
        ...(mergedFields.contactInfo || {}),
        mobileNumber: identityCheck.verifiedPhone,
      };
    }

    const dupCheck = await checkDuplicateBeforeSubmit({
      aadhaar: mergedFields.personalInfo?.aadhaarNumber,
      phone: mergedFields.contactInfo?.mobileNumber,
      email: mergedFields.contactInfo?.emailAddress,
      excludeRegistrationId: registration.registrationId,
    });
    if (dupCheck.isDuplicate) {
      return NextResponse.json(
        { success: false, error: dupCheck.error },
        { status: 409 }
      );
    }

    const submittedRegistration = await found.model.findOneAndUpdate(
      { registrationId: registration.registrationId, status: "DRAFT" },
      {
        $set: {
          ...mergedFields,
          status: "SUBMITTED",
          currentStep: 3,
          submittedAt: new Date(),
        },
      },
      { new: true }
    );

    if (!submittedRegistration) {
      return NextResponse.json(
        { success: false, error: "Registration is already submitted and locked." },
        { status: 400 }
      );
    }

    const notif = await Notification.create({
      title: "New Donor Registration",
      message: `A new ${submittedRegistration.donorType} donor registration (${submittedRegistration.registrationId}) has been submitted.`,
      type: "REGISTRATION",
      referenceId: submittedRegistration.registrationId,
    });

    try {
      const { pusherServer } = await import("@/lib/pusher");
      await pusherServer.trigger("notifications", "new_notification", notif);
    } catch (pushErr) {
      console.error("Failed to push notification via Pusher:", pushErr);
    }

    // Process referral reward using merged draft + submit referral details
    const effectiveReferral = submittedRegistration.referral || safeBody.referral;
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
        safeBody.agentCode || registration.agentCode
      );

      const Referral = (await import("@/models/Referral")).Referral;
      await Referral.findOneAndUpdate(
        { referredRegistrationId: id },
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
            referredDonorName: submittedRegistration.personalInfo?.fullName || "Altruistic Donor",
            rewardEligible,
            rewardAmount,
            rewardStatus,
          }
        },
        { upsert: true, new: true }
      );
    }

    try {
      const { triggerWorkflowNotifications } = await import("@/features/notifications/services/workflow-notification.service");
      await triggerWorkflowNotifications(
        "registration_completed",
        submittedRegistration.personalInfo?.fullName || "Donor Candidate",
        submittedRegistration.contactInfo?.mobileNumber || "",
        {
          registrationId: id,
          email: submittedRegistration.contactInfo?.emailAddress || "",
          interest: submittedRegistration.donorType || found.donorType,
          bloodGroup: submittedRegistration.personalInfo?.bloodGroup || "N/A"
        }
      );
    } catch (notifErr) {
      console.error("Failed to trigger registration completed notification:", notifErr);
    }

    return NextResponse.json({
      success: true,
      message: "Registration submitted successfully!",
      registration: {
        registrationId: submittedRegistration.registrationId,
        donorType: submittedRegistration.donorType,
        status: submittedRegistration.status,
        currentStep: submittedRegistration.currentStep,
      },
    });
  } catch (error: any) {
    console.error("Submit donor registration error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit registration." },
      { status: 500 }
    );
  }
}

// DELETE — Delete draft (Disallowed via public REST endpoint)
export async function DELETE() {
  return NextResponse.json(
    { success: false, error: "Forbidden: Deleting registrations via public API is disallowed." },
    { status: 403 }
  );
}
