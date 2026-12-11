"use client";

import { Input } from "@/components/ui/input";
import { AlertCircle, Phone, UserCheck, Users } from "lucide-react";
import {
  BLOOD_GROUPS,
  COMPLEXIONS,
  EGG_MARITAL_STATUSES,
  EYE_COLORS,
  HAIR_COLORS,
  HEIGHT_OPTIONS,
  INDIAN_STATES,
  RELIGIONS,
  WEIGHT_OPTIONS,
  calculateAge,
  selectFieldClass,
} from "../constants";
import type {
  EggContactInfo,
  EggEmergencyContact,
  EggPersonalInfo,
  EggReferral,
} from "../validations/egg-registration.schema";

interface EggStepPersonalInfoProps {
  personalInfo: EggPersonalInfo;
  contactInfo: EggContactInfo;
  emergencyContact: EggEmergencyContact;
  referral: EggReferral;
  agentCode: string | null;
  phoneInput: string;
  sameAsResidential: boolean;
  setSameAsResidential: (val: boolean) => void;
  setEmailInput: (val: string) => void;
  setAgentCode: (val: string) => void;
  errors: Record<string, string>;
  clearError: (field: string) => void;
  updatePersonalInfo: (data: Partial<EggPersonalInfo>) => void;
  updateContactInfo: (data: Partial<EggContactInfo>) => void;
  updateEmergencyContact: (data: Partial<EggEmergencyContact>) => void;
  updateReferral: (data: Partial<EggReferral>) => void;
}

