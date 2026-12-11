export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
export const EGG_MARITAL_STATUSES = ["Married", "Divorced", "Widowed", "Separated"] as const;
export const COMPLEXIONS = ["Fair", "Very Fair", "Wheatish", "Medium", "Olive", "Brown", "Dark"] as const;
export const HAIR_COLORS = ["Black", "Dark Brown", "Brown", "Light Brown", "Blonde", "Other"] as const;
export const EYE_COLORS = ["Black", "Dark Brown", "Brown", "Hazel", "Green", "Blue", "Grey", "Other"] as const;
export const RELIGIONS = ["Hindu", "Muslim", "Christian", "Sikh", "Jain", "Buddhist", "Parsi", "Jewish", "Other"] as const;

export const HEIGHT_OPTIONS = [
  "4 ft 6 in", "4 ft 7 in", "4 ft 8 in", "4 ft 9 in", "4 ft 10 in", "4 ft 11 in",
  "5 ft 0 in", "5 ft 1 in", "5 ft 2 in", "5 ft 3 in", "5 ft 4 in", "5 ft 5 in",
  "5 ft 6 in", "5 ft 7 in", "5 ft 8 in", "5 ft 9 in", "5 ft 10 in", "5 ft 11 in",
  "6 ft 0 in", "6 ft 1 in", "6 ft 2 in", "6 ft 3 in", "6 ft 4 in", "6 ft 5 in", "6 ft 6 in", "6 ft 7 in",
] as const;

export const WEIGHT_OPTIONS = Array.from({ length: 81 }, (_, i) => `${40 + i} kg`);

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu and Kashmir", "Chandigarh", "Puducherry", "Other",
] as const;

export const EGG_DOCUMENTS = [
  { key: "passportPhoto", label: "Donor Photograph", required: true, folder: "profile-images", cropMode: "photo" as const },
  { key: "aadhaarFront", label: "Aadhaar Card (Front)", required: true, folder: "documents", cropMode: "document" as const },
  { key: "aadhaarBack", label: "Aadhaar Card (Back)", required: true, folder: "documents", cropMode: "document" as const },
  { key: "signature", label: "Donor Digital Signature", required: true, folder: "documents", cropMode: "signature" as const },
  { key: "husbandAadhaar", label: "Husband's Aadhaar Card (Front) (Optional)", required: false, folder: "documents", cropMode: "document" as const },
  { key: "husbandAadhaarBack", label: "Husband's Aadhaar Card (Back) (Optional)", required: false, folder: "documents", cropMode: "document" as const },
  { key: "husbandPan", label: "Husband's PAN Card (Optional)", required: false, folder: "documents", cropMode: "document" as const },
] as const;

export const EGG_WIZARD_STEPS = [
  { step: 1, label: "Identity & Spouse Details" },
  { step: 2, label: "Obstetric & Clinical" },
  { step: 3, label: "Documents Upload" },
  { step: 4, label: "Review Your Details" },
  { step: 5, label: "Legal Documents" },
] as const;

export function calculateAge(dobString?: string): number | null {
  if (!dobString) return null;
  const birthDate = new Date(dobString);
  if (isNaN(birthDate.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age >= 0 ? age : null;
}

export const selectFieldClass = (hasError?: boolean, extraClass = "") =>
  `w-full min-h-[44px] rounded-xl border bg-[#faf7f0]/45 pl-3.5 pr-10 text-sm text-[#162d34] transition-colors focus:outline-none focus:bg-white focus:border-[#285b63] focus:ring-2 focus:ring-[#285b63]/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 ${
    hasError ? "border-[#c53b2c] ring-1 ring-[#c53b2c]" : "border-[#1d3840]/18"
  } ${extraClass}`.trim();
