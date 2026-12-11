import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Phone } from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

export const metadata = {
  title: "Become a Sperm Donor in India | Mediyaz ART Bank",
  description:
    "Learn the statutory eligibility requirements, 180-day quarantine protocols, and clinical steps to become a sperm donor under India's ART (Regulation) Act, 2021.",
};

const eligibilityCriteria = [
  {
    title: "Age 21 – 55 Years",
    description:
      "Legally specified age bracket established under Section 21(b) of the Assisted Reproductive Technology (Regulation) Act, 2021.",
  },
  {
    title: "Optimal Semen Parameters",
    description:
      "High sperm count, normal progressive motility, and normal morphology assessed in accordance with WHO 6th Edition standards.",
  },
  {
    title: "Infectious & Genetic Health",
    description:
      "Free of communicable pathogens (HIV, Hepatitis B & C, Syphilis) and hereditary genetic disorders (Thalassemia trait, abnormal karyotype).",
  },
  {
    title: "Identity & Legal Anonymity",
    description:
      "Aadhaar-verified pedigree with 100% statutory confidentiality (Sections 27 & 28) and zero parental rights or liabilities (Section 31).",
  },
];

const donationSteps = [
  {
    number: "01",
    title: "Online Pre-Screening & Application",
    description:
      "Submit basic information online including age, medical background, and contact details. Our clinical coordinator verifies eligibility under the ART Act 2021 guidelines.",
  },
  {
    number: "02",
    title: "Comprehensive Semen Analysis & Cryo-Survival Test",
    description:
      "Provide an initial semen sample at our partner clinical laboratory following 2–3 days of abstinence. The sample is evaluated for count, progressive motility, morphology, and post-thaw cryo-recovery survival.",
  },
  {
    number: "03",
    title: "NABL Serology, Genetic & Health Screening",
    description:
      "Undergo thorough medical screening at zero cost: Hb HPLC Thalassemia trait screening, chromosomal karyotype (46,XY), G6PD assay, and dual serology for HIV 1 & 2, HBsAg, HCV, and VDRL/Syphilis.",
  },
  {
    number: "04",
    title: "Cryopreservation & Mandatory 180-Day Quarantine",
    description:
      "Approved donor samples are cryopreserved in liquid nitrogen (-196°C) and held in mandatory 180-day (6-month) clinical quarantine. No sample is ever released without completing this quarantine window.",
  },
  {
    number: "05",
    title: "Post-Quarantine Repeat Testing & Clinical Release",
    description:
      "After 180 days, the donor undergoes repeat negative infectious serology. Upon verified clearance, the banked samples are authorized for delivery exclusively to registered ART clinics upon written medical requisition.",
  },
];

const legalProtections = [
  {
    heading: "Statutory Anonymity (Sections 27 & 28):",
    text: "Donor identifying details are never disclosed to intending parents, children, or clinics.",
  },
  {
    heading: "Zero Parental Liabilities (Section 31):",
    text: "Intended parents are the sole legal parents. Donors have zero legal, financial, or parental obligations.",
  },
  {
    heading: "Altruistic Donation:",
    text: "Purely voluntary donation with permissible travel and wage-loss reimbursements under statutory guidelines.",
  },
];

const donorGuideLinks = [
  { href: "/for-donors", label: "Donor Overview" },
  { href: "/for-donors/become-an-egg-donor", label: "Become an Egg Donor" },
  { href: "/aspiring-parents/donors", label: "Donor Screening Standards" },
  {
    href: "/aspiring-parents/genetic-screening",
    label: "Genetic & Diagnostic Testing",
  },
  { href: "/for-donors/faqs", label: "Donor FAQs" },
];