export function EggStepPersonalInfo({
  personalInfo,
  contactInfo,
  emergencyContact,
  referral,
  agentCode,
  phoneInput,
  sameAsResidential,
  setSameAsResidential,
  setEmailInput,
  setAgentCode,
  errors,
  clearError,
  updatePersonalInfo,
  updateContactInfo,
  updateEmergencyContact,
  updateReferral,
}: EggStepPersonalInfoProps) {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="p-4 rounded-xl bg-[#edf5f2] border border-[#285b63]/20 text-xs sm:text-[13px] text-[#162d34] flex items-start gap-3">
        <AlertCircle className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-semibold text-[#162d34]">Eligibility Criteria under ART Act 2021</p>
          <p className="mt-0.5 text-[#41595f] leading-relaxed">
            Egg donors must be female, aged between <strong className="text-[#162d34]">23 and 35 years</strong>, ever-married (Married, Divorced, or Widowed), and provide husband/spouse details.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2.5 border-b border-[#1d3840]/12 pb-2.5">
          <UserCheck className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
          <h4 className="font-editorial text-lg font-semibold text-[#162d34]">
            Personal Information &amp; Physical Profile
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Full Name (as on Aadhaar) <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              data-field="fullName"
              placeholder="Enter full legal name"
              value={personalInfo.fullName}
              onChange={(e) => {
                const cleaned = e.target.value.replace(/[^a-zA-Z\s.'-]/g, "");
                updatePersonalInfo({ fullName: cleaned });
                clearError("fullName");
              }}
              className={errors.fullName ? "border-[#c53b2c]/30" : ""}
            />
            {errors.fullName && <p className="text-[11px] text-[#c53b2c]">{errors.fullName}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Date of Birth <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              data-field="dateOfBirth"
              type="date"
              value={personalInfo.dateOfBirth}
              onChange={(e) => {
                const dob = e.target.value;
                const age = calculateAge(dob);
                updatePersonalInfo({ dateOfBirth: dob, age: age ?? undefined });
                clearError("dateOfBirth");
                clearError("age");
              }}
              className={errors.dateOfBirth ? "border-[#c53b2c]/30" : ""}
            />
            {errors.dateOfBirth && <p className="text-[11px] text-[#c53b2c]">{errors.dateOfBirth}</p>}
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#41595f]">
                Age (Years) <span className="text-[#c53b2c]">*</span>
              </label>
              {personalInfo.dateOfBirth &&
                (() => {
                  const calculatedAge = calculateAge(personalInfo.dateOfBirth);
                  if (calculatedAge === null) return null;
                  const isValid = calculatedAge >= 23 && calculatedAge <= 35;
                  return (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isValid ? "bg-teal-50 text-teal-700 border border-teal-200" : "bg-[#c53b2c]/8 text-[#c53b2c] border border-[#c53b2c]/30"
                      }`}
                    >
                      {isValid ? "Eligible (23-35)" : "Ineligible (23-35 only)"}
                    </span>
                  );
                })()}
            </div>
            <Input
              data-field="age"
              type="text"
              readOnly
              placeholder="Auto-calculated from Date of Birth"
              value={(() => {
                const calculatedAge = calculateAge(personalInfo.dateOfBirth);
                return calculatedAge !== null ? `${calculatedAge} Years` : "";
              })()}
              className="bg-[#faf7f0] font-semibold text-[#162d34] cursor-not-allowed"
            />
            {errors.age && <p className="text-[11px] text-[#c53b2c]">{errors.age}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Blood Group <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="bloodGroup"
              className={selectFieldClass(Boolean(errors.bloodGroup))}
              value={personalInfo.bloodGroup}
              onChange={(e) => {
                updatePersonalInfo({ bloodGroup: e.target.value });
                clearError("bloodGroup");
              }}
            >
              <option value="">Select Blood Group</option>
              {BLOOD_GROUPS.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
            {errors.bloodGroup && <p className="text-[11px] text-[#c53b2c]">{errors.bloodGroup}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Education / Qualification <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              data-field="education"
              placeholder="e.g. Graduate / 12th Pass"
              value={personalInfo.education || ""}
              onChange={(e) => {
                updatePersonalInfo({ education: e.target.value });
                clearError("education");
              }}
              className={errors.education ? "border-[#c53b2c]/30" : ""}
            />
            {errors.education && <p className="text-[11px] text-[#c53b2c]">{errors.education}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Donor Occupation <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              data-field="occupation"
              placeholder="e.g. Homemaker, Teacher"
              value={personalInfo.occupation || ""}
              onChange={(e) => {
                const cleaned = e.target.value.replace(/[^a-zA-Z\s.,/&()-]/g, "");
                updatePersonalInfo({ occupation: cleaned });
                clearError("occupation");
              }}
              className={errors.occupation ? "border-[#c53b2c]/30" : ""}
            />
            {errors.occupation && <p className="text-[11px] text-[#c53b2c]">{errors.occupation}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Monthly Income (INR) <span className="text-[#c53b2c]">*</span>
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-xs font-semibold text-[#41595f] bg-[#edf5f2] px-2 py-0.5 rounded-md pointer-events-none">
                ₹
              </span>
              <Input
                data-field="monthlyIncome"
                inputMode="numeric"
                maxLength={10}
                placeholder="e.g. 25000"
                value={(personalInfo.monthlyIncome || "").replace(/\D/g, "")}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "");
                  updatePersonalInfo({ monthlyIncome: digits });
                  clearError("monthlyIncome");
                }}
                className={`pl-11 font-mono tabular-nums ${errors.monthlyIncome ? "border-[#c53b2c]/30" : ""}`}
              />
            </div>
            {errors.monthlyIncome && <p className="text-[11px] text-[#c53b2c]">{errors.monthlyIncome}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Religion <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="religion"
              className={selectFieldClass(Boolean(errors.religion))}
              value={personalInfo.religion || ""}
              onChange={(e) => {
                updatePersonalInfo({ religion: e.target.value });
                clearError("religion");
              }}
            >
              <option value="">Select Religion</option>
              {RELIGIONS.map((rel) => (
                <option key={rel} value={rel}>
                  {rel}
                </option>
              ))}
            </select>
            {errors.religion && <p className="text-[11px] text-[#c53b2c]">{errors.religion}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Height (Feet) <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="height"
              className={selectFieldClass(Boolean(errors.height))}
              value={personalInfo.height || ""}
              onChange={(e) => {
                updatePersonalInfo({ height: e.target.value });
                clearError("height");
              }}
            >
              <option value="">Select Height (in feet)</option>
              {HEIGHT_OPTIONS.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
            {errors.height && <p className="text-[11px] text-[#c53b2c]">{errors.height}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Weight (kg) <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="weight"
              className={selectFieldClass(Boolean(errors.weight))}
              value={personalInfo.weight || ""}
              onChange={(e) => {
                updatePersonalInfo({ weight: e.target.value });
                clearError("weight");
              }}
            >
              <option value="">Select Weight (in kg)</option>
              {WEIGHT_OPTIONS.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
            {errors.weight && <p className="text-[11px] text-[#c53b2c]">{errors.weight}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Complexion / Skin Colour <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="complexion"
              className={selectFieldClass(Boolean(errors.complexion))}
              value={personalInfo.complexion || ""}
              onChange={(e) => {
                updatePersonalInfo({ complexion: e.target.value });
                clearError("complexion");
              }}
            >
              <option value="">Select Complexion</option>
              {COMPLEXIONS.map((comp) => (
                <option key={comp} value={comp}>
                  {comp}
                </option>
              ))}
            </select>
            {errors.complexion && <p className="text-[11px] text-[#c53b2c]">{errors.complexion}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Hair Color <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="hairColor"
              className={selectFieldClass(Boolean(errors.hairColor))}
              value={personalInfo.hairColor || ""}
              onChange={(e) => {
                updatePersonalInfo({ hairColor: e.target.value });
                clearError("hairColor");
              }}
            >
              <option value="">Select Hair Color</option>
              {HAIR_COLORS.map((hc) => (
                <option key={hc} value={hc}>
                  {hc}
                </option>
              ))}
            </select>
            {errors.hairColor && <p className="text-[11px] text-[#c53b2c]">{errors.hairColor}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Eye Color <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="eyeColor"
              className={selectFieldClass(Boolean(errors.eyeColor))}
              value={personalInfo.eyeColor || ""}
              onChange={(e) => {
                updatePersonalInfo({ eyeColor: e.target.value });
                clearError("eyeColor");
              }}
            >
              <option value="">Select Eye Color</option>
              {EYE_COLORS.map((ec) => (
                <option key={ec} value={ec}>
                  {ec}
                </option>
              ))}
            </select>
            {errors.eyeColor && <p className="text-[11px] text-[#c53b2c]">{errors.eyeColor}</p>}
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2.5 border-b border-[#1d3840]/12 pb-2.5">
          <Users className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
          <h4 className="font-editorial text-lg font-semibold text-[#162d34]">
            Marital, Husband &amp; Family Information
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Marital Status <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="maritalStatus"
              className={selectFieldClass(Boolean(errors.maritalStatus))}
              value={personalInfo.maritalStatus}
              onChange={(e) => {
                updatePersonalInfo({
                  maritalStatus: e.target.value as EggPersonalInfo["maritalStatus"],
                });
                clearError("maritalStatus");
              }}
            >
              <option value="">Select Marital Status</option>
              {EGG_MARITAL_STATUSES.map((ms) => (
                <option key={ms} value={ms}>
                  {ms}
                </option>
              ))}
            </select>
            {errors.maritalStatus && <p className="text-[11px] text-[#c53b2c]">{errors.maritalStatus}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              {personalInfo.maritalStatus === "Widowed"
                ? "Late Husband's Full Name"
                : personalInfo.maritalStatus === "Divorced" || personalInfo.maritalStatus === "Separated"
                ? "Husband's / Ex-Husband's Full Name"
                : "Husband's Full Name"}{" "}
              <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              data-field="husbandName"
              placeholder={
                personalInfo.maritalStatus === "Widowed"
                  ? "Late Husband's Legal Name"
                  : personalInfo.maritalStatus === "Divorced" || personalInfo.maritalStatus === "Separated"
                  ? "Husband's / Ex-Husband's Legal Name"
                  : "Husband's Legal Name"
              }
              value={personalInfo.husbandName || personalInfo.spouseName || ""}
              onChange={(e) => {
                const cleaned = e.target.value.replace(/[^a-zA-Z\s.'-]/g, "");
                updatePersonalInfo({ husbandName: cleaned, spouseName: cleaned });
                clearError("husbandName");
              }}
              className={errors.husbandName ? "border-[#c53b2c]/30" : ""}
            />
            {errors.husbandName && <p className="text-[11px] text-[#c53b2c]">{errors.husbandName}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              {personalInfo.maritalStatus === "Widowed"
                ? "Late Husband's Education / Qualification"
                : personalInfo.maritalStatus === "Divorced" || personalInfo.maritalStatus === "Separated"
                ? "Husband's / Ex-Husband's Education"
                : "Husband's Education / Qualification"}{" "}
              <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              data-field="husbandEducation"
              placeholder="e.g. Graduate, 12th Pass, Post-Graduate"
              value={personalInfo.husbandEducation || personalInfo.spouseEducation || ""}
              onChange={(e) => {
                updatePersonalInfo({ husbandEducation: e.target.value, spouseEducation: e.target.value });
                clearError("husbandEducation");
              }}
              className={errors.husbandEducation ? "border-[#c53b2c]/30" : ""}
            />
            {errors.husbandEducation && <p className="text-[11px] text-[#c53b2c]">{errors.husbandEducation}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              {personalInfo.maritalStatus === "Widowed"
                ? "Late Husband's Occupation (Prior)"
                : personalInfo.maritalStatus === "Divorced" || personalInfo.maritalStatus === "Separated"
                ? "Husband's / Ex-Husband's Occupation"
                : "Husband's Occupation"}{" "}
              <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              data-field="husbandOccupation"
              placeholder="e.g. Business, Engineer, Farmer, N/A"
              value={personalInfo.husbandOccupation || personalInfo.spouseOccupation || ""}
              onChange={(e) => {
                const cleaned = e.target.value.replace(/[^a-zA-Z\s.,/&()-]/g, "");
                updatePersonalInfo({ husbandOccupation: cleaned, spouseOccupation: cleaned });
                clearError("husbandOccupation");
              }}
              className={errors.husbandOccupation ? "border-[#c53b2c]/30" : ""}
            />
            {errors.husbandOccupation && <p className="text-[11px] text-[#c53b2c]">{errors.husbandOccupation}</p>}
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2.5 border-b border-[#1d3840]/12 pb-2.5">
          <Phone className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
          <h4 className="font-editorial text-lg font-semibold text-[#162d34]">
            Contact &amp; Residential Addresses
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Mobile Number (Verified) <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              value={contactInfo.mobileNumber || phoneInput}
              disabled
              className="bg-[#faf7f0] font-mono text-[#41595f] cursor-not-allowed text-xs h-9"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Alternate Mobile <span className="text-[#536c72] font-normal">(Optional)</span>
            </label>
            <Input
              data-field="alternateMobile"
              placeholder="10-digit alternate mobile number"
              maxLength={10}
              value={contactInfo.alternateMobile || ""}
              onChange={(e) => updateContactInfo({ alternateMobile: e.target.value.replace(/\D/g, "") })}
            />
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-semibold text-[#41595f]">
              Email Address <span className="text-[#536c72] font-normal">(Optional)</span>
            </label>
            <Input
              data-field="emailAddress"
              type="email"
              placeholder="Enter email address (optional)"
              value={contactInfo.emailAddress || ""}
              onChange={(e) => {
                updateContactInfo({ emailAddress: e.target.value });
                setEmailInput(e.target.value);
                if (errors.emailAddress) clearError("emailAddress");
              }}
              className={errors.emailAddress ? "border-[#c53b2c]/30" : ""}
            />
            {errors.emailAddress && <p className="text-[11px] text-[#c53b2c]">{errors.emailAddress}</p>}
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-semibold text-[#41595f]">
              Residential Address (as per Aadhaar Card) <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              data-field="permanentAddress"
              placeholder="Full permanent / residential address as printed on your Aadhaar card"
              value={contactInfo.permanentAddress || ""}
              onChange={(e) => {
                const val = e.target.value;
                if (sameAsResidential) {
                  updateContactInfo({ permanentAddress: val, currentAddress: val });
                } else {
                  updateContactInfo({ permanentAddress: val });
                }
                clearError("permanentAddress");
              }}
              className={errors.permanentAddress ? "border-[#c53b2c]/30" : ""}
            />
            {errors.permanentAddress && <p className="text-[11px] text-[#c53b2c]">{errors.permanentAddress}</p>}
          </div>

          <div className="md:col-span-2 flex items-center gap-2 py-0.5">
            <input
              type="checkbox"
              id="sameAsResidential"
              checked={sameAsResidential}
              onChange={(e) => {
                const checked = e.target.checked;
                setSameAsResidential(checked);
                if (checked) {
                  updateContactInfo({ currentAddress: contactInfo.permanentAddress || "" });
                  clearError("currentAddress");
                }
              }}
              className="accent-[#285b63] rounded w-4 h-4 cursor-pointer"
            />
            <label htmlFor="sameAsResidential" className="text-xs font-medium text-[#41595f] cursor-pointer select-none">
              Current address is same as Residential Address (as per Aadhaar Card)
            </label>
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-semibold text-[#41595f]">
              Current Address <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              data-field="currentAddress"
              placeholder="Current residence / Flat / House No, Street, Landmark"
              value={contactInfo.currentAddress || ""}
              disabled={sameAsResidential}
              onChange={(e) => {
                updateContactInfo({ currentAddress: e.target.value });
                clearError("currentAddress");
              }}
              className={`${errors.currentAddress ? "border-[#c53b2c]/30" : ""} ${
                sameAsResidential ? "bg-[#faf7f0] text-[#536c72] cursor-not-allowed" : ""
              }`}
            />
            {errors.currentAddress && <p className="text-[11px] text-[#c53b2c]">{errors.currentAddress}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              State <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="state"
              className={selectFieldClass(Boolean(errors.state))}
              value={contactInfo.state}
              onChange={(e) => {
                updateContactInfo({ state: e.target.value });
                clearError("state");
              }}
            >
              <option value="">Select State</option>
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            {errors.state && <p className="text-[11px] text-[#c53b2c]">{errors.state}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              City / District <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              data-field="city"
              placeholder="City / District"
              value={contactInfo.city}
              onChange={(e) => {
                const cleaned = e.target.value.replace(/[^a-zA-Z\s.-]/g, "");
                updateContactInfo({ city: cleaned, district: cleaned });
                clearError("city");
              }}
              className={errors.city ? "border-[#c53b2c]/30" : ""}
            />
            {errors.city && <p className="text-[11px] text-[#c53b2c]">{errors.city}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Pincode <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              data-field="pincode"
              placeholder="6-digit Pincode"
              maxLength={6}
              value={contactInfo.pincode}
              onChange={(e) => {
                updateContactInfo({ pincode: e.target.value.replace(/\D/g, "") });
                clearError("pincode");
              }}
              className={errors.pincode ? "border-[#c53b2c]/30" : ""}
            />
            {errors.pincode && <p className="text-[11px] text-[#c53b2c]">{errors.pincode}</p>}
          </div>
        </div>
      </div>

      <hr className="border-[#1d3840]/15" />
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-[#162d34]">Emergency Contact Person</h4>
          <p className="text-[11px] text-[#536c72]">Optional — only used for urgent clinical notifications if needed.</p>
        </div>
        <span className="text-[10px] font-semibold uppercase text-[#536c72] bg-[#edf5f2] px-2 py-0.5 rounded">
          Optional
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#41595f]">
            Contact Person Name <span className="text-[#536c72] font-normal">(Optional)</span>
          </label>
          <Input
            placeholder="Name of relative / husband"
            value={emergencyContact.contactPersonName || ""}
            onChange={(e) =>
              updateEmergencyContact({
                contactPersonName: e.target.value.replace(/[^a-zA-Z\s.'-]/g, ""),
              })
            }
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#41595f]">
            Relationship <span className="text-[#536c72] font-normal">(Optional)</span>
          </label>
          <Input
            placeholder="e.g. Husband, Mother, Brother"
            value={emergencyContact.relationship || ""}
            onChange={(e) =>
              updateEmergencyContact({
                relationship: e.target.value.replace(/[^a-zA-Z\s.'-]/g, ""),
              })
            }
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#41595f]">
            Emergency Phone Number <span className="text-[#536c72] font-normal">(Optional)</span>
          </label>
          <Input
            placeholder="10-digit phone number"
            maxLength={10}
            value={emergencyContact.phoneNumber || ""}
            onChange={(e) => updateEmergencyContact({ phoneNumber: e.target.value.replace(/\D/g, "") })}
          />
        </div>
      </div>

      <hr className="border-[#1d3840]/15" />
      <div>
        <h4 className="text-sm font-bold text-[#162d34]">Where did you hear from us?</h4>
        <p className="text-[11px] text-[#536c72]">Please let us know how you discovered Mediyaz ART Bank.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#41595f]">
            Where did you hear from us? <span className="text-[#c53b2c]">*</span>
          </label>
          <select
            data-field="sourceReferralType"
            className={selectFieldClass(false)}
            value={referral.sourceReferralType || "Online"}
            onChange={(e) => {
              const val = e.target.value;
              updateReferral({ sourceReferralType: val });
              if (val !== "Refer") {
                clearError("referId");
                clearError("referMobile");
              }
              if (val !== "Our Staff") {
                clearError("staffName");
              }
            }}
          >
            <option value="Online">Online</option>
            <option value="Our Staff">Our Staff</option>
            <option value="Refer">Refer</option>
          </select>
        </div>

        {referral.sourceReferralType === "Our Staff" && (
          <div className="space-y-1 animate-in fade-in">
            <label className="text-xs font-semibold text-[#41595f]">
              Staff Name <span className="text-[#c53b2c]">*</span>
            </label>
            <Input
              data-field="staffName"
              placeholder="Enter Staff Name"
              value={referral.referrerName || ""}
              onChange={(e) => {
                const val = e.target.value.replace(/[^a-zA-Z\s.'-]/g, "");
                updateReferral({ referrerName: val, patientOrDonorId: val });
                if (val.trim()) clearError("staffName");
              }}
              className={`text-xs font-medium ${errors.staffName ? "border-[#c53b2c]/30" : ""}`}
            />
            {errors.staffName && <p className="text-[11px] text-[#c53b2c]">{errors.staffName}</p>}
          </div>
        )}

        {referral.sourceReferralType === "Refer" && (
          <>
            <div className="space-y-1 animate-in fade-in">
              <label className="text-xs font-semibold text-[#41595f]">
                Refer Name <span className="text-[#c53b2c]">*</span>
              </label>
              <Input
                data-field="referId"
                placeholder="Enter Refer Name"
                value={referral.referrerName || referral.patientOrDonorId || agentCode || ""}
                onChange={(e) => {
                  const val = e.target.value;
                  updateReferral({ referrerName: val, patientOrDonorId: val });
                  setAgentCode(val);
                  if (val.trim()) clearError("referId");
                }}
                className={`text-xs font-medium ${errors.referId ? "border-[#c53b2c]/30" : ""}`}
              />
              {errors.referId && <p className="text-[11px] text-[#c53b2c]">{errors.referId}</p>}
            </div>

            <div className="space-y-1 animate-in fade-in">
              <label className="text-xs font-semibold text-[#41595f]">
                Refer Mobile Number <span className="text-[#c53b2c]">*</span>
              </label>
              <Input
                data-field="referMobile"
                type="tel"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={referral.mobileNumber || ""}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "");
                  updateReferral({ mobileNumber: val });
                  if (val.length === 10) clearError("referMobile");
                }}
                className={`text-xs font-medium font-mono ${errors.referMobile ? "border-[#c53b2c]/30" : ""}`}
              />
              {errors.referMobile && <p className="text-[11px] text-[#c53b2c]">{errors.referMobile}</p>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
