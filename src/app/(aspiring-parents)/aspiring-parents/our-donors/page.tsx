import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Playfair_Display, DM_Sans } from "next/font/google";
import {
  ShieldCheck,
  Phone,
  ArrowRight,
  Lock,
  FileText,
  Landmark,
  ChevronRight,
  Stethoscope,
} from "lucide-react";
import {
  ScreeningPipelineExplorer,
  RegionalHeritageExplorer,
  MobileDonorActionBar,
} from "./OurDonorsInteractive";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  title: "Our Donors | Egg & Sperm Donor Screening | Mediyaz ART Bank India",
  description:
    "Choosing your donor is one of the most important decisions you will ever make. Discover our rigorous donor screening, 3-generation medical pedigree assessment, genetic karyotyping, and statutory ART Act 2021 compliance.",
};

const ANONYMITY_PROTECTIONS = [
  {
    icon: Lock,
    title: "Perpetual Legal Anonymity (Section 28)",
    detail:
      "The ART Bank and clinic are strictly prohibited by Indian law from divulging the personal name, photograph, address, or contact details of the donor to the intending parents or resulting child. Likewise, the identity of the recipient family is never disclosed to the donor, ensuring complete mutual privacy.",
  },
  {
    icon: FileText,
    title: "Comprehensive Non-Identifying Profile Access",
    detail:
      "Intending parents have full access to non-identifying phenotypic and clinical data, including height, blood group, eye color, skin complexion, hair texture, educational qualifications, occupational field, aptitudes, and complete 3-generation medical pedigrees.",
  },
  {
    icon: Landmark,
    title: "Central Registry Tracking (Section 27)",
    detail:
      "All donations are systematically logged in the National ART and Surrogacy Registry to enforce single-lifetime donation limits, biometric deduplication, and full regulatory transparency.",
  },
];

const PARENT_RESOURCES = [
  { label: "For Aspiring Parents", href: "/aspiring-parents" },
  { label: "Find a Donor", href: "/donors" },
  { label: "Assurance & Quality", href: "/aspiring-parents/assurance-programs" },
  { label: "Financing Options", href: "/aspiring-parents/financing" },
  { label: "Genetic Screening", href: "/aspiring-parents/genetic-screening" },
  { label: "Aspiring Parent FAQs", href: "/aspiring-parents/faqs" },
  { label: "Requisition a Donor", href: "/donor-request" },
];

const SECTION_ANCHORS = [
  { label: "Screening Pipeline", href: "#screening" },
  { label: "Clinic Coordination", href: "#clinician" },
  { label: "Legal Anonymity", href: "#anonymity" },
  { label: "Heritage & Traits", href: "#heritage" },
];

