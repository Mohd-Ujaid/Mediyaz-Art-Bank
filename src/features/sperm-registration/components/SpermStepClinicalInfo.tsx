"use client";

import { Input } from "@/components/ui/input";
import { HeartPulse } from "lucide-react";
import type { SpermDonorInfo, SpermMedicalInfo } from "../validations/sperm-registration.schema";

interface SpermStepClinicalInfoProps {
  donorInfo: SpermDonorInfo;
  medicalInfo: SpermMedicalInfo;
  updateDonorInfo: (data: Partial<SpermDonorInfo>) => void;
  updateMedicalInfo: (data: Partial<SpermMedicalInfo>) => void;
}

export function SpermStepClinicalInfo({
  donorInfo,
  medicalInfo,
  updateDonorInfo,
  updateMedicalInfo,
}: SpermStepClinicalInfoProps) {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 flex items-start gap-3">
        <HeartPulse className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
        <div className="text-xs text-teal-900">
          <p className="font-bold">ART Act 2021 Semen Screening Mandate</p>
          <p className="mt-0.5">
            Sperm donors undergo stringent testing for transmissible infections (HIV, HBsAg, HCV, VDRL) and karyotyping. Donors must maintain 2–7 days of sexual abstinence before sample donation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#41595f]">Abstinence Period (Days prior to donation)</label>
          <Input
            placeholder="e.g. 3 days"
            value={donorInfo.abstinencePeriod || ""}
            onChange={(e) => updateDonorInfo({ abstinencePeriod: e.target.value })}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#41595f]">Previous Semen Donation History</label>
          <select
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-xs"
            value={donorInfo.previousDonationHistory || ""}
            onChange={(e) => updateDonorInfo({ previousDonationHistory: e.target.value as "Yes" | "No" })}
          >
            <option value="">Select Option</option>
            <option value="No">No (First time donor)</option>
            <option value="Yes">Yes (Have donated previously)</option>
          </select>
        </div>

        {donorInfo.previousDonationHistory === "Yes" && (
          <>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#41595f]">Number of Previous Donations</label>
              <Input
                placeholder="e.g. 2"
                value={donorInfo.numberOfDonations || ""}
                onChange={(e) => updateDonorInfo({ numberOfDonations: e.target.value })}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#41595f]">Last Donation Date</label>
              <Input
                type="date"
                value={donorInfo.lastDonationDate || ""}
                onChange={(e) => updateDonorInfo({ lastDonationDate: e.target.value })}
              />
            </div>
          </>
        )}

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#41595f]">Diabetes</label>
          <select
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-xs"
            value={medicalInfo.diabetes || ""}
            onChange={(e) => updateMedicalInfo({ diabetes: e.target.value })}
          >
            <option value="">Select Option</option>
            <option value="No">No</option>
            <option value="Yes">Yes</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#41595f]">Hypertension</label>
          <select
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-xs"
            value={medicalInfo.hypertension || ""}
            onChange={(e) => updateMedicalInfo({ hypertension: e.target.value })}
          >
            <option value="">Select Option</option>
            <option value="No">No</option>
            <option value="Yes">Yes</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#41595f]">Smoking Status</label>
          <select
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-xs"
            value={medicalInfo.smokingStatus || ""}
            onChange={(e) => updateMedicalInfo({ smokingStatus: e.target.value })}
          >
            <option value="">Select Option</option>
            <option value="Never">Never</option>
            <option value="Occasionally">Occasionally</option>
            <option value="Regularly">Regularly</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#41595f]">Alcohol Consumption</label>
          <select
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-xs"
            value={medicalInfo.alcoholConsumption || ""}
            onChange={(e) => updateMedicalInfo({ alcoholConsumption: e.target.value })}
          >
            <option value="">Select Option</option>
            <option value="Never">Never</option>
            <option value="Socially">Socially</option>
            <option value="Regularly">Regularly</option>
          </select>
        </div>

        <div className="space-y-1 md:col-span-2">
          <label className="text-xs font-semibold text-[#41595f]">Medical / Surgical History Notes (Optional)</label>
          <Input
            placeholder="Any relevant past health conditions or surgical procedures"
            value={medicalInfo.medicalHistory || ""}
            onChange={(e) => updateMedicalInfo({ medicalHistory: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
