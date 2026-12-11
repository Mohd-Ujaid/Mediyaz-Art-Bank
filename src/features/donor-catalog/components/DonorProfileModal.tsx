"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { X, CheckCircle2, ShieldCheck, ArrowRight, Check, Plus } from "lucide-react";
import type { DonorProfile } from "@/lib/donor-catalog";
import type { ProfileTab } from "../types";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface DonorProfileModalProps {
  donor: DonorProfile | null;
  activeTab: ProfileTab;
  isCompared: boolean;
  onChangeTab: (tab: ProfileTab) => void;
  onToggleCompare: (id: string) => void;
  onClose: () => void;
}

const PROFILE_TABS: { id: ProfileTab; label: string }[] = [
  { id: "phenotype", label: "Basic Information" },
  { id: "genetics", label: "Viral Markers" },
  { id: "pedigree", label: "Family Medical History" },
  { id: "compliance", label: "ART Act Compliance" },
];

export function DonorProfileModal({
  donor,
  activeTab,
  isCompared,
  onChangeTab,
  onToggleCompare,
  onClose,
}: DonorProfileModalProps) {
  useEffect(() => {
    if (!donor) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [donor, onClose]);

  if (!donor) return null;

  const isEgg = donor.gameteType === "egg";

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="donor-profile-modal-title"
        className="fixed inset-0 z-50 overflow-y-auto bg-[#162d34]/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          className="font-body bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden"
        >
          {/* Modal Header */}
          <div className="bg-[#162d34] text-[#f8f6f1] px-5 sm:px-7 pt-5 sm:pt-6 pb-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl shrink-0 overflow-hidden ${
                    isEgg ? "bg-[#faf7f0]" : "bg-[#edf5f2]"
                  }`}
                >
                  <Image
                    src={isEgg ? "/img/woman.png" : "/img/man.png"}
                    alt={isEgg ? "Oocyte Donor" : "Semen Donor"}
                    width={160}
                    height={160}
                    className="object-cover w-full h-full"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      id="donor-profile-modal-title"
                      className="font-mono text-xs sm:text-sm font-bold bg-white/12 px-2.5 py-0.5 rounded-md text-[#f8f6f1] tabular-nums"
                    >
                      {donor.donorCode}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        isEgg
                          ? "bg-[#c53b2c]/30 text-[#ffd8d2]"
                          : "bg-white/10 text-[#e3c582]"
                      }`}
                    >
                      {isEgg ? "Oocyte (Egg) Donor" : "Semen (Sperm) Donor"}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#cbe0e3] mt-2 leading-relaxed">
                    {donor.ethnicity} · {donor.degree} · {donor.heightFormatted} · Blood{" "}
                    <strong className="font-semibold text-[#e3c582]">{donor.bloodType}</strong>
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close donor profile modal"
                onClick={onClose}
                className="h-11 w-11 rounded-xl inline-flex items-center justify-center text-[#cbe0e3] hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Unified Responsive Tab Rail */}
            <div
              role="tablist"
              aria-label="Donor profile sections"
              className="mt-5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
            >
              {PROFILE_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => onChangeTab(tab.id)}
                    className={`relative min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? "text-[#162d34]" : "text-[#cbe0e3] hover:text-white hover:bg-white/8"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="donor-profile-tab-pill"
                        transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                        className="absolute inset-0 rounded-xl bg-white"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-5 sm:p-7 overflow-y-auto flex-1 text-sm">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
              >
                {activeTab === "phenotype" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-editorial text-xl font-semibold text-[#162d34] mb-3.5">
                        Physical Details
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <InfoTile
                          label="Blood Group"
                          value={`${donor.bloodType} (${donor.rhFactor})`}
                          accent="terracotta"
                        />
                        <InfoTile label="Skin Complexion" value={donor.skinTone} />
                        <InfoTile label="Height" value={donor.heightFormatted} accent="teal" />
                        <InfoTile label="Weight" value={`${donor.weightKg} kg`} />
                        <InfoTile label="Eye Color" value={donor.eyeColor} />
                        <InfoTile label="Hair Color" value={donor.hairColor} />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-editorial text-xl font-semibold text-[#162d34] mb-3.5">
                        Education &amp; Occupation
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <InfoTile label="Education" value={donor.degree} accent="teal" />
                        <InfoTile label="Occupation" value={donor.profession} />
                      </div>
                    </div>

                    <div className="bg-[#edf5f2] p-5 rounded-xl">
                      <h4 className="font-editorial text-base font-semibold text-[#162d34]">
                        Reproductive History &amp; Proven Fertility
                      </h4>
                      <p className="mt-1.5 text-sm sm:text-base text-[#2c444a] leading-relaxed">
                        {donor.provenFertility}
                      </p>
                      <p className="mt-2 text-xs sm:text-sm font-semibold text-[#c53b2c]">
                        Living Children: {donor.livingChildren} (Verified per Section 27(2) of
                        Indian ART Act)
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "genetics" && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-editorial text-xl font-semibold text-[#162d34] mb-3.5">
                        Clinical &amp; Viral Marker Screening
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <InfoTile
                          label="HIV Type 1 & 2"
                          value={donor.geneticScreenings.infectiousSerology.hiv}
                          accent="teal"
                        />
                        <InfoTile
                          label="Hepatitis B Virus (HBV)"
                          value={donor.geneticScreenings.infectiousSerology.hbsAg}
                          accent="teal"
                        />
                        <InfoTile
                          label="Hepatitis C Virus (HCV)"
                          value={donor.geneticScreenings.infectiousSerology.hcv}
                          accent="teal"
                        />
                        <InfoTile
                          label="VDRL (Syphilis)"
                          value={donor.geneticScreenings.infectiousSerology.vdrl}
                          accent="teal"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "pedigree" && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-editorial text-xl font-semibold text-[#162d34]">
                        3-Generation Family Health Pedigree
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#41595f] leading-relaxed max-w-[62ch]">
                        Clinically reviewed to screen out familial predispositions to hereditary
                        metabolic, cardiac, oncological, or neurodegenerative conditions.
                      </p>
                      <div className="mt-4 divide-y divide-[#1d3840]/12 border-y border-[#1d3840]/12">
                        <PedigreeRow
                          title="Maternal Grandparents"
                          text={donor.familyPedigree.maternalGrandparents}
                        />
                        <PedigreeRow
                          title="Paternal Grandparents"
                          text={donor.familyPedigree.paternalGrandparents}
                        />
                        <PedigreeRow
                          title="Parents (Mother & Father)"
                          text={donor.familyPedigree.parents}
                        />
                        <PedigreeRow title="Siblings" text={donor.familyPedigree.siblings} />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "compliance" && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-editorial text-xl font-semibold text-[#162d34]">
                        Statutory ART Act 2021 Certification
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#41595f]">
                        Official regulatory verification parameters logged with the National ART
                        Registry of India.
                      </p>

                      <dl className="mt-4 rounded-xl bg-[#edf5f2]/70 border border-[#285b63]/15 divide-y divide-[#1d3840]/10 px-4 sm:px-5">
                        <div className="py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                          <dt className="font-medium text-[#41595f]">
                            National ART Registry Token
                          </dt>
                          <dd className="font-mono font-bold text-[#162d34] tabular-nums">
                            {donor.statutoryCompliance.registryToken}
                          </dd>
                        </div>
                        <div className="py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                          <dt className="font-medium text-[#41595f]">
                            Lifetime Donation Limit (Section 27(2))
                          </dt>
                          <dd className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                            <span>Verified Non-Repeat Donor</span>
                          </dd>
                        </div>
                        <div className="py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                          <dt className="font-medium text-[#41595f]">
                            Mandatory 12-Month Rule 13 Insurance
                          </dt>
                          <dd className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                            <span>Active &amp; Fully Underwritten</span>
                          </dd>
                        </div>
                        <div className="py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                          <dt className="font-medium text-[#41595f]">
                            Statutory Perpetual Anonymity Undertaking
                          </dt>
                          <dd className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                            <span>Executed under Sections 27 &amp; 28</span>
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-4 p-4 rounded-xl bg-[#faf7f0] border border-[#1d3840]/10 text-xs text-[#41595f] leading-relaxed flex items-start gap-2.5">
                        <ShieldCheck
                          className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p>
                          <strong className="font-semibold text-[#162d34]">Legal Notice:</strong>{" "}
                          Under Sections 27 and 28 of the Assisted Reproductive Technology
                          (Regulation) Act, 2021, all gamete donor identities remain strictly
                          confidential and protected by law.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Modal Footer */}
          <div className="px-5 sm:px-7 py-4 bg-[#faf7f0] border-t border-[#1d3840]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-[#41595f] text-center sm:text-left">
              Ready to coordinate with your fertility clinic for this donor profile?
            </p>
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onToggleCompare(donor.id)}
                className="focus-ring flex-1 sm:flex-initial min-h-[44px] px-4 py-2.5 rounded-xl border border-[#1d3840]/22 bg-white hover:bg-[#edf5f2] text-xs sm:text-sm font-semibold text-[#162d34] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {isCompared ? (
                  <>
                    <Check className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
                    <span>In Comparison</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Compare</span>
                  </>
                )}
              </button>
              <Link
                href={`/donor-request?donor=${donor.donorCode}&type=${donor.gameteType}`}
                className="focus-ring flex-1 sm:flex-initial min-h-[44px] px-5 py-2.5 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>Request This Donor</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}

function InfoTile({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "terracotta" | "teal";
}) {
  return (
    <div className="bg-[#faf7f0] p-3.5 rounded-xl border border-[#1d3840]/10">
      <div className="text-xs text-[#536c72] font-medium">{label}</div>
      <div
        className={`text-sm font-semibold mt-1 ${
          accent === "terracotta"
            ? "text-[#c53b2c]"
            : accent === "teal"
            ? "text-[#1d3840]"
            : "text-[#162d34]"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function PedigreeRow({ title, text }: { title: string; text: string }) {
  return (
    <div className="py-3.5">
      <div className="text-xs font-semibold text-[#162d34]">{title}</div>
      <p className="text-sm text-[#41595f] mt-1 leading-relaxed">{text}</p>
    </div>
  );
}
