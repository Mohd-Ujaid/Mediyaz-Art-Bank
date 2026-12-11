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
  title: "Become a Sperm or Egg Donor | Mediyaz ART Bank India",
  description:
    "Learn about voluntary sperm and egg donation in India under the ART Act 2021. Explore eligibility criteria, statutory insurance coverage, screening, and legal guidelines.",
};

const carePillars = [
  {
    number: "01",
    title: "Statutory Donor Anonymity (Sections 27 & 28)",
    description:
      "The Assisted Reproductive Technology (Regulation) Act, 2021 mandates absolute donor privacy. Intending parents and resulting children have no legal right to access your personal identifying records, nor do donors have parental obligations or liabilities towards the child.",
  },
  {
    number: "02",
    title: "100% Free Health & Genetic Diagnostics",
    description:
      "All prospective donors receive an exhaustive clinical checkup at zero personal expense, including CBC, pelvic sonography (for egg donors), semen parameters (for sperm donors), Thalassemia HPLC, and infectious disease screenings at accredited NABL laboratories.",
  },
  {
    number: "03",
    title: "Transparent Legal & Expense Compliance",
    description:
      "Under Sections 38 and 39 of the ART Act 2021, commercial sale or purchase of gametes is strictly illegal in India. Donors participate altruistically. Permissible reimbursements cover actual travel expenses, medical incidentals, loss of wages, and mandatory health insurance premiums.",
    link: {
      href: "/for-donors/donor-compensation",
      label: "Learn more about insurance & expense reimbursement",
    },
  },
  {
    number: "04",
    title: "Dedicated Medical & Psychological Counseling",
    description:
      "Donors receive structured psychological counseling and informed consent guidance before proceeding, ensuring you fully understand every medical step, legal implication, and clinical timeline.",
  },
];

const donorGuideLinks = [
  { href: "/for-donors/become-an-egg-donor", label: "Become an Egg Donor" },
  { href: "/for-donors/become-a-sperm-donor", label: "Become a Sperm Donor" },
  { href: "/for-donors/how-to-donate-eggs", label: "Clinical Donation Timeline" },
  {
    href: "/for-donors/donor-compensation",
    label: "Insurance & Expense Reimbursement",
  },
  { href: "/for-donors/faqs", label: "Donor FAQs" },
];

