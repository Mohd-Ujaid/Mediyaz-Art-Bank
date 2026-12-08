import { EggDonorRegistration } from "@/models/EggDonorRegistration";
import { SpermDonorRegistration } from "@/models/SpermDonorRegistration";
import { PreviousDonor } from "@/models/PreviousDonor";
import { Agent } from "@/models/Agent";
import { User } from "@/models/User";
import { DonorRequest } from "@/models/DonorRequest";
import { escapeRegex } from "@/lib/sanitize";
import {
  DonorSessionPayload,
  normalizeDigits,
  normalizePhone10,
} from "@/lib/donor-session";

export const GENERIC_DUPLICATE_REGISTRATION_ERROR =
  "An application with these details already exists in our registry. Under ART Act regulations, duplicate registrations are not permitted.";

/**
 * Enforces that a donor cannot tamper with their OTP-verified Aadhaar number
 * or mobile number during step updates or final submission.
 */
export function enforceVerifiedDonorIdentity(
  donorSession: DonorSessionPayload | null | undefined,
  bodyData: Record<string, any>,
  existingDoc?: {
    personalInfo?: { aadhaarNumber?: string };
    contactInfo?: { mobileNumber?: string };
  }
): { ok: true; verifiedAadhaar?: string; verifiedPhone?: string } | { ok: false; error: string } {
  if (!donorSession) {
    return { ok: true };
  }

  const lockedAadhaar =
    normalizeDigits(donorSession.aadhaar) ||
    normalizeDigits(existingDoc?.personalInfo?.aadhaarNumber);
  const lockedPhone =
    normalizePhone10(donorSession.phone) ||
    normalizePhone10(existingDoc?.contactInfo?.mobileNumber);

  const incomingAadhaarRaw = bodyData?.personalInfo?.aadhaarNumber;
  if (incomingAadhaarRaw !== undefined && incomingAadhaarRaw !== null && String(incomingAadhaarRaw).trim() !== "") {
    const incomingAadhaar = normalizeDigits(String(incomingAadhaarRaw));
    if (lockedAadhaar && incomingAadhaar !== lockedAadhaar) {
      return {
        ok: false,
        error: "Forbidden: Aadhaar number cannot be changed from your verified OTP session.",
      };
    }
  }

  const incomingPhoneRaw = bodyData?.contactInfo?.mobileNumber;
  if (incomingPhoneRaw !== undefined && incomingPhoneRaw !== null && String(incomingPhoneRaw).trim() !== "") {
    const incomingPhone = normalizePhone10(String(incomingPhoneRaw));
    if (lockedPhone && incomingPhone !== lockedPhone) {
      return {
        ok: false,
        error: "Forbidden: Mobile number cannot be changed from your verified OTP session.",
      };
    }
  }

  return {
    ok: true,
    verifiedAadhaar: lockedAadhaar || undefined,
    verifiedPhone: lockedPhone || undefined,
  };
}

/**
 * Re-checks PreviousDonor and active (non-DRAFT, non-REJECTED) Egg & Sperm registrations
 * before allowing a registration to transition to SUBMITTED.
 */
export async function checkDuplicateBeforeSubmit(params: {
  aadhaar?: string;
  phone?: string;
  email?: string;
  excludeRegistrationId?: string;
}): Promise<{ isDuplicate: boolean; error?: string }> {
  const aadhaar = normalizeDigits(params.aadhaar);
  const phone = normalizePhone10(params.phone);
  const email = typeof params.email === "string" ? params.email.trim().toLowerCase() : "";

  if (!aadhaar && !phone && !email) {
    return { isDuplicate: false };
  }

  if (aadhaar || phone) {
    const prevOr: any[] = [];
    if (aadhaar) prevOr.push({ "personalInfo.aadhaarNumber": aadhaar });
    if (phone) prevOr.push({ "contactInfo.mobileNumber": phone });

    const prevMatch = await PreviousDonor.findOne({ $or: prevOr }).select("_id").lean();
    if (prevMatch) {
      return { isDuplicate: true, error: GENERIC_DUPLICATE_REGISTRATION_ERROR };
    }
  }

  const orQuery: any[] = [];
  if (aadhaar) orQuery.push({ "personalInfo.aadhaarNumber": aadhaar });
  if (phone) orQuery.push({ "contactInfo.mobileNumber": phone });
  if (email) orQuery.push({ "contactInfo.emailAddress": email });

  if (orQuery.length === 0) {
    return { isDuplicate: false };
  }

  const baseFilter: any = {
    $or: orQuery,
    status: { $nin: ["DRAFT", "REJECTED"] },
  };
  if (params.excludeRegistrationId) {
    baseFilter.registrationId = { $ne: params.excludeRegistrationId };
  }

  const [eggDup, spermDup] = await Promise.all([
    EggDonorRegistration.findOne(baseFilter).select("_id").lean(),
    SpermDonorRegistration.findOne(baseFilter).select("_id").lean(),
  ]);

  if (eggDup || spermDup) {
    return { isDuplicate: true, error: GENERIC_DUPLICATE_REGISTRATION_ERROR };
  }

  return { isDuplicate: false };
}

export interface ReferralRewardDecision {
  rewardEligible: boolean;
  rewardAmount: number;
  rewardStatus: "Pending" | "Pending Verification" | "Cancelled";
}

/**
 * Evaluates referral reward eligibility:
 * - Only egg donors are eligible for referral rewards (sperm donors always get 0 / ineligible).
 * - Claimed referrer identities ("Existing Patient", "Existing Donor", "Staff Member",
 *   "Partner / Agent", "Agent / Referral Partner", "Refer") are verified against MongoDB.
 * - Unverified claims are marked "Pending Verification" with rewardEligible: false.
 */
