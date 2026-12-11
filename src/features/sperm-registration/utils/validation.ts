import { calculateAge } from "../constants";
import type {
  SpermPersonalInfo,
  SpermContactInfo,
  SpermDocuments,
  SpermConsent,
  SpermReferral,
} from "../validations/sperm-registration.schema";

const NAME_REGEX = /^[a-zA-Z][a-zA-Z\s.'-]{1,79}$/;
const OCCUPATION_REGEX = /^[a-zA-Z][a-zA-Z\s.,/&()-]{1,79}$/;
const CITY_REGEX = /^[a-zA-Z][a-zA-Z\s.-]{1,59}$/;
const PINCODE_REGEX = /^[1-9]\d{5}$/;

export function validateSpermStep1(
  personalInfo: SpermPersonalInfo,
  contactInfo: SpermContactInfo,
  referral: SpermReferral,
  agentCode: string | null
): Record<string, string> {
  const errs: Record<string, string> = {};
  const fullName = personalInfo.fullName?.trim() || "";
  if (!fullName) {
    errs.fullName = "Full name is required";
  } else if (!NAME_REGEX.test(fullName)) {
    errs.fullName = "Enter a valid full name (letters only, minimum 2 characters)";
  }

  if (!personalInfo.dateOfBirth) errs.dateOfBirth = "Date of birth is required";
  if (!personalInfo.bloodGroup) errs.bloodGroup = "Blood group is required";
  if (!personalInfo.maritalStatus) errs.maritalStatus = "Marital status is required";

  const education = personalInfo.education?.trim() || "";
  if (!education) {
    errs.education = "Education qualification is required";
  } else if (education.length < 2 || !/[a-zA-Z]/.test(education)) {
    errs.education = "Enter a valid education qualification (e.g. Graduate, B.Tech)";
  }

  const occupation = personalInfo.occupation?.trim() || "";
  if (!occupation) {
    errs.occupation = "Occupation is required";
  } else if (!OCCUPATION_REGEX.test(occupation)) {
    errs.occupation = "Enter a valid occupation (letters only, no digits)";
  }

  if (!personalInfo.height?.trim()) errs.height = "Height is required";
  if (!personalInfo.weight?.trim()) errs.weight = "Weight is required";
  if (!personalInfo.complexion?.trim()) errs.complexion = "Skin colour / complexion is required";
  if (!personalInfo.hairColor?.trim()) errs.hairColor = "Hair color is required";
  if (!personalInfo.eyeColor?.trim()) errs.eyeColor = "Eye color is required";

  const currAddr = contactInfo.currentAddress?.trim() || "";
  if (!currAddr) {
    errs.currentAddress = "Current address is required";
  } else if (currAddr.length < 5 || !/[a-zA-Z]/.test(currAddr)) {
    errs.currentAddress = "Enter a complete current address (minimum 5 characters)";
  }

  if (!contactInfo.state?.trim()) errs.state = "State is required";

  const city = contactInfo.city?.trim() || "";
  if (!city) {
    errs.city = "City is required";
  } else if (!CITY_REGEX.test(city)) {
    errs.city = "Enter a valid city / district name (letters only)";
  }

  const pincode = contactInfo.pincode?.trim() || "";
  if (!pincode || !PINCODE_REGEX.test(pincode)) {
    errs.pincode = "Valid 6-digit Indian pincode is required";
  }

  if (contactInfo.emailAddress?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactInfo.emailAddress.trim())) {
    errs.emailAddress = "Please enter a valid email address";
  }

  if (referral.sourceReferralType === "Our Staff") {
    const staffName = (referral.referrerName || "").trim();
    if (!staffName) {
      errs.staffName = "Staff member name is required";
    } else if (!NAME_REGEX.test(staffName)) {
      errs.staffName = "Enter a valid staff name (letters only)";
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