export default function BecomeASpermDonorPage() {
  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      <EditorialHero
        title="Become a Sperm Donor"
        subtitle="Statutory eligibility requirements, 180-day cryogenic quarantine protocols, and clinical screening steps under India's ART (Regulation) Act, 2021."
        imageSrc="/img/find_donor.webp"
        imageAlt="Become a Sperm Donor in India - Mediyaz ART Bank"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Donors", href: "/for-donors" },
          { label: "Become a Sperm Donor" },
        ]}
        anchors={[
          { label: "Guidelines", href: "#guidelines" },
          { label: "Eligibility Criteria", href: "#eligibility" },
          { label: "5-Stage Process", href: "#process" },
          { label: "Legal Protections", href: "#protections" },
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
                  Clinical Evaluation &amp; Statutory Guidelines in India
                </h2>

                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#41595f] max-w-[65ch]">
                  Becoming a sperm donor is a noble contribution that helps infertile couples and intending parents achieve their dream of having a child. At Mediyaz ART Bank, our donor program operates in rigorous adherence to the Assisted Reproductive Technology (Regulation) Act, 2021, ensuring complete donor anonymity, clinical excellence, ethical oversight, and safety.
                </p>
              </div>
            </SubtleReveal>

            {/* In-Content CTA Box */}
            <SubtleReveal delay={0.05}>
              <div className="mt-8 overflow-hidden rounded-2xl bg-[#faf7f0] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
                <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-[#edf5f2]">
                  <Image
                    src="/img/about-2.webp"
                    alt="Apply as a Sperm Donor"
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
                    Complete our confidential pre-screening questionnaire to verify basic ART Act requirements before clinical consultation.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3 justify-center sm:justify-start">
                    <Link
                      href="/register/sperm"
                      className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-2.5 text-sm font-semibold text-white transition-colors"
                    >
                      <span>Register as Sperm Donor</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/inquiry"
                      className="focus-ring inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#285b63]/30 bg-white hover:bg-[#edf5f2] px-6 py-2.5 text-sm font-semibold text-[#162d34] transition-colors"
                    >
                      Quick Inquiry
                    </Link>
                  </div>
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
                  The 5-Stage Sperm Donation Process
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
              </div>
            </SubtleReveal>

            {/* Legal Protections */}
            <SubtleReveal delay={0.12}>
              <div
                id="protections"
                className="mt-12 scroll-mt-32 rounded-2xl bg-[#edf5f2] p-6 sm:p-8"
              >
                <h3 className="font-editorial text-2xl font-semibold text-[#162d34] mb-4">
                  Legal Protections for Donors (ART Act 2021)
                </h3>
                <ul className="space-y-3.5 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[65ch]">
                  {legalProtections.map((item) => (
                    <li key={item.heading} className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#285b63] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-[#162d34]">{item.heading}</strong>{" "}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex flex-wrap gap-3.5">
                <Link
                  href="/register/sperm"
                  className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-7 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Start Sperm Donor Registration</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/aspiring-parents/genetic-screening"
                  className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#285b63]/30 bg-white hover:bg-[#edf5f2] px-7 py-3 text-sm font-semibold text-[#162d34] transition-colors"
                >
                  <span>Diagnostic Screening Details</span>
                </Link>
              </div>
            </SubtleReveal>
          </article>

          {/* RIGHT SIDEBAR */}
          <aside className="min-w-0">
            <div className="lg:sticky lg:top-[128px] space-y-6">
              <div className="overflow-hidden rounded-2xl border border-[#1d3840]/12 bg-white">
                <div className="relative h-44 w-full bg-[#1d3840]">
                  <Image
                    src="/img/find_donor_1.webp"
                    alt="Become a Sperm Donor"
                    fill
                    className="object-cover"
                    sizes="340px"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-editorial text-xl font-semibold text-[#162d34]">
                    Register as a Donor
                  </h3>
                  <p className="mt-2 text-sm text-[#41595f] leading-relaxed">
                    Begin your confidential registration with Aadhaar verification and medical pre-screening.
                  </p>
                  <Link
                    href="/register/sperm"
                    className="focus-ring mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] py-2.5 px-4 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Apply as Sperm Donor</span>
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
                    Statutory Protocol
                  </h3>
                </div>
                <blockquote className="text-sm italic text-[#41595f] leading-relaxed">
                  &ldquo;Every semen sample undergoes a mandatory 180-day cryogenic quarantine with repeat negative serological screening before clinical release to registered ART clinics.&rdquo;
                </blockquote>
                <p className="mt-4 text-xs font-semibold text-[#1d3840]">
                  — Mediyaz ART Bank Clinical Directorate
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

      <MobileStickyCta
        primaryLabel="Register as Sperm Donor"
        primaryHref="/register/sperm"
      />
    </div>
  );
}