export async function evaluateReferralReward(
  donorType: "egg" | "sperm",
  referral: Record<string, any> | undefined | null,
  agentCode?: string | null
): Promise<ReferralRewardDecision> {
  if (donorType !== "egg" || !referral?.sourceReferralType) {
    return { rewardEligible: false, rewardAmount: 0, rewardStatus: "Cancelled" };
  }

  const srcType = String(referral.sourceReferralType).trim();
  const refId = typeof referral.patientOrDonorId === "string" ? referral.patientOrDonorId.trim() : "";
  const empId = typeof referral.employeeId === "string" ? referral.employeeId.trim() : "";
  const refPhone = normalizePhone10(referral.mobileNumber);

  if (srcType === "Existing Donor") {
    const orClauses: any[] = [];
    if (refId) {
      const rx = new RegExp(`^${escapeRegex(refId)}$`, "i");
      orClauses.push({ registrationId: rx }, { donorId: rx });
    }
    if (refPhone.length === 10) {
      orClauses.push({ "contactInfo.mobileNumber": refPhone });
    }
    if (orClauses.length > 0) {
      const [eggMatch, spermMatch, prevMatch] = await Promise.all([
        EggDonorRegistration.findOne({ $or: orClauses, status: { $nin: ["DRAFT", "REJECTED"] } }).select("_id").lean(),
        SpermDonorRegistration.findOne({ $or: orClauses, status: { $nin: ["DRAFT", "REJECTED"] } }).select("_id").lean(),
        PreviousDonor.findOne({
          $or: [
            ...(refId ? [{ recordCode: new RegExp(`^${escapeRegex(refId)}$`, "i") }, { legacyId: new RegExp(`^${escapeRegex(refId)}$`, "i") }] : []),
            ...(refPhone.length === 10 ? [{ "contactInfo.mobileNumber": refPhone }] : []),
          ],
        }).select("_id").lean(),
      ]);
      if (eggMatch || spermMatch || prevMatch) {
        return { rewardEligible: true, rewardAmount: 5000, rewardStatus: "Pending" };
      }
    }
    return { rewardEligible: false, rewardAmount: 0, rewardStatus: "Pending Verification" };
  }

  if (srcType === "Existing Patient") {
    const userOr: any[] = [];
    const reqOr: any[] = [];
    if (refPhone.length === 10) {
      userOr.push({ phone: refPhone }, { phone: `+91${refPhone}` });
      reqOr.push({ phone: refPhone }, { phone: `+91${refPhone}` });
    }
    if (refId) {
      const rx = new RegExp(`^${escapeRegex(refId)}$`, "i");
      reqOr.push({ requisitionNumber: rx });
      if (/^[0-9a-fA-F]{24}$/.test(refId)) {
        userOr.push({ _id: refId });
      }
    }
    const [userMatch, reqMatch] = await Promise.all([
      userOr.length > 0 ? User.findOne({ $or: userOr, status: "ACTIVE" }).select("_id").lean() : null,
      reqOr.length > 0 ? DonorRequest.findOne({ $or: reqOr }).select("_id").lean() : null,
    ]);
    if (userMatch || reqMatch) {
      return { rewardEligible: true, rewardAmount: 5000, rewardStatus: "Pending" };
    }
    return { rewardEligible: false, rewardAmount: 0, rewardStatus: "Pending Verification" };
  }

  if (srcType === "Staff Member") {
    const staffOr: any[] = [];
    if (refPhone.length === 10) {
      staffOr.push({ phone: refPhone }, { phone: `+91${refPhone}` });
    }
    const lookupId = empId || refId;
    if (lookupId) {
      const rx = new RegExp(`^${escapeRegex(lookupId)}$`, "i");
      staffOr.push({ email: rx });
      if (/^[0-9a-fA-F]{24}$/.test(lookupId)) {
        staffOr.push({ _id: lookupId });
      }
    }
    if (staffOr.length > 0) {
      const staffMatch = await User.findOne({
        $or: staffOr,
        role: { $in: ["SUPER_ADMIN", "ADMIN", "DOCTOR", "STAFF", "RECEPTIONIST"] },
        status: "ACTIVE",
      }).select("_id").lean();
      if (staffMatch) {
        return { rewardEligible: true, rewardAmount: 5000, rewardStatus: "Pending" };
      }
    }
    return { rewardEligible: false, rewardAmount: 0, rewardStatus: "Pending Verification" };
  }

  if (["Partner / Agent", "Agent / Referral Partner", "Refer"].includes(srcType)) {
    const code = (agentCode || refId || "").toString().trim().toUpperCase();
    if (code) {
      const escaped = escapeRegex(code);
      const agentMatch = await Agent.findOne({
        status: "ACTIVE",
        $or: [
          { agentCode: new RegExp(`^${escaped}$`, "i") },
          { referName: new RegExp(`^${escaped}$`, "i") },
          ...(refPhone.length === 10 ? [{ mobileNumber: refPhone }] : []),
        ],
      }).select("_id").lean();
      if (agentMatch) {
        return { rewardEligible: true, rewardAmount: 5000, rewardStatus: "Pending" };
      }
    }
    return { rewardEligible: false, rewardAmount: 0, rewardStatus: "Pending Verification" };
  }

  if (["Doctor / Clinic", "Friend / Family"].includes(srcType)) {
    return { rewardEligible: false, rewardAmount: 0, rewardStatus: "Pending Verification" };
  }

  return { rewardEligible: false, rewardAmount: 0, rewardStatus: "Cancelled" };
}
