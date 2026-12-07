"use client";

import { Input } from "@/components/ui/input";
import { CheckCircle2 } from "lucide-react";
import {
  BLOOD_GROUPS,
  COMPLEXIONS,
  EYE_COLORS,
  HAIR_COLORS,
  HEIGHT_OPTIONS,
  INDIAN_STATES,
  MARITAL_STATUSES,
  WEIGHT_OPTIONS,
  calculateAge,
} from "../constants";
import type {
  SpermContactInfo,
  SpermEmergencyContact,
  SpermPersonalInfo,
  SpermReferral,
} from "../validations/sperm-registration.schema";

interface SpermStepPersonalInfoProps {
  personalInfo: SpermPersonalInfo;
  contactInfo: SpermContactInfo;
  emergencyContact: SpermEmergencyContact;
  referral: SpermReferral;
  agentCode: string | null;
  phoneInput: string;
  setEmailInput: (val: string) => void;
  setAgentCode: (val: string) => void;
  errors: Record<string, string>;
  clearError: (field: string) => void;
  updatePersonalInfo: (data: Partial<SpermPersonalInfo>) => void;
  updateContactInfo: (data: Partial<SpermContactInfo>) => void;
  updateEmergencyContact: (data: Partial<SpermEmergencyContact>) => void;
  updateReferral: (data: Partial<SpermReferral>) => void;
}

export function SpermStepPersonalInfo({
  personalInfo,
  contactInfo,
  emergencyContact,
  referral,
  agentCode,
  phoneInput,
  setEmailInput,
  setAgentCode,
  errors,
  clearError,
  updatePersonalInfo,
  updateContactInfo,
  updateEmergencyContact,
  updateReferral,
}: SpermStepPersonalInfoProps) {
  return (
    <div className="space-y-6 animate-in fade-in">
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
                const isValid = calculatedAge >= 21 && calculatedAge <= 55;
                return (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isValid ? "bg-teal-50 text-teal-700 border border-teal-200" : "bg-rose-50 text-rose-700 border border-rose-200"
                    }`}
                  >
                    {isValid ? "Eligible (21-55)" : "Ineligible (21-55 only)"}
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
            className={`w-full h-9 rounded-md border bg-background px-3 text-xs ${errors.bloodGroup ? "border-rose-500" : "border-input"}`}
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
            Marital Status <span className="text-rose-500">*</span>
          </label>
          <select
            data-field="maritalStatus"
            className={`w-full h-9 rounded-md border bg-background px-3 text-xs ${errors.maritalStatus ? "border-rose-500" : "border-input"}`}
            value={personalInfo.maritalStatus}
            onChange={(e) => {
              updatePersonalInfo({ maritalStatus: e.target.value });
              clearError("maritalStatus");
            }}
          >
            <option value="">Select Marital Status</option>
            {MARITAL_STATUSES.map((ms) => (
              <option key={ms} value={ms}>
                {ms}
              </option>
            ))}
          </select>
          {errors.maritalStatus && <p className="text-[11px] text-rose-500">{errors.maritalStatus}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">
            Education / Qualification <span className="text-rose-500">*</span>
          </label>
          <Input
            data-field="education"
            placeholder="e.g. Graduate / B.Tech / M.Sc"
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
            Occupation / Profession <span className="text-rose-500">*</span>
          </label>
          <Input
            data-field="occupation"
            placeholder="e.g. Software Engineer, Teacher, Accountant"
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
            Height (Feet) <span className="text-rose-500">*</span>
          </label>
          <select
            data-field="height"
            className={`w-full h-9 rounded-md border bg-background px-3 text-xs ${errors.height ? "border-rose-500" : "border-input"}`}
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
            className={`w-full h-9 rounded-md border bg-background px-3 text-xs ${errors.weight ? "border-rose-500" : "border-input"}`}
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
            Skin Colour / Complexion <span className="text-rose-500">*</span>
          </label>
          <select
            data-field="complexion"
            className={`w-full h-9 rounded-md border bg-background px-3 text-xs ${errors.complexion ? "border-rose-500" : "border-input"}`}
            value={personalInfo.complexion || ""}
            onChange={(e) => {
              updatePersonalInfo({ complexion: e.target.value });
              clearError("complexion");
            }}
          >
            <option value="">Select Skin Colour</option>
            {COMPLEXIONS.map((c) => (
              <option key={c} value={c}>
                {c}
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
            className={`w-full h-9 rounded-md border bg-background px-3 text-xs ${errors.hairColor ? "border-rose-500" : "border-input"}`}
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
            className={`w-full h-9 rounded-md border bg-background px-3 text-xs ${errors.eyeColor ? "border-rose-500" : "border-input"}`}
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

      <hr className="border-gray-200" />
      <h4 className="text-sm font-bold text-slate-800">Contact &amp; Address Details</h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1 md:col-span-2">
          <label className="text-xs font-semibold text-slate-700">
            Current Address <span className="text-rose-500">*</span>
          </label>
          <Input
            data-field="currentAddress"
            placeholder="Flat / House No, Street, Landmark"
            value={contactInfo.currentAddress}
            onChange={(e) => {
              updateContactInfo({ currentAddress: e.target.value });
              clearError("currentAddress");
            }}
            className={errors.currentAddress ? "border-rose-500" : ""}
          />
          {errors.currentAddress && <p className="text-[11px] text-rose-500">{errors.currentAddress}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">
            State <span className="text-rose-500">*</span>
          </label>
          <select
            data-field="state"
            className={`w-full h-9 rounded-md border bg-background px-3 text-xs ${errors.state ? "border-rose-500" : "border-input"}`}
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

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <span>Mobile Number (Verified)</span>
            <span className="text-rose-500">*</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 inline" />
          </label>
          <Input
            value={contactInfo.mobileNumber || phoneInput}
            disabled
            className="bg-slate-50 font-mono text-slate-700 cursor-not-allowed text-xs h-9 border-slate-300"
          />
        </div>

        <div className="space-y-1">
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
            placeholder="Name of relative / kin"
            value={emergencyContact.contactPersonName || ""}
            onChange={(e) => updateEmergencyContact({ contactPersonName: e.target.value })}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700">
            Relationship <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <Input
            placeholder="e.g. Spouse, Father, Brother"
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
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-xs"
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
