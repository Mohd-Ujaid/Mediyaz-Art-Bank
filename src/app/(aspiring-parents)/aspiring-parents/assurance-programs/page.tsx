import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Snowflake,
  ShieldCheck,
  Thermometer,
  RefreshCw,
} from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

export const metadata = {
  title: "Quality & Cryo-Viability Assurance | Mediyaz ART Bank India",
  description:
    "Learn about Mediyaz ART Bank's clinical quality standards, cryopreservation protocols, and laboratory assurance for donor gametes in India under the ART Act, 2021.",
};

const QUALITY_PILLARS = [
  {
    number: "01",
    icon: Snowflake,
    title: "Validated Cryopreservation & Vitrification",
    description:
      "All oocytes are vitrified using standardized closed-carrier vitrification systems to prevent ice-crystal formation and ensure high post-thaw survival. Semen samples undergo controlled-rate cryopreservation with proven cryoprotectants evaluated according to WHO laboratory benchmarks.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Mandatory 6-Month Semen Quarantine",
    description:
      "In strict adherence to Indian ART guidelines, donor semen is maintained in liquid nitrogen quarantine for a full 180 days. Samples are released to registered clinics only after the donor tests non-reactive on repeat serology for HIV, Hepatitis B, Hepatitis C, and Syphilis.",
  },
  {
    number: "03",
    icon: Thermometer,
    title: "Data-Logged Cold-Chain Transport",
    description:
      "Samples are transported directly to your registered fertility clinic in certified dry vapor liquid nitrogen shippers maintaining stable temperatures below -150°C. Shipments are monitored with calibrated electronic temperature loggers to verify unbroken cold-chain integrity upon delivery.",
  },
  {
    number: "04",
    icon: RefreshCw,
    title: "Laboratory Replacement Protocol",
    description:
      "In the rare event that donor gametes fail to meet defined post-thaw survival benchmarks due to documented transport anomalies, Mediyaz ART Bank coordinates with your treating clinic to supply replacement screened gametes under our clinical replacement policy without additional banking service charges.",
  },
];

const PARENT_RESOURCES = [
  { label: "For Intending Parents", href: "/aspiring-parents" },
  { label: "Our Donors & Screening", href: "/aspiring-parents/donors" },
  { label: "Pricing & Financial Guidance", href: "/aspiring-parents/financing" },
  { label: "Intending Parent FAQs", href: "/aspiring-parents/faqs" },
];

