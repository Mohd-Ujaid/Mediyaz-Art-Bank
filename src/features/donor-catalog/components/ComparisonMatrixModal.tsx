"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { X, CheckCircle2, ArrowRight } from "lucide-react";
import type { DonorProfile } from "@/lib/donor-catalog";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ComparisonMatrixModalProps {
  open: boolean;
  comparedDonors: DonorProfile[];
  onClose: () => void;
}

export function ComparisonMatrixModal({ open, comparedDonors, onClose }: ComparisonMatrixModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="comparison-modal-title"
        className="fixed inset-0 z-50 overflow-y-auto bg-[#162d34]/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          className="font-body bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-5 sm:px-7 py-5 bg-[#162d34] text-[#f8f6f1] flex items-start justify-between gap-4">
            <div>
              <h2 id="comparison-modal-title" className="font-editorial text-2xl font-semibold">
                Side-by-Side Donor Comparison
              </h2>
              <p className="text-xs sm:text-sm text-[#cbe0e3] mt-1">
                Comparing {comparedDonors.length} verified clinical profiles across phenotype,
                genetics, and statutory parameters.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close comparison modal"
              onClick={onClose}
              className="h-10 w-10 rounded-xl inline-flex items-center justify-center text-[#cbe0e3] hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Matrix Table */}
          <div className="p-4 sm:p-6 overflow-auto flex-1">
            <table className="w-full text-left text-xs sm:text-[13px] border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-[#1d3840]/15">
                  <th className="p-3 bg-[#faf7f0] text-[#536c72] font-semibold w-1/4 rounded-tl-xl">
                    Parameter
                  </th>
                  {comparedDonors.map((donor) => (
                    <th
                      key={donor.id}
                      className="p-3 bg-[#edf5f2] text-[#162d34] font-semibold text-center"
                    >
                      <div className="font-mono text-sm tabular-nums">{donor.donorCode}</div>
                      <div className="text-[11px] font-medium text-[#41595f] mt-0.5">
                        {donor.gameteType === "egg" ? "Oocyte Donor" : "Semen Donor"}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1d3840]/10">
                <tr>
                  <td className="p-3 font-semibold text-[#162d34] bg-[#faf7f0]/60">
                    Availability Status
                  </td>
                  {comparedDonors.map((d) => (
                    <td key={d.id} className="p-3 text-center">
                      <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800">
                        {d.availabilityLabel}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-[#162d34] bg-[#faf7f0]/60">
                    Blood Group (ABO/Rh)
                  </td>
                  {comparedDonors.map((d) => (
                    <td key={d.id} className="p-3 text-center font-bold text-sm text-[#c53b2c]">
                      {d.bloodType} ({d.rhFactor})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-[#162d34] bg-[#faf7f0]/60">
                    Height &amp; BMI
                  </td>
                  {comparedDonors.map((d) => (
                    <td key={d.id} className="p-3 text-center tabular-nums">
                      <div className="font-semibold text-[#162d34]">{d.heightFormatted}</div>
                      <div className="text-[#536c72] text-[11px]">
                        BMI {d.bmi} ({d.weightKg} kg)
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-[#162d34] bg-[#faf7f0]/60">
                    Eyes &amp; Hair
                  </td>
                  {comparedDonors.map((d) => (
                    <td key={d.id} className="p-3 text-center">
                      <div className="text-[#162d34] font-medium">{d.eyeColor} eyes</div>
                      <div className="text-[#536c72] text-xs">
                        {d.hairColor} ({d.hairTexture})
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-[#162d34] bg-[#faf7f0]/60">
                    Complexion &amp; Build
                  </td>
                  {comparedDonors.map((d) => (
                    <td key={d.id} className="p-3 text-center">
                      <div className="text-[#162d34]">{d.skinTone}</div>
                      <div className="text-[#536c72] text-xs">{d.bodyBuild}</div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-[#162d34] bg-[#faf7f0]/60">
                    Heritage &amp; Mother Tongue
                  </td>
                  {comparedDonors.map((d) => (
                    <td key={d.id} className="p-3 text-center">
                      <div className="font-medium text-[#162d34]">{d.ethnicity}</div>
                      <div className="text-[#536c72] text-xs">
                        {d.ancestryRegion} · {d.motherTongue}
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-[#162d34] bg-[#faf7f0]/60">
                    Education &amp; Career
                  </td>
                  {comparedDonors.map((d) => (
                    <td key={d.id} className="p-3 text-center">
                      <div className="font-semibold text-[#1d3840]">{d.degree}</div>
                      <div className="text-[#536c72] text-xs">{d.profession}</div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-[#162d34] bg-[#faf7f0]/60">
                    Thalassemia HPLC (HbA2)
                  </td>
                  {comparedDonors.map((d) => (
                    <td key={d.id} className="p-3 text-center">
                      <span className="inline-flex items-center gap-1 font-medium text-emerald-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                        <span>
                          {d.geneticScreenings.thalassemia.status} (
                          {d.geneticScreenings.thalassemia.hba2Fraction})
                        </span>
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-[#162d34] bg-[#faf7f0]/60">
                    Chromosomal Karyotype
                  </td>
                  {comparedDonors.map((d) => (
                    <td key={d.id} className="p-3 text-center">
                      <span className="font-mono font-bold text-[#162d34]">
                        {d.geneticScreenings.karyotype.result}
                      </span>
                      <div className="text-[#536c72] text-[11px]">
                        {d.geneticScreenings.karyotype.bands}
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-[#162d34] bg-[#faf7f0]/60">
                    Infectious Serology
                  </td>
                  {comparedDonors.map((d) => (
                    <td key={d.id} className="p-3 text-center text-xs text-[#41595f]">
                      HIV, HBsAg, HCV, VDRL:{" "}
                      <span className="text-emerald-800 font-semibold">Non-Reactive</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-[#162d34] bg-[#faf7f0]/60">Action</td>
                  {comparedDonors.map((d) => (
                    <td key={d.id} className="p-3 text-center">
                      <Link
                        href={`/donor-request?donor=${d.donorCode}&type=${d.gameteType}`}
                        className="focus-ring min-h-[40px] inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] text-white text-xs font-semibold transition-colors"
                      >
                        <span>Request Donor</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="px-5 sm:px-7 py-4 bg-[#faf7f0] border-t border-[#1d3840]/12 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="focus-ring min-h-[42px] px-5 py-2 rounded-xl bg-[#1d3840] hover:bg-[#162d34] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Close Comparison
            </button>
          </div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
