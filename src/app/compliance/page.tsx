import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  FileCheck,
  Dna,
  Microscope,
  CheckCircle2,
  HeartHandshake,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

export const metadata: Metadata = {
  title:
    "ART Act 2021 Statutory Compliance & Quality Manual | Mediyaz ART Bank India",
  description:
    "Comprehensive guide to Mediyaz ART Bank's adherence to the Assisted Reproductive Technology (Regulation) Act, 2021 and Rules 2022. Overview of Form 13/14 filings, Rule 13 insurance, 180-day cryo-quarantine, and genetic screening standards.",
};

export default function CompliancePage() {
  const complianceChecklist = [
    {
      mandate: "Bank Registration under Section 15",
      requirement:
        "Mandatory state and national licensing via the National ART and Surrogacy Registry.",
      status: "100% Certified",
      law: "Section 15, ART Act 2021",
    },
    {
      mandate: "Single-Lifetime Donation Monitoring",
      requirement:
        "Aadhaar-linked biometric hash check to prevent repeated oocyte stimulation.",
      status: "Active Firewall",
      law: "Section 27(2), ART Act 2021",
    },
    {
      mandate: "Statutory Rule 13 Medical Insurance",
      requirement:
        "12-month general health insurance policy for oocyte donors against retrieval risks and OHSS.",
      status: "IRDAI-Backed Policy",
      law: "Rule 13, ART Rules 2022",
    },
    {
      mandate: "Mandatory 180-Day Cryo-Quarantine",
      requirement:
        "Semen specimens locked in liquid nitrogen for 6 months prior to repeat serological release.",
      status: "Cold-Chain Enforced",
      law: "Rule 9, ART Rules 2022",
    },
    {
      mandate: "Statutory Anonymity & Privacy",
      requirement:
        "Zero donor photo disclosure to parents; non-identifying phenotypic profiles only.",
      status: "Air-Gapped Anonymity",
      law: "Section 28, ART Act 2021",
    },
    {
      mandate: "Form 13 Informed Consent & Undertaking",
      requirement:
        "Signed donor declaration, husband consent, and clinical counseling dossier.",
      status: "Dual-Witnessed Filings",
      law: "Rule 13, Form 13 Schedule",
    },
    {
      mandate: "Form 14 Clinic Requisition & Custody Handover",
      requirement:
        "Treating ART clinic requisition with temperature-monitored dry shipper chain of custody.",
      status: "Mandatory Workflow",
      law: "Section 21, Form 14 Schedule",
    },
  ];

  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-24 lg:pb-0">

      {/* Editorial Hero */}
      <EditorialHero
        title="ART Act 2021 Regulatory Compliance"
        subtitle="Mediyaz ART Bank is an accredited gamete banking institution operating in complete alignment with the Assisted Reproductive Technology (Regulation) Act, 2021 and the ART Rules, 2022. Every specimen and clinical dossier is auditable for statutory regulatory inspections."
        badgeText="Statutory Regulatory Manual"
        imageSrc="/img/aspiring-parent.webp"
        imageAlt="Mediyaz ART Bank Regulatory Compliance"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "ART Act Compliance" },
        ]}
        anchors={[
          { label: "Core Pillars", href: "#pillars" },
          { label: "Screening Protocols", href: "#screening" },
          { label: "Compliance Checklist", href: "#checklist" },
          { label: "Audit Queries", href: "#audit-contact" },
        ]}
      />

      {/* Main Body */}
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-12 sm:space-y-16">
        {/* Core Pillars Grid */}
        <section
          id="pillars"
          className="scroll-mt-24 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <SubtleReveal>
            <div className="h-full bg-[#faf7f0]/65 p-6 sm:p-7 rounded-2xl border border-[#1d3840]/12">
              <div className="w-11 h-11 rounded-xl bg-[#edf5f2] border border-[#285b63]/15 text-[#285b63] flex items-center justify-center mb-4">
                <FileCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-editorial font-semibold text-xl text-[#162d34] mb-2">
                Form 13 &amp; 14 Dossiers
              </h3>
              <p className="text-sm text-[#41595f] leading-relaxed max-w-[65ch]">
                Every candidate and hospital shipment is bound by official
                statutory forms mandated under Indian law, guaranteeing legal
                traceability and custody verification.
              </p>
            </div>
          </SubtleReveal>

          <SubtleReveal delay={0.05}>
            <div className="h-full bg-[#faf7f0]/65 p-6 sm:p-7 rounded-2xl border border-[#1d3840]/12">
              <div className="w-11 h-11 rounded-xl bg-[#fdf4f3] border border-[#c53b2c]/20 text-[#c53b2c] flex items-center justify-center mb-4">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-editorial font-semibold text-xl text-[#162d34] mb-2">
                Rule 13 Health Insurance
              </h3>
              <p className="text-sm text-[#41595f] leading-relaxed max-w-[65ch]">
                Mandatory 12-month health insurance underwritten by an
                IRDAI-registered insurer protecting every voluntary oocyte donor
                against all retrieval-related medical events.
              </p>
            </div>
          </SubtleReveal>

          <SubtleReveal delay={0.1}>
            <div className="h-full bg-[#faf7f0]/65 p-6 sm:p-7 rounded-2xl border border-[#1d3840]/12">
              <div className="w-11 h-11 rounded-xl bg-[#edf5f2] border border-[#285b63]/15 text-[#285b63] flex items-center justify-center mb-4">
                <Microscope className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-editorial font-semibold text-xl text-[#162d34] mb-2">
                180-Day Cryo-Quarantine
              </h3>
              <p className="text-sm text-[#41595f] leading-relaxed max-w-[65ch]">
                Strict 6-month cryogenic vapor-phase quarantine with repeat
                viral serology (HIV, HBV, HCV, VDRL) to eliminate diagnostic
                window-period infectious risks.
              </p>
            </div>
          </SubtleReveal>
        </section>

        {/* Clinical Genetic Screening Protocol */}
        <SubtleReveal>
          <section
            id="screening"
            className="scroll-mt-24 bg-white p-6 sm:p-10 rounded-2xl border border-[#1d3840]/12"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#edf5f2] text-[#285b63] flex items-center justify-center shrink-0">
                <Dna className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162d34]">
                Statutory Screening &amp; Infectious Serology Protocols
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#41595f] leading-relaxed max-w-[65ch] mb-6">
              In compliance with Section 21 of the ART Act 2021, all donors
              accepted into Mediyaz ART Bank undergo comprehensive medical
              pre-screening (Tier-1 Clinical Genetics):
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
              <div className="p-5 sm:p-6 rounded-xl bg-[#edf5f2]/65 border border-[#285b63]/15">
                <h3 className="font-editorial text-lg font-semibold text-[#162d34] mb-3">
                  Genetic &amp; Hematological Assays
                </h3>
                <ul className="list-disc list-inside space-y-2 text-[#41595f] leading-relaxed">
                  <li>
                    <strong className="text-[#162d34]">Hemoglobin HPLC:</strong>{" "}
                    High-performance liquid chromatography for Beta-Thalassemia
                    and hemoglobinopathies.
                  </li>
                  <li>
                    <strong className="text-[#162d34]">
                      550-Band Karyotyping:
                    </strong>{" "}
                    Cytogenetic G-banding analysis for structural and numerical
                    chromosomal abnormalities.
                  </li>
                  <li>
                    <strong className="text-[#162d34]">G6PD Assay:</strong>{" "}
                    Quantitative glucose-6-phosphate dehydrogenase deficiency
                    screen.
                  </li>
                </ul>
              </div>

              <div className="p-5 sm:p-6 rounded-xl bg-[#faf7f0] border border-[#1d3840]/12">
                <h3 className="font-editorial text-lg font-semibold text-[#162d34] mb-3">
                  Infectious Disease Serology (Repeat at Day 180)
                </h3>
                <ul className="list-disc list-inside space-y-2 text-[#41595f] leading-relaxed">
                  <li>HIV I &amp; II (Chemiluminescence / 4th Gen ELISA)</li>
                  <li>HBsAg (Hepatitis B Surface Antigen)</li>
                  <li>Anti-HCV (Hepatitis C Total Antibodies)</li>
                  <li>VDRL / RPR (Syphilis Serology)</li>
                  <li>CMV &amp; Rubella IgG/IgM assays</li>
                </ul>
              </div>
            </div>
          </section>
        </SubtleReveal>

        {/* Regulatory Audit Checklist Table */}
        <SubtleReveal>
          <section
            id="checklist"
            className="scroll-mt-24 bg-white p-6 sm:p-10 rounded-2xl border border-[#1d3840]/12"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162d34]">
                  Statutory Compliance Checklist
                </h2>
                <p className="mt-1 text-sm text-[#536c72]">
                  Audit Verification Matrix under ART Act 2021 &amp; Rules 2022
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#edf5f2] border border-[#285b63]/20 text-[#1d3840] text-xs font-semibold">
                <ShieldCheck
                  className="w-4 h-4 text-[#285b63]"
                  aria-hidden="true"
                />
                MOHFW Audit Ready
              </span>
            </div>

            <div className="overflow-x-auto text-sm">
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">
                  Mediyaz ART Bank Statutory Compliance Matrix under the ART (Regulation) Act, 2021
                </caption>
                <thead>
                  <tr className="border-b border-[#1d3840]/15 bg-[#faf7f0] text-[#162d34]">
                    <th scope="col" className="py-3.5 px-4 font-semibold">
                      Statutory Mandate
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-semibold">
                      Clinical Requirement
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-semibold">
                      Governing Statute
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-semibold text-right">
                      Verification
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1d3840]/10 text-[#41595f]">
                  {complianceChecklist.map((row) => (
                    <tr
                      key={row.mandate}
                      className="hover:bg-[#faf7f0]/60 transition-colors"
                    >
                      <td className="py-4 px-4 font-semibold text-[#162d34]">
                        {row.mandate}
                      </td>
                      <td className="py-4 px-4 text-xs sm:text-sm leading-relaxed max-w-[42ch]">
                        {row.requirement}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-[#536c72] whitespace-nowrap">
                        {row.law}
                      </td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#edf5f2] text-[#1d3840] border border-[#285b63]/20 text-xs font-semibold">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#285b63] shrink-0"
                            aria-hidden="true"
                          />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </SubtleReveal>

        {/* Institutional Contact & Audit Assistance */}
        <SubtleReveal>
          <section
            id="audit-contact"
            className="scroll-mt-24 bg-[#162d34] text-white p-7 sm:p-10 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-white mb-2">
                Hospital Inspection &amp; Audit Queries
              </h3>
              <p className="text-sm text-white/80 max-w-[60ch] leading-relaxed">
                Are you an accredited ART clinic needing regulatory verification
                dossiers, Form 14 requisition forms, or cryogenic cold-chain
                validation logs?
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contacts"
                className="focus-ring min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] text-white text-sm font-semibold transition-colors"
              >
                <span>Contact Regulatory Wing</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/terms"
                className="focus-ring min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-white/10 text-white border border-white/20 text-sm font-semibold hover:bg-white/20 transition-colors"
              >
                Terms of Use
              </Link>
            </div>
          </section>
        </SubtleReveal>
      </div>

      <MobileStickyCta
        primaryLabel="Contact Regulatory Wing"
        primaryHref="/contacts"
        secondaryLabel="Match Desk"
        secondaryHref="tel:+919667780807"
      />
    </div>
  );
}
