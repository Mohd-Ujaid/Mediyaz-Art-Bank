import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Phone } from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
  AnimatedFaqAccordion,
  type FaqEntry,
} from "@/components/editorial/EditorialPrimitives";

export const metadata = {
  title: "Clinical Oocyte Donation Process | Mediyaz ART Bank India",
  description:
    "Follow the 4-phase medical timeline for voluntary oocyte donation in India under the ART (Regulation) Act, 2021 — from screening and IRDAI insurance to daycare retrieval.",
};

const clinicalPhases = [
  {
    number: "01",
    phaseLabel: "Phase 01: Pre-Screening, Diagnostic & Legal Preparation",
    title: "Comprehensive Medical & Insurance Execution",
    description:
      "Verification of eligibility criteria (age 23–35, ever-married, child aged 3+), pelvic baseline scan, blood count, Hb HPLC Thalassemia screening, chromosomal karyotype, NABL serology, informed consent, and issuance of the statutory 12-month IRDAI health insurance policy.",
  },
  {
    number: "02",
    phaseLabel: "Phase 02: Controlled Ovarian Stimulation (10–12 Days)",
    title: "Monitored Follicular Development",
    description:
      "Under the supervision of a registered fertility physician, you receive daily subcutaneous hormone injections (FSH/HMG) to safely stimulate follicular growth. You attend 3 to 4 short morning appointments for ultrasound follicle tracking and hormone blood checks.",
  },
  {
    number: "03",
    phaseLabel: "Phase 03: Ovulation Trigger & Daycare Retrieval (Day 12–14)",
    title: "Minor Transvaginal Follicular Aspiration",
    description:
      "A trigger injection is given approximately 35–36 hours before retrieval to induce final oocyte maturation. The retrieval is performed transvaginally under light intravenous sedation in a registered ART clinic OT. The procedure takes only 15–20 minutes with zero surgical cuts.",
  },
  {
    number: "04",
    phaseLabel: "Phase 04: Recovery, Follow-Up & Expense Reimbursement",
    title: "Post-Procedure Care & Statutory Finalization",
    description:
      "After 45 minutes of recovery observation, you return home accompanied by a family member. Lawfully permissible travel reimbursements and compensation for documented loss of wages are settled. A routine checkup confirms full recovery.",
  },
];

const faqs: FaqEntry[] = [
  {
    question: "Is the egg retrieval procedure painful or invasive?",
    answer:
      "The retrieval is a minor daycare procedure taking approximately 15 to 20 minutes. It is performed transvaginally under light intravenous sedation administered by a qualified anesthesiologist, meaning you experience zero pain during the procedure. Afterward, donors generally feel mild menstrual-like cramping for 24 hours.",
  },
  {
    question: "Will donating eggs deplete my natural fertility reserve?",
    answer:
      "No. Each month, a woman's body recruits a cohort of multiple follicles naturally, but only one follicle matures while the rest naturally degenerate (atresia). Ovarian stimulation medications simply nourish this existing monthly cohort so that mature oocytes can be retrieved rather than lost.",
  },
  {
    question: "How does the statutory 12-month insurance protect me?",
    answer:
      "In strict adherence to the ART (Regulation) Rules, 2022, an official 12-month health insurance policy is underwritten by an IRDAI-registered insurer before stimulation begins. This policy guarantees full coverage for any medical, hospitalization, or recovery expenses related to the donation cycle.",
  },
];

const donorGuideLinks = [
  { href: "/for-donors", label: "Donor Overview" },
  {
    href: "/for-donors/become-an-egg-donor",
    label: "Statutory Qualifications",
  },
  {
    href: "/for-donors/donor-compensation",
    label: "Insurance & Reimbursement",
  },
  { href: "/for-donors/faqs", label: "Donor FAQs" },
];

