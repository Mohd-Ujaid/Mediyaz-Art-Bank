import { calculateAge } from "../constants";
import type {
  EggPersonalInfo,
  EggContactInfo,
  EggMedicalInfo,
  EggDonorInfo,
  EggDocuments,
  EggConsent,
  EggReferral,
} from "../validations/egg-registration.schema";

const NAME_REGEX = /^[a-zA-Z][a-zA-Z\s.'-]{1,79}$/;
const OCCUPATION_REGEX = /^[a-zA-Z][a-zA-Z\s.,/&()-]{1,79}$/;
const CITY_REGEX = /^[a-zA-Z][a-zA-Z\s.-]{1,59}$/;
const PINCODE_REGEX = /^[1-9]\d{5}$/;

export function validateEggStep1(
  personalInfo: EggPersonalInfo,
  contactInfo: EggContactInfo,
  referral: EggReferral,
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
    errs.education = "Enter a valid education qualification (e.g. Graduate, 12th Pass)";
  }

  const occupation = personalInfo.occupation?.trim() || "";
  if (!occupation) {
    errs.occupation = "Occupation is required";
  } else if (!OCCUPATION_REGEX.test(occupation)) {
    errs.occupation = "Enter a valid occupation (letters only, no digits)";
  }

  const monthlyIncome = personalInfo.monthlyIncome?.trim() || "";
  if (!monthlyIncome) {
    errs.monthlyIncome = "Monthly income is required";
  } else if (!/^\d+$/.test(monthlyIncome) || Number(monthlyIncome) <= 0) {
    errs.monthlyIncome = "Enter a valid monthly income in numbers (e.g. 25000)";
  }

  if (!personalInfo.religion?.trim()) errs.religion = "Religion is required";
  if (!personalInfo.height?.trim()) errs.height = "Height is required";
  if (!personalInfo.weight?.trim()) errs.weight = "Weight is required";
  if (!personalInfo.complexion?.trim()) errs.complexion = "Skin colour / complexion is required";
  if (!personalInfo.hairColor?.trim()) errs.hairColor = "Hair color is required";
  if (!personalInfo.eyeColor?.trim()) errs.eyeColor = "Eye color is required";

  if (!personalInfo.dateOfBirth) {
    errs.dateOfBirth = "Date of birth is required";
  } else {
    const calculatedAge = calculateAge(personalInfo.dateOfBirth);
    if (calculatedAge === null || calculatedAge < 23 || calculatedAge > 35) {
      errs.dateOfBirth = "Under Section 27 of ART Act 2021, an oocyte donor must be between 23 and 35 years of age.";
      errs.age = "Donor must be between 23 and 35 years";
    }
  }

  const husbandName = (personalInfo.husbandName || personalInfo.spouseName || "").trim();
  if (!husbandName) {
    errs.husbandName =
      personalInfo.maritalStatus === "Widowed"
        ? "Late husband's name is required under ART Act 2021"
        : "Husband's name is required under ART Act 2021";
  } else if (!NAME_REGEX.test(husbandName)) {
    errs.husbandName = "Enter a valid name (letters only, minimum 2 characters)";
  }

  const husbandOccupation = (personalInfo.husbandOccupation || personalInfo.spouseOccupation || "").trim();
  if (!husbandOccupation) {
    errs.husbandOccupation = "Husband's occupation is required under ART Act 2021";
  } else if (!OCCUPATION_REGEX.test(husbandOccupation)) {
    errs.husbandOccupation = "Enter a valid occupation (letters only, no digits)";
  }

  const husbandEducation = (personalInfo.husbandEducation || personalInfo.spouseEducation || "").trim();
  if (!husbandEducation) {
    errs.husbandEducation = "Husband's education / qualification is required under ART Act 2021";
  } else if (husbandEducation.length < 2 || !/[a-zA-Z]/.test(husbandEducation)) {
    errs.husbandEducation = "Enter a valid qualification (e.g. Graduate, 12th Pass)";
  }

  const permAddr = contactInfo.permanentAddress?.trim() || "";
  if (!permAddr) {
    errs.permanentAddress = "Residential address (as per Aadhaar Card) is required";
  } else if (permAddr.length < 5 || !/[a-zA-Z]/.test(permAddr)) {
    errs.permanentAddress = "Enter a complete residential address (minimum 5 characters)";
  }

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

  if (contactInfo.alternateMobile?.trim() && !/^[6-9]\d{9}$/.test(contactInfo.alternateMobile.trim())) {
    errs.alternateMobile = "Enter a valid 10-digit Indian mobile number";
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

  return errs;
}

export function validateEggStep2(
  donorInfo: EggDonorInfo,
  medicalInfo: EggMedicalInfo
): Record<string, string> {
  const errs: Record<string, string> = {};

  if (!donorInfo.numberOfDeliveries) {
    errs.numberOfDeliveries = "Please select number of deliveries";
  } else {
    const deliveries = parseInt(donorInfo.numberOfDeliveries, 10);
    if (isNaN(deliveries) || deliveries < 1) {
      errs.numberOfDeliveries =
        "Under ART Act 2021, an egg donor must have at least one living child of her own (minimum 3 years of age).";
    }
  }

  if (!donorInfo.numberOfAbortions?.trim()) errs.numberOfAbortions = "Please select number of abortions";
  if (!donorInfo.otherPointsOfNote?.trim()) errs.otherPointsOfNote = "Please select other points of note";
  if (!donorInfo.menstrualCycleDetails?.trim()) errs.menstrualCycleDetails = "Please select menstrual history";
  if (!donorInfo.contraceptiveHistory?.trim()) errs.contraceptiveHistory = "Please select contraceptive history";
  if (!medicalInfo.medicalHistory?.trim()) errs.medicalHistory = "Please select medical history";
  if (!medicalInfo.familyMedicalHistory?.trim()) errs.familyMedicalHistory = "Please select family medical history";
  if (!medicalInfo.childAbnormalityHistory?.trim() && !medicalInfo.geneticDisorders?.trim()) {
    errs.childAbnormalityHistory = "Please select child abnormality history";
  }
  if (!donorInfo.bloodTransfusionHistory?.trim()) errs.bloodTransfusionHistory = "Please select blood transfusion history";
  if (!donorInfo.substanceAbuseHistory?.trim()) errs.substanceAbuseHistory = "Please select substance abuse history";
  if (!donorInfo.pregnancyHistory?.trim()) errs.pregnancyHistory = "Please select age of youngest living child";

  if (!donorInfo.previousEggDonation?.trim()) {
    errs.previousEggDonation = "Please select if you have ever donated eggs before";
  } else if (donorInfo.previousEggDonation === "Yes") {
    errs.previousEggDonation =
      "Under Section 27(3) of ART Act 2021, an oocyte donor can donate only ONCE in her entire lifetime.";
  }

  if (!medicalInfo.diabetes?.trim()) errs.diabetes = "Please select diabetes status";
  if (!medicalInfo.hypertension?.trim()) errs.hypertension = "Please select hypertension status";

  return errs;
}

export function validateEggStep3(documents: EggDocuments): Record<string, string> {
  const errs: Record<string, string> = {};
  if (!documents.passportPhoto?.url) errs.passportPhoto = "Donor photograph is required";
  if (!documents.aadhaarFront?.url) errs.aadhaarFront = "Aadhaar Front copy is required";
  if (!documents.aadhaarBack?.url) errs.aadhaarBack = "Aadhaar Back copy is required";
  if (!documents.signature?.url) errs.signature = "Donor digital signature is required";
  return errs;
}

export function validateEggStep4(
  consent: EggConsent,
  personalInfo: EggPersonalInfo
): Record<string, string> {
  const errs: Record<string, string> = {};
  if (!consent.confirmTruth) errs.confirmTruth = "Must confirm information truthfulness";
  if (!consent.agreeVoluntary) errs.agreeVoluntary = "Must agree to voluntary donation";
  if (!consent.confirmOnceInLifetime) errs.confirmOnceInLifetime = "Must declare that you have never donated oocytes previously";
  if (personalInfo.maritalStatus === "Married" && !consent.husbandConsentConfirmed) {
    errs.husbandConsentConfirmed = "Statutory husband consent is mandatory under ART Act 2021";
  }
  if (!consent.allowStorage) errs.allowStorage = "Must consent to medical expenses & statutory insurance coverage";
  return errs;
}
