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
  title: string;
  items: FaqEntry[];
}

const donorFaqs: FaqCategory[] = [
  {
    title: "Eligibility & Legal Criteria in India",
    items: [
      {
        question:
          "What are the statutory qualifications to become an egg donor in India?",
        answer:
          "Under the Assisted Reproductive Technology (Regulation) Act, 2021, an oocyte (egg) donor must be an ever-married woman aged between 23 and 35 years who has at least one living healthy biological child of her own (minimum age 3 years). She must possess good physical and mental health, a normal BMI, and pass all genetic and infectious disease screenings.",
      },
      {
        question:
          "What are the qualifications to become a sperm donor in India?",
        answer:
          "Under the ART Act 2021, a sperm donor must be a healthy male aged between 21 and 55 years with normal semen parameters, negative infectious disease screening, normal chromosomal karyotype (46,XY), and absence of hereditary genetic conditions. His semen sample is held in mandatory 180-day cryo-quarantine before clinical clearance.",
      },
      {
        question:
          "How many times is an egg donor permitted to donate in India?",
        answer:
          "Under the ART Act, 2021, an oocyte donor is permitted to donate oocytes ONLY ONCE in her entire lifetime. Furthermore, her retrieved oocytes may not be distributed to more than one commissioning couple or intending woman. This statutory safeguard exists to protect donor health and prevent reproductive commercialization.",
      },
      {
        question: "Is gamete donation anonymous under Indian law?",
        answer:
          "Yes. Sections 27 and 28 of the ART Act 2021 mandate strict statutory anonymity. Donors have no parental rights, responsibilities, or liabilities towards any resulting child. Likewise, the identity of the donor is strictly confidential and protected from disclosure to the intending parents or child, except upon a direct order from a competent court.",
      },
    ],
  },
  {
    title: "Clinical Process & Health Safety",
    items: [
      {
        question:
          "Will donating eggs affect my ability to have more children in the future?",
        answer:
          "No. Oocyte donation does not deplete your reproductive reserve or affect future fertility. In each natural menstrual cycle, a woman's ovaries recruit a cohort of follicles, of which normally only one matures while the others undergo natural atresia (degeneration). Stimulation medications merely allow this single natural monthly cohort to mature together so they can be retrieved.",
      },
      {
        question: "What medications are involved in an egg donation cycle?",
        answer:
          "Under the supervision of a registered fertility specialist, the donor receives daily subcutaneous hormone injections (recombinant FSH / HMG and a GnRH antagonist) for approximately 10 to 12 days to support follicular growth, monitored closely by ultrasound scans. A trigger injection is given approximately 35–36 hours prior to retrieval.",
      },
      {
        question: "How is the egg retrieval procedure conducted?",
        answer:
          "The retrieval is a daycare outpatient procedure taking approximately 15 to 20 minutes. It is performed transvaginally under light intravenous sedation administered by a qualified anesthesiologist. An ultrasound-guided fine aspiration needle collects mature oocytes directly from the follicles. There are no incisions, cuts, or stitches.",
      },
      {
        question: "What tests are performed on sperm donors before acceptance?",
        answer:
          "Sperm donors undergo comprehensive semen analysis (evaluating count, progressive motility, morphology, and cryo-survival), Hb HPLC Thalassemia screening, chromosomal karyotype (46,XY), and dual-stage infectious serology (HIV 1 & 2, HBsAg, HCV, VDRL/Syphilis) at accredited NABL laboratories.",
      },
    ],
  },
  {
    title: "Statutory Insurance & Expense Reimbursement",
    items: [
      {
        question: "Are egg donors provided with medical insurance in India?",
        answer:
          "Yes. In strict adherence to the ART (Regulation) Act, 2021 and ART Rules, 2022, every oocyte donor is provided with a mandatory 12-month health insurance policy underwritten by an IRDAI-registered insurance company. This policy covers all medical expenses, hospitalizations, or complications arising from the stimulation or retrieval procedure.",
      },
      {
        question: "Are gametes purchased or commercially traded?",
        answer:
          "No. Under Sections 38 and 39 of the ART Act 2021, commercial sale, advertisement, or brokering of gametes is strictly forbidden and punishable by law. Donation is voluntary and altruistic. Donors receive statutory insurance coverage and permissible reimbursement for actual travel costs, clinic incidentals, and documented loss of wages.",
      },
      {
        question:
          "Do donors incur any out-of-pocket medical or laboratory costs?",
        answer:
          "None. All clinical evaluations, blood screenings, ultrasound monitoring, medications, daycare procedures, and post-procedure checkups are fully covered by Mediyaz ART Bank.",
      },
    ],
  },
];

