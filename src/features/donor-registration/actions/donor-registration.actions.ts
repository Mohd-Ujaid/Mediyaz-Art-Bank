"use server";

import {
  createDraftRegistration,
  getRegistrationById,
  updateRegistrationStep,
  submitRegistration,
  deleteDraftRegistration,
} from "../services/donor-registration.service";
import { getDonorSession, setDonorSessionCookie } from "@/lib/donor-session";

export async function createDraftRegistrationAction(donorType: string, bodyData: any) {
  try {
    const donorSession = await getDonorSession();
    if (!donorSession) {
      return { success: false, error: "OTP verification is required before creating a registration." };
    }

    // Bind draft creation strictly to the OTP-verified phone and Aadhaar
    const rawAadhaar = String(bodyData?.personalInfo?.aadhaarNumber || "").replace(/\D/g, "");
    const rawPhone = String(bodyData?.contactInfo?.mobileNumber || "").replace(/\D/g, "").slice(-10);
    if (rawAadhaar && donorSession.aadhaar && rawAadhaar !== donorSession.aadhaar) {
      return { success: false, error: "Forbidden: Aadhaar does not match verified OTP session." };
    }
    if (rawPhone && donorSession.phone && rawPhone !== donorSession.phone) {
      return { success: false, error: "Forbidden: Mobile number does not match verified OTP session." };
    }

    const boundBodyData = {
      ...(bodyData && typeof bodyData === "object" ? bodyData : {}),
      personalInfo: {
        ...(bodyData?.personalInfo || {}),
        ...(donorSession.aadhaar ? { aadhaarNumber: donorSession.aadhaar } : {}),
      },
      contactInfo: {
        ...(bodyData?.contactInfo || {}),
        ...(donorSession.phone ? { mobileNumber: donorSession.phone } : {}),
      },
    };

    const result = await createDraftRegistration(donorType, boundBodyData);
    if (result?.registrationId) {
      await setDonorSessionCookie({
        phone: donorSession.phone,
        aadhaar: donorSession.aadhaar,
        registrationId: result.registrationId,
      });
    }
    return { success: true, ...result };
  } catch (error: any) {
    console.error("[createDraftRegistrationAction] Error:", error);
    return { success: false, error: "Failed to create draft registration." };
  }
}

export async function getRegistrationAction(id: string) {
  try {
    const donorSession = await getDonorSession();
    if (!donorSession) {
      return { success: false, error: "Unauthorized: OTP verification required." };
    }
    const result = await getRegistrationById(id, { donorSession });
    if (!result.authorized) {
      return { success: false, error: "Forbidden: You do not have access to this registration." };
    }
    return { success: true, ...result };
  } catch (error: any) {
    console.error("[getRegistrationAction] Error:", error);
    return { success: false, error: "Failed to load registration." };
  }
}

export async function updateRegistrationStepAction(id: string, bodyData: any) {
  try {
    const donorSession = await getDonorSession();
    if (!donorSession) {
      return { success: false, error: "Unauthorized: OTP verification required." };
    }
    const result = await updateRegistrationStep(id, bodyData, { donorSession });
    return { success: true, registration: result };
  } catch (error: any) {
    console.error("[updateRegistrationStepAction] Error:", error);
    return { success: false, error: "Failed to update registration." };
  }
}

export async function submitRegistrationAction(id: string, bodyData: any) {
  try {
    const donorSession = await getDonorSession();
    if (!donorSession) {
      return { success: false, error: "Unauthorized: OTP verification required." };
    }
    const result = await submitRegistration(id, bodyData, { donorSession });
    return { success: true, registration: result };
  } catch (error: any) {
    console.error("[submitRegistrationAction] Error:", error);
    return { success: false, error: "Failed to submit registration." };
  }
}

export async function deleteDraftRegistrationAction(id: string) {
  try {
    const donorSession = await getDonorSession();
    if (!donorSession) {
      return { success: false, error: "Unauthorized: OTP verification required." };
    }
    const result = await deleteDraftRegistration(id, { donorSession });
    return { success: true, deleted: result };
  } catch (error: any) {
    console.error("[deleteDraftRegistrationAction] Error:", error);
    return { success: false, error: "Failed to delete draft registration." };
  }
}