export default function HowToDonateEggsPage() {
  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      <EditorialHero
        title="Clinical Oocyte Donation Process"
        subtitle="A clear, four-phase medical timeline from diagnostic screening and IRDAI insurance issuance through daycare retrieval and follow-up care."
        imageSrc="/img/about_4.webp"
        imageAlt="Clinical Oocyte Donation Process - Mediyaz ART Bank India"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Donors", href: "/for-donors" },
          { label: "Clinical Oocyte Donation Process" },
        ]}
        anchors={[
          { label: "Timeline Overview", href: "#overview" },
          { label: "4 Clinical Phases", href: "#phases" },
          { label: "Process FAQs", href: "#faqs" },
        ]}
      />

      {/* ================= MAIN CONTENT ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          {/* LEFT MAIN ARTICLE */}
          <article className="min-w-0">
            <SubtleReveal>
              <div id="overview" className="scroll-mt-32">
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#162d34]">
                  The Step-by-Step Medical Timeline in India
                </h2>

                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#41595f] max-w-[65ch]">
                  Understanding every medical and legal step of oocyte donation provides complete confidence. At Mediyaz ART Bank, every cycle is conducted in strict compliance with the Assisted Reproductive Technology (Regulation) Act, 2021, under the care of certified fertility specialists and clinical embryologists.
                </p>
              </div>
            </SubtleReveal>

            {/* In-Content CTA Box */}
            <SubtleReveal delay={0.05}>
              <div className="mt-8 overflow-hidden rounded-2xl bg-[#faf7f0] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
                <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-[#edf5f2]">
                  <Image
                    src="/img/find_donor_1.webp"
                    alt="Apply as Donor"
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
                <div className="text-center sm:text-left flex-1">
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    Check Eligibility Under the ART Act
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[65ch]">
                    Ever-married women aged 23–35 with a living child are eligible for voluntary single-lifetime donation with mandatory IRDAI insurance.
                  </p>
                  <Link
                    href="/register/egg"
                    className="focus-ring mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Register as Egg Donor</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </SubtleReveal>

            {/* Phase Breakdown */}
            <SubtleReveal delay={0.08}>
              <div id="phases" className="mt-14 scroll-mt-32">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-[#162d34]">
                  The 4 Clinical Phases
                </h2>

                <ol className="mt-6 space-y-5">
                  {clinicalPhases.map((phase) => (
                    <li
                      key={phase.number}
                      className="rounded-2xl border border-[#1d3840]/12 bg-white p-6"
                    >
                      <div className="flex items-start gap-4">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf5f2] text-sm font-semibold text-[#1d3840] tabular-nums">
                          {phase.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#285b63]">
                            {phase.phaseLabel}
                          </p>
                          <h3 className="font-editorial text-xl font-semibold text-[#162d34] mt-1 mb-2">
                            {phase.title}
                          </h3>
                          <p className="text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[65ch]">
                            {phase.description}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </SubtleReveal>

            {/* In-Page FAQ Accordion */}
            <SubtleReveal delay={0.1}>
              <div id="faqs" className="mt-14 scroll-mt-32">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-[#162d34] mb-6">
                  Clinical Process FAQs
                </h2>

                <AnimatedFaqAccordion items={faqs} defaultOpenIndex={0} />
              </div>
            </SubtleReveal>
          </article>

          {/* RIGHT SIDEBAR */}
          <aside className="min-w-0">
            <div className="lg:sticky lg:top-[128px] space-y-6">
              <div className="overflow-hidden rounded-2xl border border-[#1d3840]/12 bg-white">
                <div className="relative h-44 w-full bg-[#1d3840]">
                  <Image
                    src="/img/about-2.webp"
                    alt="How to Donate"
                    fill
                    className="object-cover"
                    sizes="340px"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-editorial text-xl font-semibold text-[#162d34]">
                    Register Your Interest
                  </h3>
                  <p className="mt-2 text-sm text-[#41595f] leading-relaxed">
                    Start your confidential pre-screening application under Indian ART regulations.
                  </p>
                  <Link
                    href="/register/egg"
                    className="focus-ring mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] py-2.5 px-4 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Register as Egg Donor</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <a
                    href="tel:+919667780807"
                    className="focus-ring mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#faf7f0] hover:bg-[#edf5f2] py-2.5 px-4 text-sm font-semibold text-[#162d34] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#285b63] shrink-0" aria-hidden="true" />
                    <span>+91 96677 80807</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl bg-[#edf5f2] p-6">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-5 h-5 text-[#285b63] shrink-0" aria-hidden="true" />
                  <h3 className="font-editorial text-lg font-semibold text-[#162d34]">
                    Donor Experience
                  </h3>
                </div>
                <blockquote className="text-sm italic text-[#41595f] leading-relaxed">
                  &ldquo;The doctor explained every ultrasound image and the nurse was so gentle. The daycare retrieval was painless and I felt completely supported.&rdquo;
                </blockquote>
                <p className="mt-4 text-xs font-semibold text-[#1d3840]">
                  — Registered Egg Donor (India)
                </p>
              </div>

              <div className="rounded-2xl border border-[#1d3840]/12 bg-white p-6">
                <h3 className="font-editorial text-lg font-semibold text-[#162d34] mb-3">
                  Donor Guide
                </h3>
                <ul className="divide-y divide-[#1d3840]/10">
                  {donorGuideLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="focus-ring min-h-[44px] flex items-center justify-between gap-2 py-2.5 text-sm font-medium text-[#162d34] hover:text-[#c53b2c] transition-colors rounded-sm"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-4 h-4 shrink-0 text-[#536c72]" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <MobileStickyCta primaryLabel="Register as Egg Donor" primaryHref="/register/egg" />
    </div>
  );
}