export default function ForDonorsPage() {
  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      <EditorialHero
        title="For Prospective Donors"
        subtitle="Voluntary gamete donation in India governed by the Assisted Reproductive Technology (Regulation) Act, 2021 — with full medical safety, statutory confidentiality, and insurance protection."
        imageSrc="/img/find_donor_1.webp"
        imageAlt="Gamete Donation in India - Mediyaz ART Bank"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Donors" },
        ]}
        anchors={[
          { label: "Overview", href: "#overview" },
          { label: "Donation Pathways", href: "#pathways" },
          { label: "Donor Care Pillars", href: "#care-pillars" },
        ]}
      />

      {/* ================= MAIN CONTENT (SIDEBAR LAYOUT) ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          {/* LEFT MAIN ARTICLE */}
          <article className="min-w-0">
            <SubtleReveal>
              <div id="overview" className="scroll-mt-32">
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.02em] text-[#162d34]">
                  Voluntary Gamete Donation in India
                </h2>

                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#41595f] max-w-[65ch]">
                  Gamete donation is a profound altruistic act that helps couples and women overcome fertility hurdles to achieve the dream of parenthood. At Mediyaz ART Bank, our donation programs operate in rigorous compliance with the Assisted Reproductive Technology (Regulation) Act, 2021 and ART Rules. We ensure world-class clinical care, statutory confidentiality, full medical safety, and insurance protection for every voluntary donor.
                </p>
              </div>
            </SubtleReveal>

            {/* In-Content CTA Box */}
            <SubtleReveal delay={0.05}>
              <div className="mt-8 overflow-hidden rounded-2xl bg-[#faf7f0] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
                <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-[#edf5f2]">
                  <Image
                    src="/img/about_4.webp"
                    alt="Start Donor Application"
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
                <div className="text-center sm:text-left flex-1">
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    Check Your Eligibility
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[65ch]">
                    Learn whether you qualify under the statutory age, medical, and marital criteria established by Indian law.
                  </p>
                  <Link
                    href="/register"
                    className="focus-ring mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Apply as a Donor</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </SubtleReveal>

            {/* Donor Programs Overview */}
            <SubtleReveal delay={0.08}>
              <div id="pathways" className="mt-14 scroll-mt-32">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-[#162d34]">
                  Egg &amp; Sperm Donation Pathways
                </h2>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Egg Donation Card */}
                  <div className="rounded-2xl border border-[#1d3840]/12 bg-white p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <h3 className="font-editorial text-xl font-semibold text-[#162d34] mb-3">
                        Egg (Oocyte) Donation
                      </h3>
                      <ul className="text-sm text-[#41595f] space-y-2.5 leading-relaxed">
                        <li>
                          <strong className="text-[#162d34]">Eligibility:</strong> Ever-married female aged 23 to 35 years with at least one living child (aged 3+ years).
                        </li>
                        <li>
                          <strong className="text-[#162d34]">Single Lifetime Limit:</strong> Under Indian law, an oocyte donor can donate only once in her lifetime.
                        </li>
                        <li>
                          <strong className="text-[#162d34]">Statutory Insurance:</strong> Mandatory 12-month IRDAI-approved health insurance policy provided for donor protection.
                        </li>
                        <li>
                          <strong className="text-[#162d34]">Allocation:</strong> Max 7 oocytes per commissioning couple or woman.
                        </li>
                      </ul>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#1d3840]/10">
                      <Link
                        href="/for-donors/become-an-egg-donor"
                        className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1d3840] hover:bg-[#162d34] text-white text-sm font-semibold py-2.5 px-5 transition-colors"
                      >
                        <span>Become an Egg Donor</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* Sperm Donation Card */}
                  <div className="rounded-2xl border border-[#1d3840]/12 bg-white p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <h3 className="font-editorial text-xl font-semibold text-[#162d34] mb-3">
                        Sperm Donation
                      </h3>
                      <ul className="text-sm text-[#41595f] space-y-2.5 leading-relaxed">
                        <li>
                          <strong className="text-[#162d34]">Eligibility:</strong> Healthy male aged 21 to 55 years.
                        </li>
                        <li>
                          <strong className="text-[#162d34]">Screening:</strong> Semen analysis, Hb HPLC Thalassemia screening, karyotyping (46,XY), dual serology (HIV, HBsAg, HCV, VDRL).
                        </li>
                        <li>
                          <strong className="text-[#162d34]">Quarantine:</strong> Mandatory 180-day cryo-quarantine with post-quarantine repeat infectious disease clearance.
                        </li>
                        <li>
                          <strong className="text-[#162d34]">Single Couple Limit:</strong> Gametes are allocated to a single commissioning couple or individual only.
                        </li>
                      </ul>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#1d3840]/10">
                      <Link
                        href="/for-donors/become-a-sperm-donor"
                        className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1d3840] hover:bg-[#162d34] text-white text-sm font-semibold py-2.5 px-5 transition-colors"
                      >
                        <span>Become a Sperm Donor</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SubtleReveal>

            {/* Key Pillars of Donor Care */}
            <SubtleReveal delay={0.1}>
              <div id="care-pillars" className="mt-14 scroll-mt-32">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-[#162d34]">
                  Key Pillars of Our Donor Care Program
                </h2>

                <div className="mt-6 space-y-5">
                  {carePillars.map((pillar) => (
                    <div
                      key={pillar.number}
                      className="rounded-2xl border border-[#1d3840]/12 bg-white p-6"
                    >
                      <div className="flex items-start gap-4">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf5f2] text-sm font-semibold text-[#1d3840] tabular-nums">
                          {pillar.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-editorial text-xl font-semibold text-[#162d34] mb-2">
                            {pillar.title}
                          </h3>
                          <p className="text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[65ch]">
                            {pillar.description}
                          </p>
                          {pillar.link && (
                            <Link
                              href={pillar.link.href}
                              className="focus-ring mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#c53b2c] hover:text-[#a82f22] transition-colors rounded-sm"
                            >
                              <span>{pillar.link.label}</span>
                              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-3.5">
                  <Link
                    href="/register"
                    className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-7 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Apply as a Donor</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/for-donors/faqs"
                    className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#285b63]/30 bg-white hover:bg-[#edf5f2] px-7 py-3 text-sm font-semibold text-[#162d34] transition-colors"
                  >
                    <span>Read Donor FAQs</span>
                  </Link>
                </div>
              </div>
            </SubtleReveal>
          </article>

          {/* RIGHT SIDEBAR */}
          <aside className="min-w-0">
            <div className="lg:sticky lg:top-[128px] space-y-6">
              {/* Get Started Card */}
              <div className="overflow-hidden rounded-2xl border border-[#1d3840]/12 bg-white">
                <div className="relative h-44 w-full bg-[#1d3840]">
                  <Image
                    src="/img/about-2.webp"
                    alt="Apply as a Voluntary Donor"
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
                    Start your confidential pre-screening application under the ART (Regulation) Act, 2021.
                  </p>
                  <Link
                    href="/register"
                    className="focus-ring mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] py-2.5 px-4 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Start Donor Application</span>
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

              {/* Testimonial Card */}
              <div className="rounded-2xl bg-[#edf5f2] p-6">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-5 h-5 text-[#285b63] shrink-0" aria-hidden="true" />
                  <h3 className="font-editorial text-lg font-semibold text-[#162d34]">
                    Donor Experience
                  </h3>
                </div>
                <blockquote className="text-sm italic text-[#41595f] leading-relaxed">
                  &ldquo;The clinical care team at Mediyaz explained every aspect of the ART Act, completed all health checks, and arranged my insurance with complete respect and dignity.&rdquo;
                </blockquote>
                <p className="mt-4 text-xs font-semibold text-[#1d3840]">
                  — Registered Altruistic Donor (India)
                </p>
              </div>

              {/* Quick Links */}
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

      <MobileStickyCta primaryLabel="Apply as a Donor" primaryHref="/register" />
    </div>
  );
}
