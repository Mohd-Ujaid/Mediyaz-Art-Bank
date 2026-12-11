import React from "react";
import type { Metadata } from "next";
import {
  ShieldCheck,
  Lock,
  FileText,
  CheckCircle2,
  Mail,
  Building2,
  EyeOff,
  Database,
  UserCheck,
} from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy & Data Protection Charter | Mediyaz ART Bank India",
  description:
    "Official Privacy Policy of Mediyaz ART Bank compliant with the Digital Personal Data Protection Act, 2023 (DPDP Act) and Section 28 of the Assisted Reproductive Technology (Regulation) Act, 2021. Learn how donor anonymity and clinical records are protected.",
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "October 14, 2026";

  const indexLinks = [
    { href: "#fiduciary", label: "1. Data Fiduciary Identity" },
    { href: "#data-collected", label: "2. Categories of Data" },
    {
      href: "#anonymity",
      label: "3. Section 28 Anonymity",
      highlight: "teal" as const,
    },
    { href: "#aadhaar", label: "4. Aadhaar & Biometrics" },
    { href: "#purpose", label: "5. Lawful Purpose" },
    { href: "#retention", label: "6. Cryo-Record Retention" },
    { href: "#rights", label: "7. Data Principal Rights" },
    { href: "#security", label: "8. Security & Encryption" },
    {
      href: "#grievance",
      label: "9. Grievance Officer",
      highlight: "crimson" as const,
    },
  ];

  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-24 lg:pb-0">

      {/* Editorial Hero */}
      <EditorialHero
        title="Privacy Policy & Confidentiality Protocols"
        subtitle="Operating under the Digital Personal Data Protection Act, 2023 (DPDP Act) and Section 28 of the Assisted Reproductive Technology (Regulation) Act, 2021, Mediyaz ART Bank enforces strict anonymity, biometric isolation, and encrypted medical records."
        badgeText="Statutory Data Protection Charter"
        imageSrc="/img/aspiring-parent.webp"
        imageAlt="Mediyaz ART Bank Privacy and Data Protection"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        anchors={[
          { label: "Data Fiduciary", href: "#fiduciary" },
          { label: "Section 28 Anonymity", href: "#anonymity" },
          { label: "Data Principal Rights", href: "#rights" },
          { label: "Grievance Officer", href: "#grievance" },
        ]}
      />

      {/* Statutory Metadata Strip */}
      <div className="w-full bg-[#faf7f0] border-b border-[#1d3840]/10">
        <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#41595f]">
          <span>
            <strong className="text-[#162d34]">Effective Date:</strong> January
            1, 2025
          </span>
          <span aria-hidden="true" className="text-[#536c72]">
            •
          </span>
          <span>
            <strong className="text-[#162d34]">Last Revised:</strong>{" "}
            {lastUpdated}
          </span>
          <span aria-hidden="true" className="text-[#536c72]">
            •
          </span>
          <span>
            <strong className="text-[#162d34]">Jurisdiction:</strong> Republic
            of India
          </span>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Quick Table of Contents Sticky Sidebar */}
          <aside className="lg:col-span-1 hidden lg:block">
            <div className="sticky top-24 bg-[#faf7f0] p-6 rounded-2xl border border-[#1d3840]/10 space-y-4">
              <h2 className="font-editorial text-lg font-semibold text-[#162d34] flex items-center gap-2">
                <FileText
                  className="w-4 h-4 text-[#285b63] shrink-0"
                  aria-hidden="true"
                />
                <span>Charter Index</span>
              </h2>
              <nav aria-label="Privacy Policy Sections" className="space-y-1">
                {indexLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`focus-ring min-h-[44px] flex items-center px-2.5 py-2 rounded-lg text-xs transition-colors hover:bg-white ${
                      item.highlight === "crimson"
                        ? "font-semibold text-[#c53b2c]"
                        : item.highlight === "teal"
                          ? "font-semibold text-[#285b63]"
                          : "text-[#41595f] hover:text-[#162d34]"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Policy Clauses Body */}
          <article className="lg:col-span-3 space-y-8 text-[#41595f] leading-relaxed text-sm sm:text-base">
            {/* Clause 1 */}
            <SubtleReveal>
              <section
                id="fiduciary"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    01.
                  </span>
                  <span>Identity of the Data Fiduciary</span>
                </h2>
                <div className="space-y-3 max-w-[65ch]">
                  <p>
                    <strong className="text-[#162d34]">Mediyaz ART Bank</strong>{" "}
                    (&quot;Mediyaz&quot;, &quot;we&quot;, &quot;our&quot;, or
                    &quot;the Bank&quot;) is a registered Assisted Reproductive
                    Technology Bank in India, established in compliance with
                    Section 15 of the{" "}
                    <strong className="text-[#162d34]">
                      Assisted Reproductive Technology (Regulation) Act, 2021
                      (Act No. 42 of 2021)
                    </strong>{" "}
                    and the{" "}
                    <strong className="text-[#162d34]">
                      Assisted Reproductive Technology (Regulation) Rules, 2022
                    </strong>
                    .
                  </p>
                  <p>
                    For the purposes of the{" "}
                    <strong className="text-[#162d34]">
                      Digital Personal Data Protection Act, 2023 (DPDP Act)
                    </strong>
                    , Mediyaz ART Bank functions as a <em>Data Fiduciary</em>{" "}
                    determining the purpose and means of processing personal
                    data relating to voluntary gamete donors, intending parents,
                    registered ART fertility clinics, and referral personnel
                    across India.
                  </p>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 2 */}
            <SubtleReveal>
              <section
                id="data-collected"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    02.
                  </span>
                  <span>
                    Categories of Personal &amp; Sensitive Health Data Collected
                  </span>
                </h2>
                <p className="max-w-[65ch]">
                  In strict adherence to clinical standards mandated by the{" "}
                  <strong className="text-[#162d34]">
                    National Assisted Reproductive Technology and Surrogacy
                    Board
                  </strong>
                  , we collect only data necessary for legal eligibility,
                  genetic screening, and cryogenic safety:
                </p>

                <div className="mt-5 space-y-4">
                  <div className="p-5 rounded-xl bg-[#faf7f0] border border-[#1d3840]/12">
                    <h3 className="font-editorial font-semibold text-[#162d34] flex items-center gap-2 text-base">
                      <UserCheck
                        className="w-4 h-4 text-[#285b63] shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        A. Voluntary Donors (Oocyte &amp; Semen Candidates)
                      </span>
                    </h3>
                    <ul className="mt-3 list-disc list-inside text-xs sm:text-sm space-y-2 text-[#41595f] max-w-[65ch]">
                      <li>
                        <strong className="text-[#162d34]">
                          Statutory Demographic &amp; Marital Status:
                        </strong>{" "}
                        Full legal name, date of birth, marital status, and
                        proof of living child (&ge; 3 years of age) as required
                        under Section 27 for female oocyte donors.
                      </li>
                      <li>
                        <strong className="text-[#162d34]">
                          Masked Aadhaar Verification:
                        </strong>{" "}
                        12-digit UID verification via UIDAI-compliant offline
                        XML / virtual ID. Raw Aadhaar numbers are never stored
                        in unmasked form.
                      </li>
                      <li>
                        <strong className="text-[#162d34]">
                          Genetic &amp; Serological Health Records:
                        </strong>{" "}
                        Hemoglobin HPLC (Thalassemia carrier screening),
                        550-band G-banding karyotyping, G6PD assays, infectious
                        viral serology (HIV I &amp; II, HBsAg, Anti-HCV,
                        VDRL/Syphilis).
                      </li>
                      <li>
                        <strong className="text-[#162d34]">
                          Phenotypic Profiles:
                        </strong>{" "}
                        Height, weight, eye color, hair texture, skin tone,
                        educational qualifications, native language, and
                        professional background (used solely for non-identifying
                        phenotypic matching).
                      </li>
                      <li>
                        <strong className="text-[#162d34]">
                          Banking Coordinates:
                        </strong>{" "}
                        Bank account number, IFSC code, and PAN for processing
                        statutory out-of-pocket medical expense reimbursements
                        and mandatory 12-month health insurance under Rule 13.
                      </li>
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl bg-[#faf7f0] border border-[#1d3840]/12">
                    <h3 className="font-editorial font-semibold text-[#162d34] flex items-center gap-2 text-base">
                      <Building2
                        className="w-4 h-4 text-[#285b63] shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        B. Registered ART Fertility Clinics &amp; Treating
                        Specialists
                      </span>
                    </h3>
                    <ul className="mt-3 list-disc list-inside text-xs sm:text-sm space-y-2 text-[#41595f] max-w-[65ch]">
                      <li>
                        State Appropriate Authority ART Clinic Registration
                        Certificate and Level 1 / Level 2 classification.
                      </li>
                      <li>
                        Treating reproductive endocrinologist/embryologist name,
                        registration number, medical requisition documents (Form
                        14), and clinic shipping coordinates.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 3 - CRITICAL STATUTORY CLAUSE */}
            <SubtleReveal>
              <section
                id="anonymity"
                className="scroll-mt-24 bg-[#edf5f2] p-6 sm:p-8 rounded-2xl border border-[#285b63]/30"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#285b63]/20 flex items-center justify-center shrink-0">
                    <EyeOff
                      className="w-4 h-4 text-[#285b63]"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    03. Section 28 Anonymity Firewall — Absolute Prohibition of
                    Identity Sharing
                  </h2>
                </div>
                <p className="text-[#162d34] font-medium leading-relaxed max-w-[65ch]">
                  In strict compliance with{" "}
                  <strong>
                    Section 28 of the Assisted Reproductive Technology
                    (Regulation) Act, 2021
                  </strong>{" "}
                  (Statutory Non-Negotiable Mandate):
                </p>
                <div className="mt-4 bg-white p-5 rounded-xl border border-[#285b63]/20 text-xs sm:text-sm space-y-3 text-[#41595f]">
                  <p className="max-w-[65ch]">
                    <strong className="text-[#162d34]">
                      1. Shielded Non-Identifying Matching:
                    </strong>{" "}
                    Intending parents and registered fertility clinics are
                    provided access only to{" "}
                    <em>non-identifying phenotypic summaries</em> (blood group,
                    height, educational background, hobbies, and genetic carrier
                    clearance).
                  </p>
                  <p className="max-w-[65ch]">
                    <strong className="text-[#162d34]">
                      2. Zero Donor Photo Disclosure:
                    </strong>{" "}
                    Photographic records, full legal names, residential
                    addresses, and contact numbers of gamete donors are
                    permanently withheld from intending parents and treating
                    clinics.
                  </p>
                  <p className="max-w-[65ch]">
                    <strong className="text-[#162d34]">
                      3. Reciprocal Protection:
                    </strong>{" "}
                    The identity and clinical files of the recipient
                    couple/intending parents are never made accessible to the
                    donor.
                  </p>
                  <p className="max-w-[65ch]">
                    <strong className="text-[#162d34]">
                      4. Legal Exceptions:
                    </strong>{" "}
                    Under Indian law, identifying records can be disclosed{" "}
                    <em>only and exclusively</em> upon a formal, sealed order
                    issued by a court of competent jurisdiction (High Court or
                    Supreme Court of India) in rare, life-threatening genetic
                    medical investigations.
                  </p>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 4 */}
            <SubtleReveal>
              <section
                id="aadhaar"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    04.
                  </span>
                  <span>
                    Aadhaar Authentication &amp; Biometric Anti-Duplication
                  </span>
                </h2>
                <p className="max-w-[65ch]">
                  Under Section 27 of the ART Act 2021, an oocyte donor may
                  donate oocytes{" "}
                  <strong className="text-[#162d34]">
                    only once in her lifetime
                  </strong>
                  . To enforce this statutory safety protocol without
                  compromising privacy:
                </p>
                <ul className="mt-3 list-disc list-inside space-y-2 text-xs sm:text-sm text-[#41595f] max-w-[65ch]">
                  <li>
                    We conduct identity verification using UIDAI-compliant
                    offline verification.
                  </li>
                  <li>
                    Biometric verification hashes are mapped to a secure
                    national de-duplication registry to guarantee that no
                    candidate undergoes repeated stimulation cycles across
                    multiple banks or hospitals.
                  </li>
                  <li>
                    Raw biometrics and unmasked Aadhaar numbers are never stored
                    in plain text or sold to third-party data brokers.
                  </li>
                </ul>
              </section>
            </SubtleReveal>

            {/* Clause 5 */}
            <SubtleReveal>
              <section
                id="purpose"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    05.
                  </span>
                  <span>Lawful Purpose &amp; Consent Architecture</span>
                </h2>
                <p className="max-w-[65ch]">
                  Data processing is executed strictly under the lawful grounds
                  established in Section 6 and Section 7 of the DPDP Act 2023:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-xl bg-[#faf7f0] border border-[#1d3840]/12">
                    <span className="font-semibold text-[#162d34] block mb-1">
                      Form 13 Informed Consent
                    </span>
                    Every donor executes statutory Form 13 with full medical
                    counseling before clinical inclusion.
                  </div>
                  <div className="p-4 rounded-xl bg-[#faf7f0] border border-[#1d3840]/12">
                    <span className="font-semibold text-[#162d34] block mb-1">
                      Legal Obligation Fulfillment
                    </span>
                    Processing is mandatory to comply with quarterly filings to
                    the National ART Registry under the Ministry of Health and
                    Family Welfare (MOHFW).
                  </div>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 6 */}
            <SubtleReveal>
              <section
                id="retention"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    06.
                  </span>
                  <span>Cryo-Chain Records &amp; Data Retention Period</span>
                </h2>
                <div className="space-y-3 max-w-[65ch]">
                  <p>
                    In accordance with{" "}
                    <strong className="text-[#162d34]">
                      Rule 9 of the Assisted Reproductive Technology
                      (Regulation) Rules, 2022
                    </strong>
                    , all records relating to donor screening, cryopreservation
                    temperatures, liquid nitrogen logbooks, and gamete
                    disposition must be preserved for a statutory duration of
                    not less than{" "}
                    <strong className="text-[#162d34]">ten (10) years</strong>,
                    or as specified by the National Board.
                  </p>
                  <p className="text-xs sm:text-sm text-[#536c72]">
                    Following the expiration of statutory retention mandates and
                    resolution of all regulatory requirements, archival records
                    are purged or permanently anonymized using cryptographically
                    irreversible methods.
                  </p>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 7 */}
            <SubtleReveal>
              <section
                id="rights"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    07.
                  </span>
                  <span>Data Principal Rights Under the DPDP Act, 2023</span>
                </h2>
                <p className="max-w-[65ch]">
                  As a Data Principal residing in India, you are entitled to
                  statutory rights under Section 11, 12, and 13 of the DPDP Act
                  2023:
                </p>
                <div className="mt-4 space-y-2.5 text-xs sm:text-sm max-w-[65ch]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#162d34]">
                        Right to Access Summary:
                      </strong>{" "}
                      Request an overview of personal data undergoing processing
                      and identity of Data Fiduciaries.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#162d34]">
                        Right to Correction:
                      </strong>{" "}
                      Rectify inaccurate, incomplete, or out-of-date demographic
                      details.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#162d34]">
                        Right of Grievance Redressal:
                      </strong>{" "}
                      Register grievances directly with our designated Grievance
                      Officer, with escalation rights to the Data Protection
                      Board of India.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#162d34]">
                        Statutory Exception:
                      </strong>{" "}
                      The right to erasure does not supersede mandatory
                      statutory medical retention obligations mandated under the
                      ART Act 2021.
                    </span>
                  </div>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 8 */}
            <SubtleReveal>
              <section
                id="security"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-5 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    08.
                  </span>
                  <span>Technical Security Safeguards &amp; ISO Standards</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
                  <div className="p-5 rounded-xl bg-[#faf7f0] border border-[#1d3840]/12 text-center">
                    <Lock
                      className="w-5 h-5 text-[#285b63] mx-auto mb-2.5"
                      aria-hidden="true"
                    />
                    <span className="font-semibold block text-[#162d34]">
                      AES-256 Bit
                    </span>
                    <span className="text-xs text-[#536c72] mt-1 block">
                      Database encryption at rest for all clinical dossiers
                    </span>
                  </div>
                  <div className="p-5 rounded-xl bg-[#faf7f0] border border-[#1d3840]/12 text-center">
                    <Database
                      className="w-5 h-5 text-[#285b63] mx-auto mb-2.5"
                      aria-hidden="true"
                    />
                    <span className="font-semibold block text-[#162d34]">
                      TLS 1.3 In-Transit
                    </span>
                    <span className="text-xs text-[#536c72] mt-1 block">
                      Encrypted pipeline between browser, API, and cloud DB
                    </span>
                  </div>
                  <div className="p-5 rounded-xl bg-[#faf7f0] border border-[#1d3840]/12 text-center">
                    <ShieldCheck
                      className="w-5 h-5 text-[#285b63] mx-auto mb-2.5"
                      aria-hidden="true"
                    />
                    <span className="font-semibold block text-[#162d34]">
                      Role-Based Access
                    </span>
                    <span className="text-xs text-[#536c72] mt-1 block">
                      Multi-factor administrative auth with immutable audit logs
                    </span>
                  </div>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 9 - STATUTORY GRIEVANCE OFFICER */}
            <SubtleReveal>
              <section
                id="grievance"
                className="scroll-mt-24 bg-[#faf7f0] p-6 sm:p-8 rounded-2xl border border-[#c53b2c]/30"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#fdf4f3] border border-[#c53b2c]/20 flex items-center justify-center shrink-0">
                    <Mail
                      className="w-4 h-4 text-[#c53b2c]"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    09. Grievance Redressal Officer (Indian DPDP Act &amp; IT
                    Rules)
                  </h2>
                </div>
                <p className="text-[#41595f] text-xs sm:text-sm max-w-[65ch]">
                  In compliance with the Digital Personal Data Protection Act,
                  2023 and the Information Technology (Intermediary Guidelines
                  and Digital Media Ethics Code) Rules, 2021, the designated
                  Grievance Officer for Mediyaz ART Bank is:
                </p>

                <div className="mt-4 bg-white p-5 rounded-xl border border-[#1d3840]/12 text-xs sm:text-sm space-y-2.5 text-[#162d34]">
                  <p>
                    <strong>Designation:</strong> Chief Compliance &amp;
                    Grievance Redressal Officer
                  </p>
                  <p>
                    <strong>Entity:</strong> Mediyaz ART Bank (A Unit of Mediyaz
                    Healthcare Pvt. Ltd.)
                  </p>
                  <p>
                    <strong>Office Address:</strong> ART Bank Regulatory Wing,
                    New Delhi, India
                  </p>
                  <p>
                    <strong>Grievance Email:</strong>{" "}
                    <a
                      href="mailto:grievance@mediyaz.com"
                      className="focus-ring text-[#c53b2c] hover:text-[#a82f22] font-semibold underline rounded-sm"
                    >
                      grievance@mediyaz.com
                    </a>
                  </p>
                  <p>
                    <strong>Helpline:</strong>{" "}
                    <a
                      href="tel:+919667780807"
                      className="focus-ring text-[#c53b2c] hover:text-[#a82f22] font-semibold rounded-sm tabular-nums"
                    >
                      +91 96677 80807
                    </a>
                  </p>
                  <p className="text-xs text-[#536c72] pt-3 border-t border-[#1d3840]/10 max-w-[65ch]">
                    Statutory Redressal Commitment: All privacy grievances and
                    subject access requests are formally acknowledged within 48
                    hours and resolved within thirty (30) calendar days as
                    prescribed under Indian law.
                  </p>
                </div>
              </section>
            </SubtleReveal>
          </article>
        </div>
      </div>

      <MobileStickyCta
        primaryLabel="Contact Compliance"
        primaryHref="/contacts"
        secondaryLabel="Match Desk"
        secondaryHref="tel:+919667780807"
      />
    </div>
  );
}