const AssuranceProgramsPage = () => {
  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      {/* ================= HERO ================= */}
      <EditorialHero
        title="Clinical Assurance"
        subtitle="Stringent laboratory quality assurance, validated cryopreservation protocols, and continuous cold-chain governance for donor gametes in India."
        imageSrc="/img/aspiring_parent_2.webp"
        imageAlt="Clinical Assurance - Mediyaz ART Bank"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Intending Parents", href: "/aspiring-parents" },
          { label: "Clinical Assurance" },
        ]}
        anchors={[
          { label: "Quality Standards", href: "#quality-standards" },
          { label: "Clinical Coordination", href: "#clinical-coordination" },
          { label: "Four Pillars", href: "#four-pillars" },
        ]}
      />

      {/* ================= MAIN CONTENT ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 items-start">
          {/* LEFT MAIN ARTICLE */}
          <article className="min-w-0">
            <SubtleReveal>
              <div id="quality-standards" className="scroll-mt-32">
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#162d34] text-balance">
                  Quality Assurance &amp; Cryo-Viability Standards
                </h2>

                <p className="mt-5 text-[15.5px] sm:text-base leading-relaxed text-[#41595f] max-w-[65ch]">
                  Assisted reproduction represents both an emotional and financial
                  commitment for intending parents. While biological processes
                  such as fertilization and pregnancy can never be ethically
                  guaranteed by any responsible medical institution, Mediyaz ART
                  Bank provides stringent{" "}
                  <strong className="font-semibold text-[#162d34]">
                    laboratory quality assurance
                  </strong>
                  , validated cryopreservation protocols, and continuous
                  cold-chain governance in compliance with the{" "}
                  <strong className="font-semibold text-[#162d34]">
                    Assisted Reproductive Technology (Regulation) Act, 2021
                  </strong>
                  .
                </p>
              </div>
            </SubtleReveal>

            {/* In-Content CTA Box */}
            <SubtleReveal delay={0.05}>
              <div
                id="clinical-coordination"
                className="scroll-mt-32 mt-10 rounded-2xl border border-[#285b63]/15 bg-[#edf5f2] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6"
              >
                <div className="relative w-full sm:w-44 aspect-[4/3] shrink-0 overflow-hidden rounded-xl bg-[#162d34]">
                  <Image
                    src="/img/aspiring_parent_3.3.webp"
                    alt="Assurance Consultation"
                    fill
                    sizes="(max-width: 640px) 100vw, 176px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    Laboratory Standards Guidance
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[54ch]">
                    Our clinical coordinators work with your treating
                    embryologist to ensure seamless thaw protocols and sample
                    documentation.
                  </p>
                  <Link
                    href="/contacts"
                    className="focus-ring mt-5 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Consult Our Clinical Team</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </SubtleReveal>

            {/* Quality Standards */}
            <SubtleReveal delay={0.08}>
              <div
                id="four-pillars"
                className="scroll-mt-32 mt-14 pt-12 border-t border-[#1d3840]/12"
              >
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance">
                  Our Four Pillars of Quality Assurance
                </h2>

                <div className="mt-7 space-y-5">
                  {QUALITY_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <div
                        key={pillar.number}
                        className="rounded-2xl border border-[#1d3840]/12 bg-white p-6 sm:p-7"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-[#1d3840] text-[#e3c582] flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline gap-2.5">
                              <span className="tabular-nums text-sm font-semibold text-[#285b63]">
                                {pillar.number}
                              </span>
                              <h3 className="font-editorial text-xl font-semibold text-[#162d34]">
                                {pillar.title}
                              </h3>
                            </div>
                            <p className="mt-2.5 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[65ch]">
                              {pillar.description}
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
                    <span>Explore Donor Screening</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/aspiring-parents/financing"
                    className="focus-ring min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#1d3840]/25 bg-white hover:bg-[#edf5f2] px-6 py-3 text-sm font-semibold text-[#162d34] transition-colors"
                  >
                    View Financial Guidance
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
                  src="/img/aspiring_parent_3.1.webp"
                  alt="Quality Standards"
                  fill
                  sizes="340px"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-editorial text-2xl font-semibold text-[#f8f6f1]">
                  Quality Standards
                </h3>
                <p className="mt-2 text-sm text-[#cbe0e3] leading-relaxed">
                  Every donor gamete sample adheres to national regulatory and
                  embryological cryo-preservation benchmarks.
                </p>
                <Link
                  href="/aspiring-parents/donors"
                  className="mt-5 min-h-[44px] inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#e3c582] hover:bg-[#d6b365] px-5 py-2.5 text-sm font-semibold text-[#162d34] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d3840]"
                >
                  <span>View Donor Protocols</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-[#faf7f0] p-6 border border-[#1d3840]/10">
              <h4 className="font-editorial text-lg font-semibold text-[#162d34]">
                Embryology Coordination
              </h4>
              <span
                className="font-editorial block text-4xl leading-none text-[#c53b2c]/70 select-none mt-2 -mb-1"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <blockquote className="text-sm text-[#41595f] leading-relaxed">
                The temperature logs and thaw documentation provided by Mediyaz
                ART Bank made lab integration effortless for our clinical team.
              </blockquote>
              <p className="mt-4 pt-3.5 border-t border-[#1d3840]/10 text-xs font-semibold text-[#162d34]">
                Senior Embryologist, Partner IVF Center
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
        primaryLabel="Consult Clinical Team"
        primaryHref="/contacts"
      />
    </div>
  );
};

export default AssuranceProgramsPage;
