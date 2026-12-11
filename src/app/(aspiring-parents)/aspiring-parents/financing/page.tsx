import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Microscope, ShieldCheck, Landmark } from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

export const metadata = {
  title: "Pricing Transparency & Banking Services | Mediyaz ART Bank India",
  description:
    "Transparent pricing for donor sperm and egg banking services under the ART Act 2021. Review itemized screening, storage, insurance, and medical financing options in India.",
};

const FEE_INCLUSIONS = [
  {
    icon: Microscope,
    title: "Clinical, Genetic & Diagnostic Screening",
    description:
      "Every donor sample undergoes exhaustive screening: Hb HPLC electrophoresis for Thalassemia traits, G6PD assays, high-resolution G-band karyotyping (46,XX / 46,XY), and dual-stage serology for HIV-I/II, HBsAg, Anti-HCV, and VDRL/Syphilis at certified NABL laboratories.",
  },
  {
    icon: ShieldCheck,
    title: "Statutory Donor Insurance & 180-Day Quarantine",
    description:
      "For oocyte donation, fees include the statutory 12-month health insurance policy underwritten by an IRDAI-registered insurer as mandated by the ART Act 2021. For donor semen, fees cover the complete 180-day cryogenic quarantine and post-quarantine re-testing protocol before clinical release.",
  },
  {
    icon: Landmark,
    title: "Healthcare Financing & Medical EMI Options in India",
    description:
      "To assist couples throughout their fertility journey, we work alongside reputed Indian healthcare lending partners and registered clinic networks that offer flexible, interest-subsidized EMI assistance for ART procedures and gamete banking services.",
  },
];

const PARENT_RESOURCES = [
  { label: "For Aspiring Parents", href: "/aspiring-parents" },
  {
    label: "Quality & Cryo-Viability",
    href: "/aspiring-parents/assurance-programs",
  },
  { label: "Aspiring Parent FAQs", href: "/aspiring-parents/faqs" },
];

const FinancingPage = () => {
  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      {/* ================= HERO ================= */}
      <EditorialHero
        title="Transparent Pricing & Financial Clarity"
        subtitle="Itemized, statutory-compliant banking fees covering NABL genetic screening, 180-day quarantine, donor insurance, and cryogenic custody."
        imageSrc="/img/home1.webp"
        imageAlt="ART Banking Services & Financial Clarity - Mediyaz ART Bank"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Intending Parents", href: "/aspiring-parents" },
          { label: "Pricing & Financial Clarity" },
        ]}
        anchors={[
          { label: "Compliant Banking Fees", href: "#banking-fees" },
          { label: "Fee Schedule", href: "#fee-schedule" },
          { label: "What Is Included", href: "#included-services" },
        ]}
      />

      {/* ================= MAIN CONTENT ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 items-start">
          {/* LEFT MAIN ARTICLE */}
          <article className="min-w-0">
            <SubtleReveal>
              <div id="banking-fees" className="scroll-mt-32">
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#162d34] text-balance">
                  Clear, Compliant Banking Fees for Intending Parents
                </h2>

                <p className="mt-5 text-[15.5px] sm:text-base leading-relaxed text-[#41595f] max-w-[65ch]">
                  In strict accordance with Sections 38 and 39 of the Assisted
                  Reproductive Technology (Regulation) Act, 2021, the commercial
                  sale or trading of human gametes is prohibited by law in
                  India. At Mediyaz ART Bank, we maintain absolute pricing
                  transparency. Our service fees cover comprehensive clinical
                  screening, advanced NABL genetic and infectious testing,
                  mandatory 6-month semen quarantine, statutory 12-month donor
                  health insurance, and temperature-monitored cryogenic custody.
                </p>
              </div>
            </SubtleReveal>

            {/* In-Content CTA Box */}
            <SubtleReveal delay={0.05}>
              <div
                id="fee-schedule"
                className="scroll-mt-32 mt-10 rounded-2xl border border-[#285b63]/15 bg-[#edf5f2] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6"
              >
                <div className="relative w-full sm:w-44 aspect-[4/3] shrink-0 overflow-hidden rounded-xl bg-[#162d34]">
                  <Image
                    src="/img/aspiring_parent_3.1.webp"
                    alt="Clinical Care Coordinator"
                    fill
                    sizes="(max-width: 640px) 100vw, 176px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    Speak with a Banking Coordinator
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[54ch]">
                    Receive an itemized breakdown of clinical screening fees,
                    donor statutory insurance, cryogenic logistics, and
                    registered clinic delivery.
                  </p>
                  <Link
                    href="/contacts"
                    className="focus-ring mt-5 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Request Fee Schedule</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </SubtleReveal>

            {/* Financing Solutions */}
            <SubtleReveal delay={0.08}>
              <div
                id="included-services"
                className="scroll-mt-32 mt-14 pt-12 border-t border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance">
                  What Is Included in Your Banking Fee
                </h2>

                <div className="mt-7 space-y-5">
                  {FEE_INCLUSIONS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-[#1d3840]/12 bg-white p-6 sm:p-7"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-[#1d3840] text-[#e3c582] flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-editorial text-xl font-semibold text-[#162d34]">
                              {item.title}
                            </h3>
                            <p className="mt-2.5 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[65ch]">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-10 flex flex-wrap gap-3.5">
                  <Link
                    href="/aspiring-parents/donors"
                    className="focus-ring min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <span>View Screening Standards</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contacts"
                    className="focus-ring min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#1d3840]/25 bg-white hover:bg-[#edf5f2] px-6 py-3 text-sm font-semibold text-[#162d34] transition-colors"
                  >
                    Inquire About Banking Fees
                  </Link>
                </div>
              </div>
            </SubtleReveal>
          </article>

          {/* RIGHT STICKY SIDEBAR */}
          <aside className="space-y-7 lg:sticky lg:top-[128px]">
            <div className="overflow-hidden rounded-2xl bg-[#1d3840] text-[#f8f6f1]">
              <div className="relative aspect-[16/10] w-full bg-[#162d34]">
                <Image
                  src="/img/aspiring_parent_3.3.webp"
                  alt="Explore Registered ART Donors"
                  fill
                  sizes="340px"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-editorial text-2xl font-semibold text-[#f8f6f1]">
                  Begin Your Journey
                </h3>
                <p className="mt-2 text-sm text-[#cbe0e3] leading-relaxed">
                  Review non-identifying medical profiles and transparent
                  clinical banking standards.
                </p>
                <Link
                  href="/aspiring-parents/donors"
                  className="mt-5 min-h-[44px] inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#e3c582] hover:bg-[#d6b365] px-5 py-2.5 text-sm font-semibold text-[#162d34] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d3840]"
                >
                  <span>View Donor Profiles</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-[#faf7f0] p-6 border border-[#1d3840]/10">
              <h4 className="font-editorial text-lg font-semibold text-[#162d34]">
                Parent Feedback
              </h4>
              <span
                className="font-editorial block text-4xl leading-none text-[#c53b2c]/70 select-none mt-2 -mb-1"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <blockquote className="text-sm text-[#41595f] leading-relaxed">
                Mediyaz provided complete itemized clarity on all clinical
                screening and quarantine fees from day one. No ambiguities,
                completely professional and compliant with the ART Act.
              </blockquote>
              <p className="mt-4 pt-3.5 border-t border-[#1d3840]/10 text-xs font-semibold text-[#162d34]">
                Intending Couple (New Delhi)
              </p>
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

      <MobileStickyCta
        primaryLabel="Request Fee Schedule"
        primaryHref="/contacts"
      />
    </div>
  );
};

export default FinancingPage;
