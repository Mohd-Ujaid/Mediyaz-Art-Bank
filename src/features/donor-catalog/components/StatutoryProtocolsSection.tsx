"use client";

import React from "react";

const PROTOCOLS = [
  {
    step: "01",
    title: "Aadhaar & Marital Verification",
    description:
      "Biometric ID cross-checks against the National ART registry to guarantee single-lifetime donation limits.",
  },
  {
    step: "02",
    title: "HPLC Thalassemia & Karyotype",
    description:
      "Hemoglobin variant HPLC testing and 550-band cytogenetic karyotyping to prevent hereditary disorders.",
  },
  {
    step: "03",
    title: "180-Day Cryo-Quarantine",
    description:
      "Liquid nitrogen quarantine with repeat non-reactive viral serology for HIV, HBV, and HCV prior to clinical release.",
  },
  {
    step: "04",
    title: "Mandatory Rule 13 Insurance",
    description:
      "12-month health insurance underwritten for every oocyte donor in full compliance with ART Rules 2022.",
  },
];

export function StatutoryProtocolsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-12 border-t border-gray-200">
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-xs">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#ff7468]">
            Statutory Clinical Protocols
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#285b63] mt-1 mb-4">
            How Mediyaz Pre-Screens Every Donor
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            In accordance with Section 27 of the Assisted Reproductive Technology (Regulation) Act, 2021, all donors undergo mandatory 5-stage clinical evaluation before gametes can be vitrified or allocated.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {PROTOCOLS.map((item) => (
            <div key={item.step} className="p-5 rounded-2xl bg-[#edf3f1]">
              <div className="w-8 h-8 rounded-lg bg-[#285b63] text-white flex items-center justify-center font-bold text-xs mb-3">
                {item.step}
              </div>
              <h4 className="font-serif font-bold text-sm text-[#285b63] mb-1">{item.title}</h4>
              <p className="text-xs text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
