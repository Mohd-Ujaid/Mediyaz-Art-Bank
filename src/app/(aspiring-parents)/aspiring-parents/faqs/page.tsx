"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
  AnimatedFaqAccordion,
  type FaqEntry,
} from "@/components/editorial/EditorialPrimitives";

interface FaqCategory {
  category: string;
  items: FaqEntry[];
}

const PARENT_FAQS: FaqCategory[] = [
  {
    category: "Indian Legal Framework & Eligibility",
    items: [
      {
        question:
          "What is an ART Bank under the Assisted Reproductive Technology (Regulation) Act, 2021?",
        answer:
          "Under the ART (Regulation) Act, 2021, an ART Bank is a legally registered organization established to recruit, screen, cryopreserve, and store gametes (sperm and oocytes) and supply them exclusively to registered ART clinics upon valid written medical requisition. Mediyaz ART Bank operates strictly under these statutory guidelines and ICMR benchmarks.",
      },
      {
        question:
          "Who is legally eligible to requisition donor gametes in India?",
        answer:
          "Under the ART Act, 2021, gametes can be utilized by commissioning 'intending couples' (a legally married man and woman where the woman is aged between 21 and 50 years and the man is aged between 21 and 55 years) or an 'intending woman' (an unmarried woman, divorcee, or widow aged between 21 and 50 years).",
      },
      {
        question:
          "What are the legal parentage rights of children born through donor gametes in India?",
        answer:
          "Under Section 31 of the ART Act, 2021, any child born through assisted reproductive technology using donor gametes is deemed to be the legitimate child of the intending couple or intending woman for all legal intents and purposes. The donor relinquishes all parental rights and has zero parental obligations or claims over the child.",
      },
      {
        question: "Is donor identity kept confidential under Indian law?",
        answer:
          "Yes. Sections 27 and 28 of the ART Act strictly enforce absolute statutory anonymity. The identity and personal identifying details of the gamete donor cannot be disclosed to the intending parents, the clinic, or the resulting child, except pursuant to an order of a court of competent jurisdiction. Only non-identifying medical, demographic, and genetic profiles are shared.",
      },
    ],
  },
  {
    category: "Donor Screening & Testing Standards",
    items: [
      {
        question: "What medical and genetic screening do donors undergo?",
        answer:
          "Every donor candidate undergoes thorough medical evaluation: Hb HPLC electrophoresis for Thalassemia traits, complete peripheral blood karyotyping (46,XX / 46,XY), G6PD assay, and advanced infectious disease serology (HIV-1/2, Hepatitis B HBsAg, Hepatitis C Anti-HCV, and Syphilis/VDRL) conducted at NABL-accredited diagnostic partner laboratories.",
      },
      {
        question: "What is the mandatory 180-day semen quarantine protocol?",
        answer:
          "In accordance with national safety standards, all donor semen samples are cryopreserved and placed into a mandatory 6-month (180-day) quarantine period. The samples are only approved and cleared for clinical requisition after the donor tests negative in repeat infectious disease serology following the quarantine period.",
      },
      {
        question:
          "What are the statutory limits on oocyte (egg) donation in India?",
        answer:
          "Under the ART Act, 2021, an oocyte donor must be an ever-married woman aged between 23 and 35 years who has at least one living healthy biological child of her own. Crucially, a woman is permitted to donate oocytes only once in her lifetime, and her retrieved oocytes may not be distributed to more than one commissioning couple or individual.",
      },
      {
        question: "Are donors covered by mandatory health insurance?",
        answer:
          "Yes. In strict compliance with the ART Act 2021 and ART Rules 2022, every oocyte donor is provided with a mandatory 12-month health insurance policy underwritten by an IRDAI-registered insurance company, covering all medical complications or adverse outcomes arising from the donation procedure.",
      },
    ],
  },
  {
    category: "Ordering & Clinic Logistics",
    items: [
      {
        question:
          "Can intending parents receive donor samples directly at home?",
        answer:
          "No. Under Section 21 of the ART Act, 2021, an ART Bank is prohibited from dispensing gametes directly to individuals. Gametes are only released and transported upon receipt of a formal written clinical requisition from a registered medical practitioner at an officially registered ART clinic.",
      },
      {
        question:
          "How are cryopreserved samples shipped to partner clinics across India?",
        answer:
          "Samples are transported in certified dry vapor cryogenic shippers charged with liquid nitrogen, sustaining deep cryogenic temperatures (-150°C to -196°C) throughout transit. Each shipment includes dual tamper-evident custody seals, batch traceability documentation, and temperature-logged monitoring.",
      },
      {
        question: "Are gametes bought or sold commercially?",
        answer:
          "No. Under Sections 38 and 39 of the ART Act 2021, the commercial sale, trading, or advertising of human gametes is strictly illegal and punishable by law. Gamete donation in India is altruistic and voluntary. The fee paid to Mediyaz ART Bank covers professional medical screening, laboratory testing, quarantine maintenance, statutory donor insurance, and cryogenic transit custody.",
      },
    ],
  },
];

const CATEGORY_TABS = [
  "All",
  "Indian Legal Framework & Eligibility",
  "Donor Screening & Testing Standards",
  "Ordering & Clinic Logistics",
];

