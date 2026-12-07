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
      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">Eligibility Criteria under ART Act 2021:</p>
          <p className="mt-0.5">
            Egg donors must be female, aged between <strong>23 and 35 years</strong>, ever-married (Married, Divorced, or Widowed), and provide husband/spouse details.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <UserCheck className="w-4 h-4 text-[#285b63]" />
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
            1. Personal Information &amp; Physical Profile
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Full Name (as on Aadhaar) <span className="text-rose-500">*</span>
            </label>
            <Input
              data-field="fullName"
              placeholder="Enter full legal name"
              value={personalInfo.fullName}
              onChange={(e) => {
                updatePersonalInfo({ fullName: e.target.value });
                clearError("fullName");
              }}
              className={errors.fullName ? "border-rose-500" : ""}
            />
            {errors.fullName && <p className="text-[11px] text-rose-500">{errors.fullName}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Date of Birth <span className="text-rose-500">*</span>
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
              className={errors.dateOfBirth ? "border-rose-500" : ""}
            />
            {errors.dateOfBirth && <p className="text-[11px] text-rose-500">{errors.dateOfBirth}</p>}
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">
                Age (Years) <span className="text-rose-500">*</span>
              </label>
              {personalInfo.dateOfBirth &&
                (() => {
                  const calculatedAge = calculateAge(personalInfo.dateOfBirth);
                  if (calculatedAge === null) return null;
                  const isValid = calculatedAge >= 23 && calculatedAge <= 35;
                  return (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isValid ? "bg-teal-50 text-teal-700 border border-teal-200" : "bg-rose-50 text-rose-700 border border-rose-200"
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
              className="bg-slate-50 font-semibold text-slate-800 cursor-not-allowed"
            />
            {errors.age && <p className="text-[11px] text-rose-500">{errors.age}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Blood Group <span className="text-rose-500">*</span>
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
            {errors.bloodGroup && <p className="text-[11px] text-rose-500">{errors.bloodGroup}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Education / Qualification <span className="text-rose-500">*</span>
            </label>
            <Input
              data-field="education"
              placeholder="e.g. Graduate / 12th Pass"
              value={personalInfo.education || ""}
              onChange={(e) => {
                updatePersonalInfo({ education: e.target.value });
                clearError("education");
              }}
              className={errors.education ? "border-rose-500" : ""}
            />
            {errors.education && <p className="text-[11px] text-rose-500">{errors.education}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Donor Occupation <span className="text-rose-500">*</span>
            </label>
            <Input
              data-field="occupation"
              placeholder="e.g. Homemaker, Teacher"
              value={personalInfo.occupation || ""}
              onChange={(e) => {
                updatePersonalInfo({ occupation: e.target.value });
                clearError("occupation");
              }}
              className={errors.occupation ? "border-rose-500" : ""}
            />
            {errors.occupation && <p className="text-[11px] text-rose-500">{errors.occupation}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              6. Monthly Income <span className="text-rose-500">*</span>
            </label>
            <Input
              data-field="monthlyIncome"
              placeholder="e.g. ₹25,000 / month"
              value={personalInfo.monthlyIncome || ""}
              onChange={(e) => {
                updatePersonalInfo({ monthlyIncome: e.target.value });
                clearError("monthlyIncome");
              }}
              className={errors.monthlyIncome ? "border-rose-500" : ""}
            />
            {errors.monthlyIncome && <p className="text-[11px] text-rose-500">{errors.monthlyIncome}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              7. Religion <span className="text-rose-500">*</span>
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
            {errors.religion && <p className="text-[11px] text-rose-500">{errors.religion}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Height (Feet) <span className="text-rose-500">*</span>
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
            {errors.height && <p className="text-[11px] text-rose-500">{errors.height}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Weight (kg) <span className="text-rose-500">*</span>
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
            {errors.weight && <p className="text-[11px] text-rose-500">{errors.weight}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Complexion / Skin Colour <span className="text-rose-500">*</span>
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
            {errors.complexion && <p className="text-[11px] text-rose-500">{errors.complexion}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Hair Color <span className="text-rose-500">*</span>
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
            {errors.hairColor && <p className="text-[11px] text-rose-500">{errors.hairColor}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Eye Color <span className="text-rose-500">*</span>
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
            {errors.eyeColor && <p className="text-[11px] text-rose-500">{errors.eyeColor}</p>}
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <Users className="w-4 h-4 text-[#285b63]" />
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
            2. Marital, Husband &amp; Children Information
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Marital Status <span className="text-rose-500">*</span>
            </label>
            <select
              data-field="maritalStatus"
              className={selectFieldClass(Boolean(errors.maritalStatus))}
              value={personalInfo.maritalStatus}
              onChange={(e) => {
                updatePersonalInfo({ maritalStatus: e.target.value as any });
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
            {errors.maritalStatus && <p className="text-[11px] text-rose-500">{errors.maritalStatus}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              {personalInfo.maritalStatus === "Widowed"
                ? "Late Husband's Full Name"
                : personalInfo.maritalStatus === "Divorced" || personalInfo.maritalStatus === "Separated"
                ? "Husband's / Ex-Husband's Full Name"
                : "Husband's Full Name"}{" "}
              <span className="text-rose-500">*</span>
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
                updatePersonalInfo({ husbandName: e.target.value, spouseName: e.target.value });
                clearError("husbandName");
              }}
              className={errors.husbandName ? "border-rose-500" : ""}
            />
            {errors.husbandName && <p className="text-[11px] text-rose-500">{errors.husbandName}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              {personalInfo.maritalStatus === "Widowed"
                ? "Late Husband's Education / Qualification"
                : personalInfo.maritalStatus === "Divorced" || personalInfo.maritalStatus === "Separated"
                ? "Husband's / Ex-Husband's Education"
                : "Husband's Education / Qualification"}{" "}
              <span className="text-rose-500">*</span>
            </label>
            <Input
              data-field="husbandEducation"
              placeholder="e.g. Graduate, 12th Pass, Post-Graduate"
              value={personalInfo.husbandEducation || personalInfo.spouseEducation || ""}
              onChange={(e) => {
                updatePersonalInfo({ husbandEducation: e.target.value, spouseEducation: e.target.value });
                clearError("husbandEducation");
              }}
              className={errors.husbandEducation ? "border-rose-500" : ""}
            />
            {errors.husbandEducation && <p className="text-[11px] text-rose-500">{errors.husbandEducation}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              {personalInfo.maritalStatus === "Widowed"
                ? "Late Husband's Occupation (Prior)"
                : personalInfo.maritalStatus === "Divorced" || personalInfo.maritalStatus === "Separated"
                ? "Husband's / Ex-Husband's Occupation"
                : "Husband's Occupation"}{" "}
              <span className="text-rose-500">*</span>
            </label>
            <Input
              data-field="husbandOccupation"
              placeholder="e.g. Business, Engineer, Farmer, N/A"
              value={personalInfo.husbandOccupation || personalInfo.spouseOccupation || ""}
              onChange={(e) => {
                updatePersonalInfo({ husbandOccupation: e.target.value, spouseOccupation: e.target.value });
                clearError("husbandOccupation");
              }}
              className={errors.husbandOccupation ? "border-rose-500" : ""}
            />
            {errors.husbandOccupation && <p className="text-[11px] text-rose-500">{errors.husbandOccupation}</p>}
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <Phone className="w-4 h-4 text-[#285b63]" />
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
            3. Contact &amp; Residential Addresses
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Mobile Number (Verified) <span className="text-rose-500">*</span>
            </label>
            <Input
              value={contactInfo.mobileNumber || phoneInput}
              disabled
              className="bg-slate-50 font-mono text-slate-600 cursor-not-allowed text-xs h-9"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Alternate Mobile <span className="text-slate-400 font-normal">(Optional)</span>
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
            <label className="text-xs font-semibold text-slate-700">
              Email Address <span className="text-slate-400 font-normal">(Optional)</span>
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
              className={errors.emailAddress ? "border-rose-500" : ""}
            />
            {errors.emailAddress && <p className="text-[11px] text-rose-500">{errors.emailAddress}</p>}
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-semibold text-slate-700">
              Residential Address (as per Aadhaar Card) <span className="text-rose-500">*</span>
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
              className={errors.permanentAddress ? "border-rose-500" : ""}
            />
            {errors.permanentAddress && <p className="text-[11px] text-rose-500">{errors.permanentAddress}</p>}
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
            <label htmlFor="sameAsResidential" className="text-xs font-medium text-slate-700 cursor-pointer select-none">
              Current address is same as Residential Address (as per Aadhaar Card)
            </label>
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-semibold text-slate-700">
              Current Address <span className="text-rose-500">*</span>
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
              className={`${errors.currentAddress ? "border-rose-500" : ""} ${
                sameAsResidential ? "bg-slate-50 text-slate-500 cursor-not-allowed" : ""
              }`}
            />
            {errors.currentAddress && <p className="text-[11px] text-rose-500">{errors.currentAddress}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              State <span className="text-rose-500">*</span>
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
            {errors.state && <p className="text-[11px] text-rose-500">{errors.state}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              City / District <span className="text-rose-500">*</span>
            </label>
            <Input
              data-field="city"
              placeholder="City / District"
              value={contactInfo.city}
              onChange={(e) => {
                updateContactInfo({ city: e.target.value, district: e.target.value });
                clearError("city");
              }}
              className={errors.city ? "border-rose-500" : ""}
            />
            {errors.city && <p className="text-[11px] text-rose-500">{errors.city}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">
              Pincode <span className="text-rose-500">*</span>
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
              className={errors.pincode ? "border-rose-500" : ""}
            />
            {errors.pincode && <p className="text-[11px] text-rose-500">{errors.pincode}</p>}
          </div>
        </div>
      </div>

      <hr className="border-gray-200" />
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-slate-800">Emergency Contact Person</h4>
          <p className="text-[11px] text-slate-500">Optional — only used for urgent clinical notifications if needed.</p>
        </div>
        <span className="text-[10px] font-semibold uppercase text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
          Optional
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">
            Contact Person Name <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <Input
            placeholder="Name of relative / husband"
            value={emergencyContact.contactPersonName || ""}
            onChange={(e) => updateEmergencyContact({ contactPersonName: e.target.value })}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">
            Relationship <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <Input
            placeholder="e.g. Husband, Mother, Brother"
            value={emergencyContact.relationship || ""}
            onChange={(e) => updateEmergencyContact({ relationship: e.target.value })}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">
            Emergency Phone Number <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <Input
            placeholder="10-digit phone number"
            maxLength={10}
            value={emergencyContact.phoneNumber || ""}
            onChange={(e) => updateEmergencyContact({ phoneNumber: e.target.value.replace(/\D/g, "") })}
          />
        </div>
      </div>

      <hr className="border-gray-200" />
      <div>
        <h4 className="text-sm font-bold text-slate-800">Where did you hear from us?</h4>
        <p className="text-[11px] text-slate-500">Please let us know how you discovered Mediyaz ART Bank.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">
            Where did you hear from us? <span className="text-rose-500">*</span>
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
            <label className="text-xs font-semibold text-slate-700">
              Staff Name <span className="text-rose-500">*</span>
            </label>
            <Input
              data-field="staffName"
              placeholder="Enter Staff Name"
              value={referral.referrerName || ""}
              onChange={(e) => {
                const val = e.target.value;
                updateReferral({ referrerName: val, patientOrDonorId: val });
                if (val.trim()) clearError("staffName");
              }}
              className={`text-xs font-medium ${errors.staffName ? "border-rose-500" : ""}`}
            />
            {errors.staffName && <p className="text-[11px] text-rose-500">{errors.staffName}</p>}
          </div>
        )}

        {referral.sourceReferralType === "Refer" && (
          <>
            <div className="space-y-1 animate-in fade-in">
              <label className="text-xs font-semibold text-slate-700">
                Refer Name <span className="text-rose-500">*</span>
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
                className={`text-xs font-medium ${errors.referId ? "border-rose-500" : ""}`}
              />
              {errors.referId && <p className="text-[11px] text-rose-500">{errors.referId}</p>}
            </div>

            <div className="space-y-1 animate-in fade-in">
              <label className="text-xs font-semibold text-slate-700">
                Refer Mobile Number <span className="text-rose-500">*</span>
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
                className={`text-xs font-medium font-mono ${errors.referMobile ? "border-rose-500" : ""}`}
              />
              {errors.referMobile && <p className="text-[11px] text-rose-500">{errors.referMobile}</p>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
