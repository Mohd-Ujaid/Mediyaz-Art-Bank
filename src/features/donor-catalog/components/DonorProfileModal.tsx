"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { DonorProfile } from "@/lib/donor-catalog";
import type { ProfileTab } from "../types";

interface DonorProfileModalProps {
  donor: DonorProfile | null;
  activeTab: ProfileTab;
  isCompared: boolean;
  onChangeTab: (tab: ProfileTab) => void;
  onToggleCompare: (id: string) => void;
  onClose: () => void;
}

const PROFILE_TABS: { id: ProfileTab; label: string }[] = [
  { id: "phenotype", label: "1. Basic Information" },
  { id: "genetics", label: "2. Viral Markers" },
  { id: "pedigree", label: "3. Family Medical History" },
  { id: "compliance", label: "4. ART Act Compliance" },
];

export function DonorProfileModal({
  donor,
  activeTab,
  isCompared,
  onChangeTab,
  onToggleCompare,
  onClose,
}: DonorProfileModalProps) {
  if (!donor) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[99vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
        <div className="bg-gradient-to-r from-[#173037] via-[#214b53] to-[#285b63] text-white p-4 sm:p-6 lg:p-8">
          <div className="w-full relative">
            <div className="flex items-start gap-3 sm:gap-4 w-full pr-8 sm:pr-12 relative">
              <div
                className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-2xl flex items-center justify-center text-white font-serif font-bold text-2xl shadow-inner shrink-0"
                style={{
                  background:
                    donor.gameteType === "egg"
                      ? "linear-gradient(135deg, #ff7468 0%, #d85246 100%)"
                      : "linear-gradient(135deg, #285b63 0%, #173037 100%)",
                }}
              >
                <Image
                  src={donor.gameteType === "egg" ? "/img/woman.png" : "/img/man.png"}
                  alt={donor.gameteType === "egg" ? "Oocyte Donor" : "Semen Donor"}
                  width={200}
                  height={200}
                  className="object-cover w-full h-full rounded-2xl"
                />
              </div>

              <div>
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-mono text-xs sm:text-sm font-bold bg-white/15 px-2.5 py-0.5 rounded-md text-white border border-white/20">
                      {donor.donorCode}
                    </span>
                    <span
                      className={`text-sm sm:text-lg lg:text-xl font-bold px-2 sm:px-2.5 py-1 sm:py-0.5 rounded-full uppercase tracking-wider ${
                        donor.gameteType === "egg"
                          ? "bg-rose-500/20 text-rose-200 border border-rose-400/30"
                          : "bg-teal-500/20 text-[#95e0b9] border border-teal-400/30"
                      }`}
                    >
                      {donor.gameteType === "egg" ? "Oocyte (Egg) Donor" : "Semen (Sperm) Donor"}
                    </span>
                  </div>

                  <div className="text-xs sm:text-sm lg:text-lg text-gray-200 mt-2 leading-relaxed">
                    {donor.ethnicity} • {donor.degree} • {donor.heightFormatted} • Blood:{" "}
                    <strong className="text-[#ff7468]">{donor.bloodType}</strong>
                  </div>
                </div>

                <div className="max-sm:hidden mt-5 sm:mt-6 w-full relative">
                  <div className="z-100 flex w-full items-center gap-2 border-b border-white/15 pb-1">
                    {PROFILE_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => onChangeTab(tab.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 ${
                          activeTab === tab.id
                            ? "bg-white text-[#285b63] shadow-xs"
                            : "text-gray-200 hover:bg-white/10"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              aria-label="Close donor profile modal"
              onClick={onClose}
              className="absolute top-0 right-0 text-gray-300 hover:text-white text-xl sm:text-2xl p-1 shrink-0"
            >
              ✕
            </button>

            <div className="mt-5 sm:hidden sm:mt-6 flex items-center flex-wrap gap-2 pb-1 overflow-hidden scrollbar-hide">
              {PROFILE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onChangeTab(tab.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? "bg-white text-[#285b63] shadow-xs"
                      : "text-gray-200 hover:bg-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6 text-xs sm:text-sm">
          {activeTab === "phenotype" && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-[#285b63] mb-3">Physical Details</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <InfoTile label="Blood Group" value={`${donor.bloodType} (${donor.rhFactor})`} highlight />
                  <InfoTile label="Skin Complexion" value={donor.skinTone} />
                  <InfoTile label="Height" value={donor.heightFormatted} teal />
                  <InfoTile label="Weight" value={`${donor.weightKg} kg`} />
                  <InfoTile label="Eye Color" value={donor.eyeColor} />
                  <InfoTile label="Hair Color" value={donor.hairColor} />
                </div>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-[#285b63] mb-3">
                  Education &amp; Occupation Details
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <InfoTile label="Education" value={donor.degree} highlight />
                  <InfoTile label="Occupation" value={donor.profession} />
                </div>
              </div>

              <div className="bg-[#edf3f1] p-5 rounded-2xl border border-[#285b63]/20">
                <h5 className="font-serif text-sm font-bold text-[#285b63] mb-2">
                  Reproductive History &amp; Proven Fertility
                </h5>
                <p className="text-black text-lg leading-relaxed">{donor.provenFertility}</p>
                <div className="mt-2 text-base font-semibold text-[#ff7468]">
                  Alive Children: {donor.livingChildren} (Verified as per Section 27(2) of Indian ART Act)
                </div>
              </div>
            </div>
          )}

          {activeTab === "genetics" && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-[#285b63] mb-3">
                  The Medical examination of donor
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <InfoTile label="HIV Type 1 & 2" value={donor.geneticScreenings.infectiousSerology.hiv} />
                  <InfoTile label="Hepatitis B Virus (HBV)" value={donor.geneticScreenings.infectiousSerology.hbsAg} />
                  <InfoTile label="Hepatitis C Virus (HCV)" value={donor.geneticScreenings.infectiousSerology.hcv} teal />
                  <InfoTile label="VDRL" value={donor.geneticScreenings.infectiousSerology.vdrl} />
                </div>
              </div>
            </div>
          )}

          {activeTab === "pedigree" && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-[#285b63] mb-2">
                  3-Generation Family Health Pedigree
                </h4>
                <p className="text-xs text-gray-500 mb-4">
                  Investigated clinically to eliminate familial predispositions to hereditary metabolic, cardiac, oncological, or neurodegenerative conditions.
                </p>
                <div className="space-y-3">
                  <PedigreeTile title="Maternal Grandparents" text={donor.familyPedigree.maternalGrandparents} />
                  <PedigreeTile title="Paternal Grandparents" text={donor.familyPedigree.paternalGrandparents} />
                  <PedigreeTile title="Parents (Mother & Father)" text={donor.familyPedigree.parents} />
                  <PedigreeTile title="Siblings" text={donor.familyPedigree.siblings} />
                </div>
              </div>
            </div>
          )}

          {activeTab === "compliance" && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-[#285b63] mb-2">
                  Statutory ART Act 2021 Certification
                </h4>
                <p className="text-xs text-gray-500 mb-4">
                  Official regulatory verification parameters logged with the National ART Registry of India.
                </p>

                <div className="border border-emerald-200 bg-emerald-50/50 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-gray-700">National ART Registry Compliance :</span>
                    <span className="font-mono font-bold text-[#285b63]">{donor.statutoryCompliance.registryToken}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-gray-700">Lifetime Donation Limit Under Section 27(2):</span>
                    <span className="font-bold text-emerald-700">✓ Verified Non-Repeat Donor</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-gray-700">Mandatory 12-Month Rule 13 Insurance:</span>
                    <span className="font-bold text-emerald-700">✓ Active &amp; Fully Underwritten</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-gray-700">Statutory Perpetual Anonymity Undertaking:</span>
                    <span className="font-bold text-emerald-700">✓ Executed under Sections 27 &amp; 28</span>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-2xl bg-[#edf3f1] text-[11px] text-[#285b63] leading-relaxed">
                  <strong>Legal Notice:</strong> Under Sections 27 and 28 of the Assisted Reproductive Technology (Regulation) Act, 2021, all gamete donor identities remain strictly confidential and protected by law. The child born through ART shall not have access to donor identifying information.
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 sm:p-6 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-gray-500 text-center sm:text-left">
            Ready to coordinate with your fertility clinic for this donor profile?
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onToggleCompare(donor.id)}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-100 transition"
            >
              {isCompared ? "Remove from Comparison" : "+ Add to Comparison"}
            </button>
            <Link
              href={`/donor-request?donor=${donor.donorCode}&type=${donor.gameteType}`}
              className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-[#ff7468] text-white text-xs font-bold hover:bg-[#ff5d50] transition shadow-xs text-center"
            >
              Requisition This Donor
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoTile({
  label,
  value,
  highlight,
  teal,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  teal?: boolean;
}) {
  return (
    <div className="bg-[#fbfdfc] p-3 rounded-2xl border border-gray-200">
      <div className="text-[12px] text-gray-500 uppercase font-semibold">{label}</div>
      <div
        className={`text-sm font-bold mt-1 ${
          highlight ? "text-[#ff7468]" : teal ? "text-[#285b63]" : "text-gray-800"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function PedigreeTile({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-[#fbfdfc] p-4 rounded-2xl border border-gray-200">
      <div className="text-xs font-bold text-[#285b63] uppercase tracking-wide">{title}</div>
      <p className="text-gray-700 text-xs mt-1">{text}</p>
    </div>
  );
}
