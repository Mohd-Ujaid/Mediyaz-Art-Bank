import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HeartPulse, Phone } from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
  AnimatedFaqAccordion,
  type FaqEntry,
} from "@/components/editorial/EditorialPrimitives";

export const metadata = {
  title: "Donor Care, Insurance & Reimbursement | Mediyaz ART Bank India",
  description:
    "Understand statutory 12-month IRDAI health insurance, zero out-of-pocket medical diagnostics, and lawful expense reimbursement under India's ART (Regulation) Act, 2021.",
};

const faqs: FaqEntry[] = [
  {
    question: "Are gametes bought or sold in India?",
    answer:
      "No. Under Sections 38 and 39 of the Assisted Reproductive Technology (Regulation) Act, 2021, the commercial buying, selling, or trading of human sperm and oocytes is strictly prohibited and illegal in India. Gamete donation is a voluntary, altruistic medical contribution to assist individuals and couples facing infertility.",
  },
  {
    question: "What financial provisions and reimbursements are permitted by law?",
    answer:
      "Under Indian regulations, donors receive: (1) Mandatory 12-month health insurance coverage from an IRDAI-registered insurer (for oocyte donors), (2) 100% coverage of all clinical screenings, laboratory tests, and medications, and (3) Lawful reimbursement of actual travel expenses, medical incidentals, and documented loss of wages incurred during donation days.",
  },
  {
    question: "How is the statutory 12-month donor insurance policy structured?",
    answer:
      "In strict compliance with the ART (Regulation) Rules, 2022, a 12-month health insurance policy is underwritten by an IRDAI-approved insurance company for oocyte donors. This provides comprehensive coverage against any unexpected medical complications, hospitalizations, or adverse outcomes directly related to the retrieval procedure.",
  },
  {
    question: "Will I have any out-of-pocket costs for medical or laboratory tests?",
    answer:
      "None. Every consultation, ultrasound scan, genetic carrier screen, infectious disease serology, and clinical procedure is paid in full by Mediyaz ART Bank. Donors never incur any personal medical expenditure.",
  },
];

const donorGuideLinks = [
  { href: "/for-donors", label: "Donor Overview" },
  { href: "/for-donors/become-an-egg-donor", label: "Become an Egg Donor" },
  {
    href: "/for-donors/how-to-donate-eggs",
    label: "Step-by-Step Clinical Timeline",
  },
  { href: "/for-donors/faqs", label: "Donor FAQs" },
];

export default function DonorCompensationPage() {
  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      <EditorialHero
        title="Donor Care, Insurance & Reimbursement"
        subtitle="Altruistic compliance, mandatory 12-month IRDAI health insurance, and lawful expense reimbursement under the ART (Regulation) Act, 2021."
        imageSrc="/img/about-2.webp"
        imageAlt="Donor Care, Insurance & Reimbursement - Mediyaz ART Bank India"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Donors", href: "/for-donors" },
          { label: "Insurance & Reimbursement" },
        ]}
        anchors={[
          { label: "Ethical Compliance", href: "#compliance" },
          { label: "Expense Reimbursement", href: "#reimbursement" },
          { label: "Legal & Financial FAQs", href: "#faqs" },
        ]}
      />

      {/* ================= MAIN CONTENT ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          {/* LEFT CONTENT */}
          <article className="min-w-0">
            <SubtleReveal>
              <div id="compliance" className="scroll-mt-32">
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#162d34]">
                  Ethical Compliance Under the ART Act, 2021
                </h2>

                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#41595f] max-w-[65ch]">
                  At Mediyaz ART Bank, we place donor health, legal transparency, and ethical integrity at the forefront of our operations. In strict adherence to Indian reproductive law, commercial trafficking or trading of gametes is forbidden. Instead, our donor care framework ensures complete medical safety, statutory insurance coverage, and lawful expense reimbursement.
                </p>

                {/* Compensation Highlights Grid */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="rounded-2xl bg-[#edf5f2] p-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#285b63] mb-4">
                      <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-[#162d34] mb-2">
                      12-Month IRDAI Insurance
                    </h3>
                    <p className="text-sm text-[#41595f] leading-relaxed">
                      As mandated under ART Rules 2022, oocyte donors receive an official 12-month health insurance policy from an IRDAI-registered insurer covering medical and retrieval-related contingencies.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#faf7f0] p-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#285b63] mb-4">
                      <HeartPulse className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-[#162d34] mb-2">
                      100% Medical &amp; Diagnostic Coverage
                    </h3>
                    <p className="text-sm text-[#41595f] leading-relaxed">
                      All physician evaluations, pelvic sonograms, NABL laboratory panels, karyotyping, and fertility medications are provided at zero cost to the donor.
                    </p>
                  </div>
                </div>
              </div>
            </SubtleReveal>

            {/* Travel & Expense Reimbursement */}
            <SubtleReveal delay={0.06}>
              <div id="reimbursement" className="mt-14 scroll-mt-32">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-[#162d34]">
                  Lawful Expense &amp; Wage Loss Reimbursement
                </h2>

                <p className="mt-4 text-base leading-relaxed text-[#41595f] max-w-[65ch]">
                  In accordance with statutory Indian guidelines, donors are eligible for reimbursement of actual and necessary expenses incurred during the clinical process. This includes local or inter-city travel to the registered ART clinic, incidental dietary support, and documented compensation for loss of wages resulting from clinic appointments and retrieval day rest.
                </p>
              </div>
            </SubtleReveal>

            {/* In-Page FAQs */}
            <SubtleReveal delay={0.1}>
              <div id="faqs" className="mt-14 scroll-mt-32">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-[#162d34] mb-6">
                  Legal &amp; Financial FAQs
                </h2>

                <AnimatedFaqAccordion items={faqs} defaultOpenIndex={0} />
              </div>
            </SubtleReveal>
          </article>

          {/* RIGHT SIDEBAR */}
          <aside className="min-w-0">
            <div className="lg:sticky lg:top-[128px] space-y-6">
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

              <div className="rounded-2xl bg-[#1d3840] p-6 text-white">
                <h3 className="font-editorial text-xl font-semibold text-white">
                  Questions on ART Act Guidelines?
                </h3>
                <p className="mt-2 text-sm text-white/85 leading-relaxed">
                  Our donor care coordinators are available to answer all questions regarding statutory insurance, screening, and clinical consent.
                </p>
                <Link
                  href="/contacts"
                  className="focus-ring mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#e3c582] hover:bg-[#d6b56d] py-2.5 px-4 text-sm font-semibold text-[#162d34] transition-colors"
                >
                  <span>Contact Coordinator</span>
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
