import { calculateAge } from "../constants";
import type {
  SpermPersonalInfo,
  SpermContactInfo,
  SpermDocuments,
  SpermConsent,
  SpermReferral,
} from "../validations/sperm-registration.schema";

export function validateSpermStep1(
  personalInfo: SpermPersonalInfo,
  contactInfo: SpermContactInfo,
  referral: SpermReferral,
  agentCode: string | null
): Record<string, string> {
  const errs: Record<string, string> = {};
  if (!personalInfo.fullName?.trim()) errs.fullName = "Full name is required";
  if (!personalInfo.dateOfBirth) errs.dateOfBirth = "Date of birth is required";
  if (!personalInfo.bloodGroup) errs.bloodGroup = "Blood group is required";
  if (!personalInfo.maritalStatus) errs.maritalStatus = "Marital status is required";
  if (!personalInfo.education?.trim()) errs.education = "Education qualification is required";
  if (!personalInfo.occupation?.trim()) errs.occupation = "Occupation is required";
  if (!personalInfo.height?.trim()) errs.height = "Height is required";
  if (!personalInfo.weight?.trim()) errs.weight = "Weight is required";
  if (!personalInfo.complexion?.trim()) errs.complexion = "Skin colour / complexion is required";
  if (!personalInfo.hairColor?.trim()) errs.hairColor = "Hair color is required";
  if (!personalInfo.eyeColor?.trim()) errs.eyeColor = "Eye color is required";

  if (!contactInfo.currentAddress?.trim()) errs.currentAddress = "Current address is required";
  if (!contactInfo.state?.trim()) errs.state = "State is required";
  if (!contactInfo.city?.trim()) errs.city = "City is required";
  if (!contactInfo.pincode || contactInfo.pincode.length < 6) errs.pincode = "Valid 6-digit pincode is required";

  if (contactInfo.emailAddress?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactInfo.emailAddress.trim())) {
    errs.emailAddress = "Please enter a valid email address";
  }

  if (referral.sourceReferralType === "Our Staff") {
    if (!(referral.referrerName || "").trim()) {
      errs.staffName = "Staff member name is required";
    }
  } else if (referral.sourceReferralType === "Refer") {
    const refId = (referral.referrerName || referral.patientOrDonorId || agentCode || "").trim();
    if (!refId) {
      errs.referId = "Enter Refer Name is required when Refer is selected";
    }
    const refMobile = (referral.mobileNumber || "").trim();
    if (!refMobile) {
      errs.referMobile = "Enter Refer Mobile Number is required";
    } else if (!/^[6-9]\d{9}$/.test(refMobile)) {
      errs.referMobile = "Enter a valid 10-digit mobile number";
    }
  }

  if (!personalInfo.dateOfBirth) {
    errs.dateOfBirth = "Date of birth is required";
  } else {
    const calculatedAge = calculateAge(personalInfo.dateOfBirth);
    if (calculatedAge === null || calculatedAge < 21 || calculatedAge > 55) {
      errs.dateOfBirth = "Sperm donor age must be between 21 and 55 years under ART Act 2021";
      errs.age = "Donor must be between 21 and 55 years";
    }
  }

  return errs;
}

export function validateSpermStep3(documents: SpermDocuments): Record<string, string> {
  const errs: Record<string, string> = {};
  if (!documents.passportPhoto?.url) errs.passportPhoto = "Passport photograph is required";
  if (!documents.aadhaarFront?.url) errs.aadhaarFront = "Aadhaar Front copy is required";
  if (!documents.aadhaarBack?.url) errs.aadhaarBack = "Aadhaar Back copy is required";
  if (!documents.signature?.url) errs.signature = "Donor digital signature is required";
  return errs;
}

export function validateSpermStep4(consent: SpermConsent): Record<string, string> {
  const errs: Record<string, string> = {};
  if (!consent.confirmTruth) errs.confirmTruth = "Must confirm information truthfulness";
  if (!consent.agreeVoluntary) errs.agreeVoluntary = "Must agree to voluntary donation";
  if (!consent.consentScreening) errs.consentScreening = "Must consent to medical screening";
  if (!consent.allowStorage) errs.allowStorage = "Must consent to cryopreservation & 180-day quarantine";
  return errs;
}
