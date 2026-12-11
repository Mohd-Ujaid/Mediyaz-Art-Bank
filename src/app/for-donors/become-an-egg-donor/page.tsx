import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Phone } from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

export const metadata = {
  title: "Become an Egg Donor in India | Mediyaz ART Bank",
  description:
    "Explore eligibility requirements and clinical steps to become an egg donor under India's ART Act 2021. Review age, marital status, health checks, and statutory insurance.",
};

const eligibilityCriteria = [
  {
    title: "Age 23 – 35 Years",
    description:
      "Legally specified age window ensuring optimal clinical maturity and physical well-being.",
  },
  {
    title: "Ever-Married with Living Child",
    description:
      "Must be an ever-married woman with at least one living healthy child of her own (minimum age 3 years).",
  },
  {
    title: "Once-in-a-Lifetime Donation",
    description:
      "Under Indian law, a woman can donate oocytes only once in her lifetime to safeguard reproductive health.",
  },
  {
    title: "Good Physical & Mental Health",
    description:
      "Normal BMI, non-smoker, free from chronic conditions and hereditary genetic disorders.",
  },
];

const donationSteps = [
  {
    number: "01",
    title: "Confidential Pre-Screening & Eligibility Check",
    description:
      "Submit basic information regarding your age, marital status, child's age, and health history to verify alignment with the ART (Regulation) Act, 2021.",
  },
  {
    number: "02",
    title: "Clinical, Genetic & Diagnostic Evaluation",
    description:
      "Undergo a complete medical examination at a registered partner clinic: pelvic sonography (antral follicle count), AMH level, blood group, Hb HPLC Thalassemia screening, chromosomal karyotype (46,XX), and NABL infectious disease serology at zero cost to you.",
  },
  {
    number: "03",
    title: "Informed Consent & Statutory Insurance Coverage",
    description:
      "Receive comprehensive psychological counseling and formal informed consent documentation. In compliance with ART Rules 2022, a mandatory 12-month health insurance policy underwritten by an IRDAI-registered insurer is executed for your protection.",
  },
  {
    number: "04",
    title: "Ovarian Stimulation Cycle (10–12 Days)",
    description:
      "Under the supervision of a registered reproductive endocrinologist, you administer daily subcutaneous hormone injections for 10 to 12 days, monitored via periodic ultrasound scans and serum estradiol tests.",
  },
  {
    number: "05",
    title: "Daycare Oocyte Retrieval & Post-Care Follow-up",
    description:
      "A minor 15-to-20-minute outpatient procedure performed transvaginally under light intravenous sedation with zero surgical incisions. After brief recovery observation, permissible travel reimbursements and wage compensations are finalized.",
  },
];

const donorGuideLinks = [
  { href: "/for-donors", label: "Donor Overview" },
  { href: "/for-donors/how-to-donate-eggs", label: "Clinical Timeline" },
  { href: "/for-donors/donor-compensation", label: "Insurance & Reimbursement" },
  { href: "/for-donors/faqs", label: "Egg Donor FAQs" },
];

export default function BecomeAnEggDonorPage() {
  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      <EditorialHero
        title="Become an Egg Donor"
        subtitle="Clinical steps, statutory eligibility criteria, and mandatory 12-month IRDAI health insurance under India's ART (Regulation) Act, 2021."
        imageSrc="/img/about_4.webp"
        imageAlt="Become an Egg Donor in India - Mediyaz ART Bank"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Donors", href: "/for-donors" },
          { label: "Become an Egg Donor" },
        ]}
        anchors={[
          { label: "Statutory Guidelines", href: "#guidelines" },
          { label: "Eligibility Criteria", href: "#eligibility" },
          { label: "5-Stage Process", href: "#process" },
        ]}
      />

      {/* ================= MAIN CONTENT ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          {/* LEFT MAIN ARTICLE */}
          <article className="min-w-0">
            <SubtleReveal>
              <div id="guidelines" className="scroll-mt-32">
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#162d34]">
                  Clinical Steps &amp; Statutory Guidelines in India
                </h2>

                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#41595f] max-w-[65ch]">
                  Becoming an oocyte (egg) donor is an extraordinary act of kindness that enables intended parents to experience the joy of raising a child. At Mediyaz ART Bank, our clinical care and screening protocols are governed strictly by the Assisted Reproductive Technology (Regulation) Act, 2021, providing top-tier medical supervision, informed consent, and comprehensive insurance protection for every donor.
                </p>
              </div>
            </SubtleReveal>

            {/* In-Content CTA Box */}
            <SubtleReveal delay={0.05}>
              <div className="mt-8 overflow-hidden rounded-2xl bg-[#faf7f0] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
                <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-[#edf5f2]">
                  <Image
                    src="/img/find_donor_1.webp"
                    alt="Apply Today as an Egg Donor"
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
                <div className="text-center sm:text-left flex-1">
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    Check Your Statutory Eligibility
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[65ch]">
                    Our confidential pre-screening questionnaire takes just a few minutes to verify basic ART Act requirements.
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

            {/* Basic Eligibility */}
            <SubtleReveal delay={0.08}>
              <div id="eligibility" className="mt-14 scroll-mt-32">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-[#162d34]">
                  Statutory Eligibility Criteria (ART Act 2021)
                </h2>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {eligibilityCriteria.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[#1d3840]/12 bg-white p-5"
                    >
                      <h3 className="font-editorial text-lg font-semibold text-[#162d34]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#41595f] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </SubtleReveal>

            {/* 5-Step Process */}
            <SubtleReveal delay={0.1}>
              <div id="process" className="mt-14 scroll-mt-32">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-[#162d34]">
                  The 5-Stage Clinical Donation Process
                </h2>

                <ol className="mt-6 space-y-5">
                  {donationSteps.map((step) => (
                    <li
                      key={step.number}
                      className="rounded-2xl border border-[#1d3840]/12 bg-white p-6"
                    >
                      <div className="flex items-start gap-4">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf5f2] text-sm font-semibold text-[#1d3840] tabular-nums">
                          {step.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-editorial text-xl font-semibold text-[#162d34] mb-2">
                            {step.title}
                          </h3>
                          <p className="text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[65ch]">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-10 flex flex-wrap gap-3.5">
                  <Link
                    href="/register/egg"
                    className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-7 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Apply as an Egg Donor</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/for-donors/donor-compensation"
                    className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#285b63]/30 bg-white hover:bg-[#edf5f2] px-7 py-3 text-sm font-semibold text-[#162d34] transition-colors"
                  >
                    <span>Insurance &amp; Reimbursement Details</span>
                  </Link>
                </div>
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
                    alt="Become a Donor"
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
                    Submit your preliminary pre-screening application in accordance with Indian ART regulations.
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
                  &ldquo;The medical team made me feel completely safe and informed. Everything from the ultrasound scans to the insurance policy was transparent and handled with care.&rdquo;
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
