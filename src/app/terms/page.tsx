import React from "react";
import type { Metadata } from "next";
import {
  AlertTriangle,
  Ban,
  FileText,
  HeartHandshake,
} from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

export const metadata: Metadata = {
  title: "Terms of Use & Statutory Service Conditions | Mediyaz ART Bank India",
  description:
    "Official Terms of Use for Mediyaz ART Bank. Compliant with the Assisted Reproductive Technology (Regulation) Act, 2021, ART Rules 2022, PC-PNDT Act 1994, and Indian Contract Act 1872.",
};

export default function TermsOfUsePage() {
  const lastUpdated = "October 14, 2026";

  const indexLinks = [
    { href: "#acceptance", label: "1. Binding Agreement" },
    {
      href: "#prohibitions",
      label: "2. Statutory Prohibitions",
      highlight: "crimson" as const,
    },
    { href: "#altruism", label: "3. Altruistic Standards" },
    { href: "#eligibility", label: "4. Donor Eligibility Criteria" },
    { href: "#clinic-requisition", label: "5. ART Clinic Requisition" },
    { href: "#quarantine", label: "6. 180-Day Quarantine" },
    { href: "#liability", label: "7. Clinical Disclaimers" },
    {
      href: "#jurisdiction",
      label: "8. Jurisdiction & Law",
      highlight: "teal" as const,
    },
  ];

  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-24 lg:pb-0">

      {/* Editorial Hero */}
      <EditorialHero
        title="Terms of Use & Service Agreement"
        subtitle="These terms govern all registrations, gamete cryopreservation, clinical screenings, and hospital allocations at Mediyaz ART Bank in strict accordance with the Assisted Reproductive Technology (Regulation) Act, 2021, the ART Rules, 2022, and the PC-PNDT Act, 1994."
        badgeText="Statutory Clinical & Legal Framework"
        imageSrc="/img/aspiring-parent.webp"
        imageAlt="Mediyaz ART Bank Terms of Use"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]}
        anchors={[
          { label: "Binding Agreement", href: "#acceptance" },
          { label: "Statutory Prohibitions", href: "#prohibitions" },
          { label: "Donor Eligibility", href: "#eligibility" },
          { label: "Jurisdiction", href: "#jurisdiction" },
        ]}
      />

      {/* Statutory Metadata Strip */}
      <div className="w-full bg-[#faf7f0] border-b border-[#1d3840]/10">
        <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#41595f]">
          <span>
            <strong className="text-[#162d34]">Applicable Laws:</strong> Acts of
            Parliament of India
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
            <strong className="text-[#162d34]">Forum:</strong> New Delhi
            Jurisdiction
          </span>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Quick Sticky Index */}
          <aside className="lg:col-span-1 hidden lg:block">
            <div className="sticky top-24 bg-[#faf7f0] p-6 rounded-2xl border border-[#1d3840]/10 space-y-4">
              <h2 className="font-editorial text-lg font-semibold text-[#162d34] flex items-center gap-2">
                <FileText
                  className="w-4 h-4 text-[#285b63] shrink-0"
                  aria-hidden="true"
                />
                <span>Terms Index</span>
              </h2>
              <nav aria-label="Terms of Use Sections" className="space-y-1">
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

          {/* Terms Content Body */}
          <article className="lg:col-span-3 space-y-8 text-[#41595f] leading-relaxed text-sm sm:text-base">
            {/* Clause 1 */}
            <SubtleReveal>
              <section
                id="acceptance"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    01.
                  </span>
                  <span>Acceptance of Terms &amp; Regulatory Licensure</span>
                </h2>
                <div className="space-y-3 max-w-[65ch]">
                  <p>
                    By accessing this portal, submitting an intake dossier,
                    registering as a donor candidate, or placing an official
                    clinical requisition as a licensed fertility clinic, you
                    agree to be bound by these Terms of Use and all statutory
                    covenants set forth by the{" "}
                    <strong className="text-[#162d34]">
                      Ministry of Health and Family Welfare (MOHFW)
                    </strong>
                    , Government of India.
                  </p>
                  <p>
                    Mediyaz ART Bank operates exclusively as an accredited
                    Assisted Reproductive Technology Bank holding valid
                    registration under Section 15 of the{" "}
                    <strong className="text-[#162d34]">
                      Assisted Reproductive Technology (Regulation) Act, 2021
                    </strong>
                    . We are not an IVF treatment clinic; we function as a
                    specialized repository and screening institution supplying
                    quarantined biological gametes to registered Level 1 and
                    Level 2 ART Clinics.
                  </p>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 2 - CRITICAL STATUTORY PROHIBITIONS */}
            <SubtleReveal>
              <section
                id="prohibitions"
                className="scroll-mt-24 bg-[#fdf4f3] p-6 sm:p-8 rounded-2xl border border-[#c53b2c]/30"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#c53b2c]/25 flex items-center justify-center shrink-0">
                    <Ban
                      className="w-4 h-4 text-[#c53b2c]"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    02. Zero Tolerance: Commercial Sale, Sex Selection &amp;
                    Surrogacy
                  </h2>
                </div>

                <div className="space-y-3.5 text-xs sm:text-sm text-[#41595f]">
                  <div className="bg-white p-5 rounded-xl border border-[#c53b2c]/20">
                    <h3 className="font-editorial font-semibold text-[#9f2619] text-base mb-1.5 flex items-center gap-2">
                      <AlertTriangle
                        className="w-4 h-4 text-[#c53b2c] shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        A. Absolute Ban on Commercial Sale of Gametes (Section
                        27)
                      </span>
                    </h3>
                    <p className="max-w-[65ch]">
                      Under Section 27(1) of the ART Act 2021, human oocytes and
                      semen cannot be bought, sold, traded, or commercialized.
                      Any monetary exchange other than approved statutory
                      medical expense reimbursements and insurance under Rule 13
                      constitutes a cognizable criminal offense punishable with
                      rigorous imprisonment up to 12 years and fines up to
                      ₹25,00,000.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-[#c53b2c]/20">
                    <h3 className="font-editorial font-semibold text-[#9f2619] text-base mb-1.5 flex items-center gap-2">
                      <AlertTriangle
                        className="w-4 h-4 text-[#c53b2c] shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        B. Strict Prohibition of Sex Determination (PC-PNDT Act,
                        1994)
                      </span>
                    </h3>
                    <p className="max-w-[65ch]">
                      In accordance with the{" "}
                      <strong className="text-[#162d34]">
                        Pre-Conception and Pre-Natal Diagnostic Techniques
                        (Prohibition of Sex Selection) Act, 1994
                      </strong>
                      , Mediyaz ART Bank does not perform, facilitate,
                      entertain, or disclose any sex selection tests, sperm
                      sorting for gender preference, or pre-implantation sex
                      determination. Any inquiry soliciting sex selection will
                      be immediately reported to the State Appropriate
                      Authority.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-[#c53b2c]/20">
                    <h3 className="font-editorial font-semibold text-[#9f2619] text-base mb-1.5 flex items-center gap-2">
                      <AlertTriangle
                        className="w-4 h-4 text-[#c53b2c] shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        C. Total Prohibition of Commercial Surrogacy (Surrogacy
                        Act, 2021)
                      </span>
                    </h3>
                    <p className="max-w-[65ch]">
                      Under the{" "}
                      <strong className="text-[#162d34]">
                        Surrogacy (Regulation) Act, 2021
                      </strong>
                      , commercial surrogacy is completely illegal in India.
                      Mediyaz ART Bank operates strictly as a gamete bank; we do
                      not provide, facilitate, arrange, or recruit surrogate
                      mothers under any circumstances.
                    </p>
                  </div>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 3 */}
            <SubtleReveal>
              <section
                id="altruism"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    03.
                  </span>
                  <span>
                    Altruistic Standards &amp; Rule 13 Medical Insurance
                  </span>
                </h2>
                <p className="max-w-[65ch]">
                  All gamete donations facilitated through Mediyaz are
                  fundamentally altruistic. Donors do not receive remuneration
                  or commercial compensation for biological material.
                </p>
                <div className="mt-4 p-5 rounded-xl bg-[#edf5f2]/65 border border-[#285b63]/15 text-xs sm:text-sm">
                  <h3 className="font-editorial font-semibold text-[#162d34] text-base mb-2.5 flex items-center gap-2">
                    <HeartHandshake
                      className="w-4 h-4 text-[#285b63] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Statutory Rights of Oocyte Donors Under Rule 13</span>
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-[#41595f] max-w-[65ch]">
                    <li>
                      <strong className="text-[#162d34]">
                        12-Month Health Insurance:
                      </strong>{" "}
                      Mandatory health insurance underwritten by an
                      IRDAI-registered general insurance company covering any
                      clinical complications, hospitalization, or ovarian
                      hyperstimulation syndrome (OHSS) arising from the
                      retrieval process.
                    </li>
                    <li>
                      <strong className="text-[#162d34]">
                        Statutory Out-of-Pocket Reimbursements:
                      </strong>{" "}
                      Actual travel allowances, conveyance, nutrition
                      allowances, and clinical examination fees directly
                      disbursed to the donor&apos;s personal bank account in
                      compliance with MOHFW guidelines.
                    </li>
                  </ul>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 4 */}
            <SubtleReveal>
              <section
                id="eligibility"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    04.
                  </span>
                  <span>Donor Eligibility Criteria (Section 27 Mandates)</span>
                </h2>
                <p className="max-w-[65ch]">
                  To qualify as an eligible donor on our register, candidates
                  must satisfy the non-derogable standards specified under
                  Indian law:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-xs sm:text-sm">
                  <div className="p-5 rounded-xl bg-[#faf7f0] border border-[#1d3840]/12">
                    <h3 className="font-editorial font-semibold text-[#c53b2c] text-base mb-2.5">
                      Oocyte (Egg) Donor Requirements
                    </h3>
                    <ul className="list-disc list-inside space-y-1.5 text-[#41595f]">
                      <li>
                        Female citizen aged between{" "}
                        <strong className="text-[#162d34]">
                          23 and 35 years
                        </strong>
                        .
                      </li>
                      <li>
                        Must be ever-married with{" "}
                        <strong className="text-[#162d34]">
                          at least one living child
                        </strong>{" "}
                        of her own, who has reached a minimum age of three (3)
                        years.
                      </li>
                      <li>
                        Execution of mandatory written consent by her
                        spouse/husband.
                      </li>
                      <li>
                        <strong className="text-[#162d34]">
                          Single Lifetime Limit:
                        </strong>{" "}
                        Permitted to donate oocytes only once in her entire
                        lifetime.
                      </li>
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl bg-[#edf5f2]/65 border border-[#285b63]/15">
                    <h3 className="font-editorial font-semibold text-[#1d3840] text-base mb-2.5">
                      Semen (Sperm) Donor Requirements
                    </h3>
                    <ul className="list-disc list-inside space-y-1.5 text-[#41595f]">
                      <li>
                        Male citizen aged between{" "}
                        <strong className="text-[#162d34]">
                          21 and 55 years
                        </strong>
                        .
                      </li>
                      <li>
                        Strict physical, chromosomal, and viral serology
                        clearance.
                      </li>
                      <li>
                        Willingness to undergo the mandatory 180-day cryogenic
                        quarantine protocol with re-testing.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 5 */}
            <SubtleReveal>
              <section
                id="clinic-requisition"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    05.
                  </span>
                  <span>
                    Clinic Requisition &amp; Direct-to-Consumer Prohibition
                  </span>
                </h2>
                <p className="max-w-[65ch]">
                  Mediyaz ART Bank strictly complies with Section 21 of the ART
                  Act 2021:
                </p>
                <ul className="mt-3 list-disc list-inside space-y-2 text-xs sm:text-sm text-[#41595f] max-w-[65ch]">
                  <li>
                    Gametes are supplied{" "}
                    <strong className="text-[#162d34]">
                      exclusively to registered ART Clinics
                    </strong>{" "}
                    upon submission of a formal medical requisition signed by
                    the registered medical practitioner (Form 14).
                  </li>
                  <li>
                    <strong className="text-[#162d34]">
                      No Individual Handover:
                    </strong>{" "}
                    We do not deliver, sell, or release gametes directly to
                    intending parents, individuals, or unauthorized courier
                    agents.
                  </li>
                  <li>
                    All shipments are transported in certified dry vapor liquid
                    nitrogen shippers (-196°C) equipped with real-time
                    temperature loggers.
                  </li>
                </ul>
              </section>
            </SubtleReveal>

            {/* Clause 6 */}
            <SubtleReveal>
              <section
                id="quarantine"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    06.
                  </span>
                  <span>Statutory 180-Day Cryogenic Quarantine (Semen)</span>
                </h2>
                <div className="space-y-3 max-w-[65ch]">
                  <p>
                    Under ART Rules 2022, all donor semen specimens must remain
                    in liquid nitrogen cryogenic storage for a minimum mandatory
                    quarantine period of{" "}
                    <strong className="text-[#162d34]">
                      one hundred eighty (180) days
                    </strong>
                    .
                  </p>
                  <p className="text-xs sm:text-sm text-[#536c72]">
                    Prior to clinical release, the donor must undergo repeat
                    blood serological testing for HIV I &amp; II, HBsAg,
                    Anti-HCV, and Syphilis to eliminate the diagnostic window
                    period. No sperm vial can be requisitioned or released
                    before the completion and verification of this secondary
                    screening.
                  </p>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 7 */}
            <SubtleReveal>
              <section
                id="liability"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    07.
                  </span>
                  <span>Clinical Disclaimers &amp; Limitation of Liability</span>
                </h2>
                <p className="max-w-[65ch]">
                  While Mediyaz certifies comprehensive genetic karyotyping,
                  HPLC Thalassemia testing, and cryogenic cold-chain integrity,
                  human assisted reproduction depends on complex clinical
                  factors governed by the treating ART clinic:
                </p>
                <div className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#41595f] max-w-[65ch]">
                  <p>
                    •{" "}
                    <strong className="text-[#162d34]">
                      No Clinical Outcome Guarantee:
                    </strong>{" "}
                    Mediyaz does not guarantee fertilization rates, embryo
                    grading, implantation, pregnancy, or live birth.
                  </p>
                  <p>
                    •{" "}
                    <strong className="text-[#162d34]">
                      Independent Medical Advice:
                    </strong>{" "}
                    Intending parents must consult their registered fertility
                    specialist regarding gamete compatibility and clinical
                    suitability.
                  </p>
                  <p>
                    •{" "}
                    <strong className="text-[#162d34]">
                      Cap on Liability:
                    </strong>{" "}
                    To the maximum extent permitted under Indian law, Mediyaz
                    ART Bank&apos;s total aggregate liability arising out of any
                    supply contract shall not exceed the invoice fee paid for
                    the specific gamete batch requisitioned.
                  </p>
                </div>
              </section>
            </SubtleReveal>

            {/* Clause 8 */}
            <SubtleReveal>
              <section
                id="jurisdiction"
                className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4 flex items-baseline gap-2.5">
                  <span className="text-base font-body font-semibold text-[#285b63] tabular-nums">
                    08.
                  </span>
                  <span>Governing Law &amp; Dispute Resolution</span>
                </h2>
                <div className="space-y-3 max-w-[65ch]">
                  <p>
                    These Terms of Use shall be governed by, construed, and
                    enforced in accordance with the substantive laws of the{" "}
                    <strong className="text-[#162d34]">
                      Republic of India
                    </strong>
                    .
                  </p>
                  <p className="text-xs sm:text-sm text-[#536c72]">
                    Any legal claim, dispute, or proceeding arising under or in
                    connection with these Terms or the services of Mediyaz ART
                    Bank shall be subject to the exclusive jurisdiction of the
                    competent courts of{" "}
                    <strong className="text-[#162d34]">New Delhi, India</strong>
                    , after exhausting mandatory statutory grievance redressal
                    avenues.
                  </p>
                </div>
              </section>
            </SubtleReveal>
          </article>
        </div>
      </div>

      <MobileStickyCta
        primaryLabel="Regulatory Compliance"
        primaryHref="/compliance"
        secondaryLabel="Match Desk"
        secondaryHref="tel:+919667780807"
      />
    </div>
  );
}
