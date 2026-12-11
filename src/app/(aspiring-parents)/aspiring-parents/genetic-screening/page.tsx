import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Dna,
  Activity,
  FlaskConical,
  Microscope,
} from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

export const metadata = {
  title: "Donor Genetic & Medical Screening | Mediyaz ART Bank India",
  description:
    "Comprehensive genetic screening for sperm and egg donors under the ART Act 2021: Hb HPLC Thalassemia screening, chromosomal karyotyping, G6PD, and infectious disease panels.",
};

const GENETIC_PANELS = [
  {
    icon: FlaskConical,
    title: "Beta-Thalassemia (Hb HPLC)",
    description:
      "High Performance Liquid Chromatography to detect beta-thalassemia traits and abnormal hemoglobin variants (HbE, HbS, HbD).",
  },
  {
    icon: Dna,
    title: "Spinal Muscular Atrophy (SMA)",
    description:
      "SMN1 exon 7 and 8 copy number analysis to screen for carrier mutations responsible for infantile motor neuron disease.",
  },
  {
    icon: Activity,
    title: "G6PD Enzyme Deficiency",
    description:
      "Quantitative assessment of Glucose-6-Phosphate Dehydrogenase activity to avoid hereditary hemolytic vulnerability.",
  },
  {
    icon: Microscope,
    title: "Cystic Fibrosis (CFTR) & Fragile X",
    description:
      "Targeted carrier screening for common CFTR pathogenic mutations and FMR1 premutation repeat expansions.",
  },
];

const PARENT_RESOURCES = [
  { label: "For Aspiring Parents", href: "/aspiring-parents" },
  { label: "Our Donors", href: "/aspiring-parents/donors" },
  {
    label: "Assurance & Quality",
    href: "/aspiring-parents/assurance-programs",
  },
  { label: "Aspiring Parent FAQs", href: "/aspiring-parents/faqs" },
];

