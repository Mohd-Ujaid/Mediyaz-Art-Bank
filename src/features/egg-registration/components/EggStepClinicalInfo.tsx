"use client";

import { ClipboardList, HeartPulse } from "lucide-react";
import { selectFieldClass } from "../constants";
import type { EggDonorInfo, EggMedicalInfo } from "../validations/egg-registration.schema";

interface EggStepClinicalInfoProps {
  donorInfo: EggDonorInfo;
  medicalInfo: EggMedicalInfo;
  errors: Record<string, string>;
  clearError: (field: string) => void;
  updateDonorInfo: (data: Partial<EggDonorInfo>) => void;
  updateMedicalInfo: (data: Partial<EggMedicalInfo>) => void;
}

export function EggStepClinicalInfo({
  donorInfo,
  medicalInfo,
  errors,
  clearError,
  updateDonorInfo,
  updateMedicalInfo,
}: EggStepClinicalInfoProps) {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="space-y-4">
        <div className="flex items-center gap-2.5 border-b border-[#1d3840]/12 pb-2.5">
          <ClipboardList className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
          <h4 className="font-editorial text-lg font-semibold text-[#162d34]">
            Obstetric History
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Number of deliveries <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="numberOfDeliveries"
              className={selectFieldClass(Boolean(errors.numberOfDeliveries))}
              value={donorInfo.numberOfDeliveries || ""}
              onChange={(e) => {
                updateDonorInfo({ numberOfDeliveries: e.target.value });
                clearError("numberOfDeliveries");
              }}
            >
              <option value="">Select Number of Deliveries</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="5+">5+</option>
            </select>
            {errors.numberOfDeliveries && (
              <p className="text-[11px] text-[#c53b2c]">{errors.numberOfDeliveries}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Number of abortions <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="numberOfAbortions"
              className={selectFieldClass(Boolean(errors.numberOfAbortions))}
              value={donorInfo.numberOfAbortions || ""}
              onChange={(e) => {
                updateDonorInfo({ numberOfAbortions: e.target.value });
                clearError("numberOfAbortions");
              }}
            >
              <option value="">Select Number of Abortions</option>
              <option value="No">No / None</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3+">3+</option>
            </select>
            {errors.numberOfAbortions && (
              <p className="text-[11px] text-[#c53b2c]">{errors.numberOfAbortions}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Other points of note <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="otherPointsOfNote"
              className={selectFieldClass(Boolean(errors.otherPointsOfNote))}
              value={donorInfo.otherPointsOfNote || ""}
              onChange={(e) => {
                updateDonorInfo({ otherPointsOfNote: e.target.value });
                clearError("otherPointsOfNote");
              }}
            >
              <option value="">Select Other Points of Note</option>
              <option value="No">No</option>
              <option value="Full-term vaginal delivery">Full-term vaginal delivery</option>
              <option value="Full-term caesarean delivery (LSCS)">Full-term caesarean delivery (LSCS)</option>
              <option value="Other">Other</option>
            </select>
            {errors.otherPointsOfNote && (
              <p className="text-[11px] text-[#c53b2c]">{errors.otherPointsOfNote}</p>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2.5 border-b border-[#1d3840]/12 pb-2.5">
          <HeartPulse className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
          <h4 className="font-editorial text-lg font-semibold text-[#162d34]">
            Medical &amp; Clinical History
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Menstrual history <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="menstrualCycleDetails"
              className={selectFieldClass(Boolean(errors.menstrualCycleDetails))}
              value={donorInfo.menstrualCycleDetails || ""}
              onChange={(e) => {
                updateDonorInfo({ menstrualCycleDetails: e.target.value });
                clearError("menstrualCycleDetails");
              }}
            >
              <option value="">Select Menstrual History</option>
              <option value="Regular">Regular</option>
              <option value="Regular (28-30 days cycle)">Regular (28-30 days cycle)</option>
              <option value="Irregular">Irregular</option>
              <option value="No">No</option>
            </select>
            {errors.menstrualCycleDetails && (
              <p className="text-[11px] text-[#c53b2c]">{errors.menstrualCycleDetails}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              History of use of contraceptives <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="contraceptiveHistory"
              className={selectFieldClass(Boolean(errors.contraceptiveHistory))}
              value={donorInfo.contraceptiveHistory || ""}
              onChange={(e) => {
                updateDonorInfo({ contraceptiveHistory: e.target.value });
                clearError("contraceptiveHistory");
              }}
            >
              <option value="">Select Contraceptive History</option>
              <option value="No">No</option>
              <option value="Yes (OCP / Barrier)">Yes (OCP / Barrier)</option>
              <option value="Yes (IUD / Copper-T)">Yes (IUD / Copper-T)</option>
              <option value="Yes">Yes</option>
            </select>
            {errors.contraceptiveHistory && (
              <p className="text-[11px] text-[#c53b2c]">{errors.contraceptiveHistory}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Medical history <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="medicalHistory"
              className={selectFieldClass(Boolean(errors.medicalHistory))}
              value={medicalInfo.medicalHistory || ""}
              onChange={(e) => {
                updateMedicalInfo({ medicalHistory: e.target.value });
                clearError("medicalHistory");
              }}
            >
              <option value="">Select Medical History</option>
              <option value="No">No (Nil Significant Medical History)</option>
              <option value="Yes">Yes (Has medical conditions)</option>
            </select>
            {errors.medicalHistory && (
              <p className="text-[11px] text-[#c53b2c]">{errors.medicalHistory}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Family history from the medical point of view <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="familyMedicalHistory"
              className={selectFieldClass(Boolean(errors.familyMedicalHistory))}
              value={medicalInfo.familyMedicalHistory || ""}
              onChange={(e) => {
                updateMedicalInfo({ familyMedicalHistory: e.target.value });
                clearError("familyMedicalHistory");
              }}
            >
              <option value="">Select Family Medical History</option>
              <option value="No">No (Nil Significant Family Medical History)</option>
              <option value="Yes">Yes (Has family medical conditions)</option>
            </select>
            {errors.familyMedicalHistory && (
              <p className="text-[11px] text-[#c53b2c]">{errors.familyMedicalHistory}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              History of any abnormality in a child of the donor <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="childAbnormalityHistory"
              className={selectFieldClass(Boolean(errors.childAbnormalityHistory))}
              value={medicalInfo.childAbnormalityHistory || medicalInfo.geneticDisorders || ""}
              onChange={(e) => {
                updateMedicalInfo({
                  childAbnormalityHistory: e.target.value,
                  geneticDisorders: e.target.value,
                });
                clearError("childAbnormalityHistory");
              }}
            >
              <option value="">Select Option</option>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
            {errors.childAbnormalityHistory && (
              <p className="text-[11px] text-[#c53b2c]">{errors.childAbnormalityHistory}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              History of blood transfusion <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="bloodTransfusionHistory"
              className={selectFieldClass(Boolean(errors.bloodTransfusionHistory))}
              value={donorInfo.bloodTransfusionHistory || ""}
              onChange={(e) => {
                updateDonorInfo({ bloodTransfusionHistory: e.target.value });
                clearError("bloodTransfusionHistory");
              }}
            >
              <option value="">Select Option</option>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
            {errors.bloodTransfusionHistory && (
              <p className="text-[11px] text-[#c53b2c]">{errors.bloodTransfusionHistory}</p>
            )}
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-semibold text-[#41595f]">
              History of substance abuse <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="substanceAbuseHistory"
              className={selectFieldClass(Boolean(errors.substanceAbuseHistory))}
              value={donorInfo.substanceAbuseHistory || ""}
              onChange={(e) => {
                updateDonorInfo({ substanceAbuseHistory: e.target.value });
                clearError("substanceAbuseHistory");
              }}
            >
              <option value="">Select Option</option>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
            {errors.substanceAbuseHistory && (
              <p className="text-[11px] text-[#c53b2c]">{errors.substanceAbuseHistory}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Age of Youngest Living Child (Years) <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="pregnancyHistory"
              className={selectFieldClass(Boolean(errors.pregnancyHistory))}
              value={donorInfo.pregnancyHistory || ""}
              onChange={(e) => {
                updateDonorInfo({ pregnancyHistory: e.target.value });
                clearError("pregnancyHistory");
              }}
            >
              <option value="">Select Age of Youngest Child</option>
              <option value="3 years">3 years</option>
              <option value="4 years">4 years</option>
              <option value="5 years">5 years</option>
              <option value="6 years">6 years</option>
              <option value="7 years">7 years</option>
              <option value="8+ years">8+ years</option>
            </select>
            {errors.pregnancyHistory && (
              <p className="text-[11px] text-[#c53b2c]">{errors.pregnancyHistory}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Have you ever donated eggs before? <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="previousEggDonation"
              className={selectFieldClass(Boolean(errors.previousEggDonation))}
              value={donorInfo.previousEggDonation || ""}
              onChange={(e) => {
                updateDonorInfo({ previousEggDonation: e.target.value as "Yes" | "No" });
                clearError("previousEggDonation");
              }}
            >
              <option value="">Select Option</option>
              <option value="No">No (Never donated eggs before)</option>
              <option value="Yes">Yes (Have donated eggs previously)</option>
            </select>
            {errors.previousEggDonation && (
              <p className="text-[11px] text-[#c53b2c]">{errors.previousEggDonation}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Diabetes <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="diabetes"
              className={selectFieldClass(Boolean(errors.diabetes))}
              value={medicalInfo.diabetes || ""}
              onChange={(e) => {
                updateMedicalInfo({ diabetes: e.target.value });
                clearError("diabetes");
              }}
            >
              <option value="">Select Option</option>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
            {errors.diabetes && <p className="text-[11px] text-[#c53b2c]">{errors.diabetes}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#41595f]">
              Hypertension <span className="text-[#c53b2c]">*</span>
            </label>
            <select
              data-field="hypertension"
              className={selectFieldClass(Boolean(errors.hypertension))}
              value={medicalInfo.hypertension || ""}
              onChange={(e) => {
                updateMedicalInfo({ hypertension: e.target.value });
                clearError("hypertension");
              }}
            >
              <option value="">Select Option</option>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
            {errors.hypertension && (
              <p className="text-[11px] text-[#c53b2c]">{errors.hypertension}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
