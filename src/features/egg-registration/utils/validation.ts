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

export function validateEggStep1(
  personalInfo: EggPersonalInfo,
  contactInfo: EggContactInfo,
  referral: EggReferral,
  agentCode: string | null
): Record<string, string> {
  const errs: Record<string, string> = {};
  if (!personalInfo.fullName?.trim()) errs.fullName = "Full name is required";
  if (!personalInfo.dateOfBirth) errs.dateOfBirth = "Date of birth is required";
  if (!personalInfo.bloodGroup) errs.bloodGroup = "Blood group is required";
  if (!personalInfo.maritalStatus) errs.maritalStatus = "Marital status is required";
  if (!personalInfo.education?.trim()) errs.education = "Education qualification is required";
  if (!personalInfo.occupation?.trim()) errs.occupation = "Occupation is required";
  if (!personalInfo.monthlyIncome?.trim()) errs.monthlyIncome = "Monthly income is required";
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

  if (!personalInfo.husbandName?.trim() && !personalInfo.spouseName?.trim()) {
    errs.husbandName =
      personalInfo.maritalStatus === "Widowed"
        ? "Late husband's name is required under ART Act 2021"
        : "Husband's name is required under ART Act 2021";
  }
  if (!personalInfo.husbandOccupation?.trim() && !personalInfo.spouseOccupation?.trim()) {
    errs.husbandOccupation = "Husband's occupation is required under ART Act 2021";
  }
  if (!personalInfo.husbandEducation?.trim() && !personalInfo.spouseEducation?.trim()) {
    errs.husbandEducation = "Husband's education / qualification is required under ART Act 2021";
  }

  if (!contactInfo.permanentAddress?.trim()) errs.permanentAddress = "Residential address (as per Aadhaar Card) is required";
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