const GeneticScreeningPage = () => {
  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      {/* ================= HERO ================= */}
      <EditorialHero
        title="Donor Genetic & Medical Screening"
        subtitle="Multi-tier diagnostic evaluations at NABL-accredited laboratories, calibrated for Indian population genetics under the ART Act, 2021."
        imageSrc="/img/about_4.webp"
        imageAlt="Genetic Screening - Mediyaz ART Bank India"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Intending Parents", href: "/aspiring-parents" },
          { label: "Genetic & Medical Screening" },
        ]}
        anchors={[
          { label: "Genetic Panels", href: "#genetic-panels" },
          { label: "Karyotyping", href: "#karyotyping" },
          { label: "Infectious Serology", href: "#infectious-serology" },
        ]}
      />

      {/* ================= MAIN CONTENT ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 items-start">
          {/* LEFT MAIN ARTICLE */}
          <article className="min-w-0">
            <SubtleReveal>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#162d34] text-balance">
                Advanced Clinical &amp; Genetic Safety in India
              </h2>

              <p className="mt-5 text-[15.5px] sm:text-base leading-relaxed text-[#41595f] max-w-[65ch]">
                At Mediyaz ART Bank, genetic safety is the cornerstone of our
                clinical standards. In accordance with the Assisted Reproductive
                Technology (Regulation) Act, 2021 and ICMR guidelines, every
                prospective sperm and egg donor undergoes multi-tier diagnostic
                evaluations at NABL-accredited laboratories. Our testing
                protocols are specifically calibrated for Indian population
                genetics to ensure the utmost safety for intending parents.
              </p>
            </SubtleReveal>

            {/* In-Content CTA Box */}
            <SubtleReveal delay={0.05}>
              <div className="mt-10 rounded-2xl border border-[#285b63]/15 bg-[#edf5f2] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="relative w-full sm:w-44 aspect-[4/3] shrink-0 overflow-hidden rounded-xl bg-[#162d34]">
                  <Image
                    src="/img/aspiring_parent_1.webp"
                    alt="Clinical Genetic Counseling"
                    fill
                    sizes="(max-width: 640px) 100vw, 176px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    Genetic Matching &amp; Clinic Support
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[54ch]">
                    Our clinical team assists your treating ART specialist by
                    providing non-identifying genetic summary sheets to
                    cross-match carrier status with intending parents.
                  </p>
                  <Link
                    href="/contacts"
                    className="focus-ring mt-5 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Consult Our Medical Team</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </SubtleReveal>

            {/* Primary Genetic Panels */}
            <SubtleReveal delay={0.08}>
              <div
                id="genetic-panels"
                className="scroll-mt-32 mt-14 pt-12 border-t border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance">
                  Population-Specific Genetic &amp; Hematological Panels
                </h2>

                <p className="mt-4 text-[15.5px] sm:text-base leading-relaxed text-[#41595f] max-w-[65ch]">
                  To address monogenic recessive disorders prevalent in the
                  Indian subcontinent, all approved donors are rigorously tested
                  for high-frequency genetic mutations:
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {GENETIC_PANELS.map((panel) => {
                    const Icon = panel.icon;
                    return (
                      <div
                        key={panel.title}
                        className="rounded-2xl border border-[#1d3840]/12 bg-[#faf7f0]/60 p-5 sm:p-6"
                      >
                        <div className="w-9 h-9 rounded-xl bg-[#1d3840] text-[#e3c582] flex items-center justify-center mb-3.5">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <h3 className="font-editorial text-lg font-semibold text-[#162d34]">
                          {panel.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#41595f] leading-relaxed">
                          {panel.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </SubtleReveal>

            {/* Chromosomal Karyotype Analysis */}
            <SubtleReveal delay={0.1}>
              <div
                id="karyotyping"
                className="scroll-mt-32 mt-14 pt-12 border-t border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance">
                  Chromosomal Karyotyping (G-Banding)
                </h2>

                <p className="mt-4 text-[15.5px] sm:text-base leading-relaxed text-[#41595f] max-w-[65ch]">
                  Peripheral blood cytogenetic karyotyping (550+ band
                  resolution) is performed for all donors: 46,XX for female egg
                  donors and 46,XY for male sperm donors. This confirms normal
                  chromosome complement and structure, ruling out balanced
                  reciprocal or Robertsonian translocations, pericentric
                  inversions, or mosaicisms that could cause implantation
                  failure or congenital anomalies.
                </p>
              </div>
            </SubtleReveal>

            {/* Mandatory Infectious Disease Quarantine */}
            <SubtleReveal delay={0.12}>
              <div
                id="infectious-serology"
                className="scroll-mt-32 mt-14 pt-12 border-t border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance">
                  Infectious Disease Serology &amp; Semen Quarantine
                </h2>

                <p className="mt-4 text-[15.5px] sm:text-base leading-relaxed text-[#41595f] max-w-[65ch]">
                  In accordance with national safety directives, all gamete
                  donors undergo dual-phase serological testing for HIV-I &amp;
                  II, Hepatitis B Surface Antigen (HBsAg), Hepatitis C Virus
                  (Anti-HCV), and Syphilis (VDRL/RPR). Semen samples are
                  cryopreserved and placed into a mandatory 180-day quarantine
                  period, releasing for clinical use only after the donor tests
                  negative in repeat serology at the conclusion of the
                  quarantine.
                </p>

                <div className="mt-10 flex flex-wrap gap-3.5">
                  <Link
                    href="/aspiring-parents/donors"
                    className="focus-ring min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Explore Donor Screening</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contacts"
                    className="focus-ring min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#1d3840]/25 bg-white hover:bg-[#edf5f2] px-6 py-3 text-sm font-semibold text-[#162d34] transition-colors"
                  >
                    Speak with a Medical Coordinator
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
                  src="/img/aspiring_parent_2.webp"
                  alt="Screening Support Mediyaz ART Bank"
                  fill
                  sizes="340px"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-editorial text-2xl font-semibold text-[#f8f6f1]">
                  Clinical Requisitions
                </h3>
                <p className="mt-2 text-sm text-[#cbe0e3] leading-relaxed">
                  Review complete genetic panel summaries through your
                  registered treating ART clinic.
                </p>
                <Link
                  href="/contacts"
                  className="mt-5 min-h-[44px] inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#e3c582] hover:bg-[#d6b365] px-5 py-2.5 text-sm font-semibold text-[#162d34] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d3840]"
                >
                  <span>Contact Support</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-[#faf7f0] p-6 border border-[#1d3840]/10">
              <h4 className="font-editorial text-lg font-semibold text-[#162d34]">
                Clinical Trust
              </h4>
              <span
                className="font-editorial block text-4xl leading-none text-[#c53b2c]/70 select-none mt-2 -mb-1"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <blockquote className="text-sm text-[#41595f] leading-relaxed">
                Mediyaz ART Bank&apos;s thorough HPLC Thalassemia profiling and
                karyotype verification made our embryology team completely
                confident in requisitioning donor samples.
              </blockquote>
              <p className="mt-4 pt-3.5 border-t border-[#1d3840]/10 text-xs font-semibold text-[#162d34]">
                Senior ART Clinic Specialist (Delhi NCR)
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
        primaryLabel="Consult Medical Team"
        primaryHref="/contacts"
      />
    </div>
  );
};

export default GeneticScreeningPage;