const PARENT_RESOURCES = [
  { label: "For Aspiring Parents", href: "/aspiring-parents" },
  { label: "Donor Screening Process", href: "/aspiring-parents/donors" },
  {
    label: "Genetic & Medical Panels",
    href: "/aspiring-parents/genetic-screening",
  },
  {
    label: "Cryo-Viability Standards",
    href: "/aspiring-parents/assurance-programs",
  },
  { label: "Transparent Banking Fees", href: "/aspiring-parents/financing" },
];

const ParentFaqsPage = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredCategories =
    activeCategory === "All"
      ? PARENT_FAQS
      : PARENT_FAQS.filter((cat) => cat.category === activeCategory);

  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      {/* ================= HERO ================= */}
      <EditorialHero
        title="Frequently Asked Questions"
        subtitle="Find clear, medically sound, and legally verified answers regarding sperm and egg donation under the Assisted Reproductive Technology (Regulation) Act, 2021."
        imageSrc="/img/aspiring_parent_3.1.webp"
        imageAlt="Intending Parent FAQs - Mediyaz ART Bank India"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Intending Parents", href: "/aspiring-parents" },
          { label: "Frequently Asked Questions" },
        ]}
        anchors={[
          { label: "Browse FAQs", href: "#faq-content" },
          { label: "Ask Our Coordinators", href: "#contact-coordinators" },
        ]}
      />

      {/* ================= MAIN CONTENT ================= */}
      <section
        id="faq-content"
        className="scroll-mt-24 mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 items-start">
          {/* LEFT CONTENT */}
          <article className="min-w-0">
            <SubtleReveal>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#162d34] text-balance">
                Guidance for Intending Parents in India
              </h2>

              <p className="mt-4 text-[15.5px] sm:text-base leading-relaxed text-[#41595f] max-w-[65ch]">
                Find clear, medically sound, and legally verified answers
                regarding sperm and egg donation under the Assisted Reproductive
                Technology (Regulation) Act, 2021.
              </p>
            </SubtleReveal>

            {/* Category Filter Buttons */}
            <div
              role="group"
              aria-label="FAQ categories"
              className="mt-8 flex flex-wrap gap-2.5 pb-6 border-b border-[#1d3840]/12"
            >
              {CATEGORY_TABS.map((tab) => {
                const isSelected = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(tab)}
                    className={`focus-ring min-h-[44px] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#1d3840] text-white"
                        : "bg-[#edf5f2] text-[#162d34] hover:bg-[#dcebe6]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Accordion List */}
            <div className="mt-10 space-y-12">
              {filteredCategories.map((cat, catIdx) => (
                <section key={`${activeCategory}-${cat.category}`}>
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4">
                    {cat.category}
                  </h3>
                  <AnimatedFaqAccordion
                    items={cat.items}
                    defaultOpenIndex={catIdx === 0 ? 0 : null}
                  />
                </section>
              ))}
            </div>

            {/* Still have questions card */}
            <SubtleReveal delay={0.05}>
              <div
                id="contact-coordinators"
                className="scroll-mt-32 mt-14 rounded-2xl border border-[#285b63]/15 bg-[#edf5f2] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    Have a Specific Question About ART Act Procedures?
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[56ch]">
                    Our clinical coordinators are available to answer queries
                    and coordinate directly with your treating fertility clinic.
                  </p>
                </div>
                <Link
                  href="/contacts"
                  className="focus-ring shrink-0 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </SubtleReveal>
          </article>

          {/* RIGHT STICKY SIDEBAR */}
          <aside className="space-y-7 lg:sticky lg:top-[128px]">
            <div className="rounded-2xl bg-[#1d3840] p-6 text-[#f8f6f1]">
              <h3 className="font-editorial text-2xl font-semibold text-[#f8f6f1]">
                Clinical Match Desk
              </h3>
              <p className="mt-2 text-sm text-[#cbe0e3] leading-relaxed">
                Speak directly with our ART coordinators regarding eligibility,
                screening documentation, or clinic requisitions.
              </p>
              <a
                href="tel:+919667780807"
                className="mt-5 min-h-[44px] inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#e3c582] hover:bg-[#d6b365] px-5 py-2.5 text-sm font-semibold text-[#162d34] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d3840]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">+91 96677 80807</span>
              </a>
            </div>

            <nav
              aria-label="Intending Parent Resources"
              className="rounded-2xl bg-white p-6 border border-[#1d3840]/12"
            >
              <h3 className="font-editorial text-xl font-semibold text-[#162d34] mb-4">
                Parent Resources
              </h3>
              <ul className="divide-y divide-[#1d3840]/10">
                {PARENT_RESOURCES.map((resource) => (
                  <li key={resource.href}>
                    <Link
                      href={resource.href}
                      className="focus-ring group flex min-h-[44px] items-center justify-between gap-2 py-2.5 text-sm font-medium text-[#162d34] hover:text-[#c53b2c] transition-colors rounded-sm"
                    >
                      <span>{resource.label}</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#536c72] group-hover:text-[#c53b2c] group-hover:translate-x-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>

      <MobileStickyCta primaryLabel="Contact Our Team" primaryHref="/contacts" />
    </div>
  );
};

export default ParentFaqsPage;