export default function OurDonorsEditorialPage() {
  return (
    <div className={`${dmSans.className} w-full bg-white text-[#162d34] pb-20 lg:pb-0`}>

      {/* ================= EDITORIAL HERO ================= */}
      <section className="relative w-full overflow-hidden bg-[#faf7f0] border-b border-[#1d3840]/10">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/img/aspiring-parent.webp"
            alt="Our Donors - Mediyaz ART Bank"
            fill
            priority
            quality={80}
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f0]/95 via-[#faf7f0]/86 to-[#faf7f0]/80 md:bg-gradient-to-r md:from-[#faf7f0]/96 md:via-[#faf7f0]/86 md:to-[#faf7f0]/28" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#536c72]">
              <li>
                <Link
                  href="/"
                  className="focus-ring hover:text-[#162d34] transition-colors rounded-sm"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li>
                <Link
                  href="/aspiring-parents"
                  className="focus-ring hover:text-[#162d34] transition-colors rounded-sm"
                >
                  For Intending Parents
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li aria-current="page" className="text-[#162d34] font-semibold">
                Our Donors
              </li>
            </ol>
          </nav>

          {/* Statutory Badge */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#285b63]/20 text-[#1d3840] text-xs font-semibold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-[#285b63] shrink-0" aria-hidden="true" />
              Assisted Reproductive Technology (Regulation) Act, 2021 Registered
            </span>
          </div>

          <h1
            className={`${playfair.className} text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] tracking-[-0.025em] text-[#162d34] max-w-3xl text-balance`}
          >
            Our Donors
          </h1>

          <p className="mt-4 text-[#375157] text-base sm:text-lg leading-relaxed max-w-[60ch]">
            Every sperm and oocyte donor undergoes 3-generation pedigree evaluation, 550-band
            karyotyping, Hemoglobin HPLC screening, and mandatory 180-day cryo-quarantine under
            Indian law.
          </p>

          {/* Quick Jump Anchors (Desktop & Mobile) */}
          <nav
            aria-label="Page sections"
            className="mt-7 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {SECTION_ANCHORS.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="focus-ring shrink-0 min-h-[38px] inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white border border-[#1d3840]/12 text-xs font-semibold text-[#162d34] hover:text-[#c53b2c] transition-colors"
              >
                {anchor.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ================= MAIN CONTENT (EDITORIAL + STICKY SIDEBAR) ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 items-start">
          {/* ================= LEFT MAIN ARTICLE ================= */}
          <article className="min-w-0">
            {/* Section 1: Finding a Donor */}
            <div>
              <h2
                className={`${playfair.className} text-3xl sm:text-4xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#162d34] text-balance`}
              >
                Finding a Donor (Sperm &amp; Oocyte)
              </h2>

              <p className="mt-5 text-[#41595f] text-[15.5px] sm:text-base leading-relaxed max-w-[65ch]">
                We&apos;ve helped thousands of people build their families through innovative
                cryotechnology, rigorous medical screening, and world-class reproductive care. With
                India&apos;s most diverse, verified registry of donor gametes, Mediyaz ART Bank has
                an ethical donor match for every aspiring parent.
              </p>

              <p className="mt-4 text-[#41595f] text-[15.5px] sm:text-base leading-relaxed max-w-[65ch]">
                We make the journey of choosing a donor transparent and reassuring by screening all
                of our donors to ensure they are physically and mentally healthy, have verified
                reproductive fitness, and represent a broad array of Indian regional, cultural, and
                phenotypic diversity. Our screening protocols strictly fulfill and exceed the
                statutory donor-screening standards mandated under the{" "}
                <strong className="font-semibold text-[#162d34]">
                  Assisted Reproductive Technology (Regulation) Act, 2021
                </strong>{" "}
                and National ART Registry guidelines.
              </p>
            </div>

            {/* In-Content Donor Catalog Panel */}
            <div className="mt-9 rounded-2xl bg-[#edf5f2] p-6 sm:p-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
              <figure className="relative w-full h-44 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-white">
                <Image
                  src="/img/aspiring_parent_3.3.webp"
                  alt="Search Our Donors Database"
                  fill
                  sizes="(max-width: 640px) 100vw, 128px"
                  className="object-cover"
                />
              </figure>
              <div className="flex-1 text-left">
                <h3
                  className={`${playfair.className} text-2xl font-semibold text-[#162d34] leading-snug`}
                >
                  Explore Verified Donor Profiles
                </h3>
                <p className="mt-2 text-sm text-[#41595f] leading-relaxed max-w-[52ch]">
                  Search our diverse database of rigorously screened donors to find the best fit for
                  your family.
                </p>
                <Link
                  href="/donors"
                  className="focus-ring mt-5 min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>Find a Donor</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Section 2: Interactive 4-Stage Screening Pipeline */}
            <section id="screening" className="mt-16 pt-12 border-t border-[#1d3840]/12 scroll-mt-32">
              <h2
                className={`${playfair.className} text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance`}
              >
                Donor Assessment &amp; Rigorous Screening
              </h2>

              <p className="mt-4 text-[#41595f] text-[15.5px] sm:text-base leading-relaxed max-w-[65ch]">
                Explore each stage of our four-part medical, genetic, and quarantine clearance
                protocol conducted by registered reproductive specialists before any gamete is
                approved for clinical allocation.
              </p>

              <ScreeningPipelineExplorer displayFontClass={playfair.className} />
            </section>

            {/* Section 3: Include Your Clinician */}
            <section id="clinician" className="mt-16 pt-12 border-t border-[#1d3840]/12 scroll-mt-32">
              <h2
                className={`${playfair.className} text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance`}
              >
                Include Your Clinician
              </h2>

              <div className="mt-4 space-y-4 text-[#41595f] text-[15.5px] sm:text-base leading-relaxed max-w-[65ch]">
                <p>
                  We recommend that all our aspiring parents discuss their selected donor&apos;s
                  genetic and health report with their treating reproductive endocrinologist or
                  fertility provider, who may advise reviewing and cross-referencing donor genetic
                  results with those of the intended parents or partner.
                </p>
                <p>
                  Our clinical coordinators and match desk are always available to transmit
                  certified medical sheets directly to your treating ART clinic&apos;s embryology
                  laboratory. As an aspiring parent, you also have the ability to request customized
                  carrier screening panels if recommended by your fertility specialist.
                </p>
              </div>

              <div className="mt-6 rounded-2xl bg-[#faf7f0] border border-[#1d3840]/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <span className="w-10 h-10 rounded-xl bg-[#1d3840] text-[#e3c582] flex items-center justify-center shrink-0">
                  <Stethoscope className="w-5 h-5" aria-hidden="true" />
                </span>
                <p className="text-sm text-[#41595f] leading-relaxed">
                  Have questions about Mediyaz ART Bank&apos;s genetic testing or clinic allocation
                  coordination? Speak with your doctor or{" "}
                  <Link
                    href="/contacts"
                    className="focus-ring text-[#162d34] font-semibold underline underline-offset-4 decoration-[#1d3840]/35 hover:text-[#c53b2c] hover:decoration-[#c53b2c] transition-colors rounded-sm"
                  >
                    contact Mediyaz ART Bank
                  </Link>{" "}
                  at{" "}
                  <a
                    href="tel:+919667780807"
                    className="focus-ring font-semibold text-[#162d34] tabular-nums hover:text-[#c53b2c] transition-colors rounded-sm whitespace-nowrap"
                  >
                    +91 96677 80807
                  </a>
                  .
                </p>
              </div>
            </section>

            {/* Section 4: Donor Identity & Statutory Legal Protections */}
            <section id="anonymity" className="mt-16 pt-12 border-t border-[#1d3840]/12 scroll-mt-32">
              <h2
                className={`${playfair.className} text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance`}
              >
                Donor Identity &amp; Statutory Legal Protections
              </h2>

              <p className="mt-4 text-[#41595f] text-[15.5px] sm:text-base leading-relaxed max-w-[65ch]">
                In accordance with Section 27 and Section 28 of the{" "}
                <strong className="font-semibold text-[#162d34]">
                  Assisted Reproductive Technology (Regulation) Act, 2021
                </strong>
                , gamete donation in India operates under strict statutory non-identifying
                protections:
              </p>

              <ul className="mt-7 divide-y divide-[#1d3840]/12 border-y border-[#1d3840]/12">
                {ANONYMITY_PROTECTIONS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="py-6 flex items-start gap-4 list-none">
                      <span className="w-9 h-9 rounded-lg bg-[#1d3840] text-[#e3c582] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-[#162d34]">{item.title}</h3>
                        <p className="mt-1.5 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[62ch]">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Section 5: Ethnic, Cultural & Specialized Donor Traits */}
            <section id="heritage" className="mt-16 pt-12 border-t border-[#1d3840]/12 scroll-mt-32">
              <h2
                className={`${playfair.className} text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance`}
              >
                Ethnic Heritage &amp; Specialized Donor Characteristics
              </h2>

              <p className="mt-4 text-[#41595f] text-[15.5px] sm:text-base leading-relaxed max-w-[65ch]">
                Cultural heritage and personal attributes play a meaningful role in many
                families&apos; donor journey. Explore our pan-India regional representation and
                detailed non-identifying trait matching below:
              </p>

              <RegionalHeritageExplorer />
            </section>

            {/* Bottom Actions Bar */}
            <div className="mt-12 pt-8 border-t border-[#1d3840]/12 flex flex-wrap gap-3.5">
              <Link
                href="/donors"
                className="focus-ring min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                <span>Browse Our Donors Catalog</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/contacts"
                className="focus-ring min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#1d3840]/25 bg-white hover:bg-[#edf5f2] px-6 py-3 text-sm font-semibold text-[#162d34] transition-colors"
              >
                Consult Our Medical Team
              </Link>
            </div>
          </article>

          {/* ================= RIGHT STICKY SIDEBAR ================= */}
          <aside className="space-y-7 lg:sticky lg:top-[128px]">
            {/* Verified Catalog Card */}
            <div className="overflow-hidden rounded-2xl bg-[#1d3840] text-[#f8f6f1]">
              <div className="relative aspect-[16/10] w-full bg-[#162d34]">
                <Image
                  src="/img/aspiring_parent_3.1.webp"
                  alt="Find Your Donor"
                  fill
                  sizes="340px"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className={`${playfair.className} text-2xl font-semibold text-[#f8f6f1]`}>
                  Get Started
                </h3>
                <p className="mt-2 text-sm text-[#cbe0e3] leading-relaxed">
                  Search our diverse database of rigorously screened donors to find the best fit for
                  your family.
                </p>
                <Link
                  href="/donors"
                  className="mt-5 min-h-[44px] inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#e3c582] hover:bg-[#d6b365] px-5 py-2.5 text-sm font-semibold text-[#162d34] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d3840]"
                >
                  <span>Find a Donor</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Patient Story Quote */}
            <div className="rounded-2xl bg-[#faf7f0] p-6 border border-[#1d3840]/10">
              <span
                className={`${playfair.className} block text-4xl leading-none text-[#c53b2c]/70 select-none -mb-1`}
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <blockquote className="text-sm text-[#2c444a] leading-relaxed">
                Mediyaz ART Bank had multiple donors that matched our criteria. Having full
                Thalassemia HPLC and karyotype reports gave our doctor and us total confidence.
              </blockquote>
              <div className="mt-4 pt-3.5 border-t border-[#1d3840]/10 flex items-center gap-3">
                <figure className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-[#edf5f2]">
                  <Image
                    src="/img/t1.webp"
                    alt="Aspiring Parent Story"
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </figure>
                <p className="text-xs font-semibold text-[#162d34]">
                  Anonymous Aspiring Parent, Delhi NCR
                </p>
              </div>
            </div>

            {/* Parent Resources Directory */}
            <nav
              aria-label="Parent Resources"
              className="rounded-2xl bg-white p-6 border border-[#1d3840]/12"
            >
              <h3 className={`${playfair.className} text-xl font-semibold text-[#162d34] mb-4`}>
                Parent Resources
              </h3>
              <ul className="divide-y divide-[#1d3840]/10">
                {PARENT_RESOURCES.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="focus-ring group flex items-center justify-between gap-2 py-2.5 text-sm font-medium text-[#2c444a] hover:text-[#c53b2c] transition-colors rounded-sm"
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#536c72] group-hover:text-[#c53b2c] group-hover:translate-x-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Clinical Match Desk */}
            <div className="rounded-2xl bg-[#edf5f2] p-6 border border-[#1d3840]/10">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#162d34]">
                <span className="w-8 h-8 rounded-lg bg-[#1d3840] text-[#e3c582] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>Clinical Match Desk</span>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-[#41595f] leading-relaxed">
                Need guidance on donor phenotype matching or coordinating with your treating IVF
                clinic?
              </p>
              <a
                href="tel:+919667780807"
                className="focus-ring mt-3 inline-block text-base font-bold text-[#162d34] hover:text-[#c53b2c] tabular-nums transition-colors rounded-sm"
              >
                +91 96677 80807
              </a>
              <Link
                href="/contacts"
                className="focus-ring mt-4 min-h-[44px] inline-flex w-full items-center justify-center rounded-xl border border-[#1d3840]/25 bg-white hover:bg-[#1d3840] hover:text-white px-4 py-2.5 text-sm font-semibold text-[#162d34] transition-colors"
              >
                Send Us a Message
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Mobile Sticky Action Bar */}
      <MobileDonorActionBar />
    </div>
  );
}