const categoryTabs = [
  "All",
  "Eligibility & Legal Criteria in India",
  "Clinical Process & Health Safety",
  "Statutory Insurance & Expense Reimbursement",
];

const donorResourceLinks = [
  { href: "/for-donors", label: "Donor Overview" },
  { href: "/for-donors/become-an-egg-donor", label: "Become an Egg Donor" },
  {
    href: "/for-donors/how-to-donate-eggs",
    label: "Clinical Process Timeline",
  },
  {
    href: "/for-donors/donor-compensation",
    label: "Insurance & Reimbursement",
  },
];

export default function DonorFaqsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredCategories =
    activeCategory === "All"
      ? donorFaqs
      : donorFaqs.filter((cat) => cat.title === activeCategory);

  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      <EditorialHero
        title="Prospective Donor FAQs"
        subtitle="Verified answers regarding sperm and egg donation eligibility, the single lifetime donation limit, mandatory 12-month IRDAI insurance, and statutory confidentiality."
        imageSrc="/img/about_4.webp"
        imageAlt="Donor FAQs - Mediyaz ART Bank India"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Donors", href: "/for-donors" },
          { label: "Donor FAQs" },
        ]}
      />

      {/* ================= MAIN CONTENT ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          {/* LEFT CONTENT */}
          <article className="min-w-0">
            <SubtleReveal>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#162d34]">
                Statutory Guidelines for Donors in India
              </h2>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#41595f] max-w-[65ch]">
                Get verified answers regarding sperm and egg donation eligibility, the single lifetime donation limit for oocyte donors, mandatory 12-month IRDAI insurance, and full confidentiality under the Assisted Reproductive Technology (Regulation) Act, 2021.
              </p>

              {/* Category Filter Buttons */}
              <div
                role="group"
                aria-label="Filter donor FAQs by category"
                className="mt-8 flex flex-wrap gap-2 pb-5 border-b border-[#1d3840]/12"
              >
                {categoryTabs.map((tab) => {
                  const isActive = activeCategory === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(tab)}
                      className={`focus-ring min-h-[44px] rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#1d3840] text-white"
                          : "bg-[#edf5f2] text-[#162d34] hover:bg-[#1d3840]/10"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </SubtleReveal>

            {/* Accordion Categories */}
            <div className="mt-8 space-y-10">
              {filteredCategories.map((cat, catIdx) => (
                <SubtleReveal key={cat.title} delay={catIdx * 0.04}>
                  <section aria-label={cat.title}>
                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] mb-4">
                      {cat.title}
                    </h3>
                    <AnimatedFaqAccordion
                      items={cat.items}
                      defaultOpenIndex={catIdx === 0 ? 0 : null}
                    />
                  </section>
                </SubtleReveal>
              ))}
            </div>

            {/* Ready to Apply Banner */}
            <SubtleReveal delay={0.08}>
              <div className="mt-12 rounded-2xl bg-[#faf7f0] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    Ready to Check Your Eligibility?
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[65ch]">
                    Complete our confidential pre-screening form under Indian ART guidelines.
                  </p>
                </div>
                <Link
                  href="/inquiry"
                  className="focus-ring shrink-0 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Apply as a Donor</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </SubtleReveal>
          </article>

          {/* RIGHT SIDEBAR */}
          <aside className="min-w-0">
            <div className="lg:sticky lg:top-[128px] space-y-6">
              <div className="rounded-2xl border border-[#1d3840]/12 bg-white p-6">
                <h3 className="font-editorial text-lg font-semibold text-[#162d34] mb-3">
                  Donor Resources
                </h3>
                <ul className="divide-y divide-[#1d3840]/10">
                  {donorResourceLinks.map((item) => (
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

              <div className="rounded-2xl bg-[#1d3840] p-6 text-white">
                <h3 className="font-editorial text-xl font-semibold text-white">
                  Speak With a Donor Coordinator
                </h3>
                <p className="mt-2 text-sm text-white/85 leading-relaxed">
                  Have a specific medical or legal question? Our clinical coordinators provide confidential guidance on ART Act requirements.
                </p>
                <Link
                  href="/inquiry"
                  className="focus-ring mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#e3c582] hover:bg-[#d6b56d] py-2.5 px-4 text-sm font-semibold text-[#162d34] transition-colors"
                >
                  <span>Start Pre-Screening</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <a
                  href="tel:+919667780807"
                  className="focus-ring mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 py-2.5 px-4 text-sm font-semibold text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#e3c582] shrink-0" aria-hidden="true" />
                  <span>+91 96677 80807</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <MobileStickyCta primaryLabel="Apply as a Donor" primaryHref="/inquiry" />
    </div>
  );
}
