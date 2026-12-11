"use client";

import React from "react";
import { ShieldCheck, Dna, Snowflake, FileCheck2 } from "lucide-react";

const PROTOCOLS = [
  {
    icon: ShieldCheck,
    title: "Aadhaar & Marital Verification",
    description:
      "Biometric ID cross-checks against the National ART registry to guarantee single-lifetime donation limits.",
  },
  {
    icon: Dna,
    title: "HPLC Thalassemia & Karyotype",
    description:
      "Hemoglobin variant HPLC testing and 550-band cytogenetic karyotyping to prevent hereditary disorders.",
  },
  {
    icon: Snowflake,
    title: "180-Day Cryo-Quarantine",
    description:
      "Liquid nitrogen quarantine with repeat non-reactive viral serology for HIV, HBV, and HCV prior to clinical release.",
  },
  {
    icon: FileCheck2,
    title: "Mandatory Rule 13 Insurance",
    description:
      "12-month health insurance underwritten for every oocyte donor in full compliance with ART Rules 2022.",
  },
];

export function StatutoryProtocolsSection() {
  return (
    <section className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12 mt-16 pt-12 border-t border-[#1d3840]/12">
      <div className="max-w-2xl">
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162d34] leading-tight tracking-[-0.02em] text-balance">
          How Mediyaz Pre-Screens Every Donor
        </h2>
        <p className="mt-3 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[60ch]">
          In accordance with Section 27 of the Assisted Reproductive Technology (Regulation) Act,
          2021, all donors undergo mandatory clinical evaluation before gametes can be vitrified or
          allocated.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-5 border-t sm:border-t-0 border-[#1d3840]/12">
        {PROTOCOLS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="py-5 sm:p-6 sm:rounded-2xl sm:bg-white sm:border sm:border-[#1d3840]/12"
            >
              <span className="w-9 h-9 rounded-xl bg-[#1d3840] text-[#e3c582] flex items-center justify-center mb-4">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="font-editorial text-base sm:text-lg font-semibold text-[#162d34] leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-xs sm:text-[13px] text-[#41595f] leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
