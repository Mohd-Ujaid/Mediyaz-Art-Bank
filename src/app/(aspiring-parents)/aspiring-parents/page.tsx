import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Playfair_Display, DM_Sans } from "next/font/google";
import {
  ShieldCheck,
  ArrowRight,
  Snowflake,
  Microscope,
  Lock,
  FileText,
  Landmark,
  Users,
  UserCheck,
  Scale,
  ChevronRight,
} from "lucide-react";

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
  title: "For Intending Parents | Mediyaz ART Bank India",
  description:
    "Explore the donor sperm and donor egg journey with Mediyaz ART Bank under the Assisted Reproductive Technology (Regulation) Act, 2021. Learn about screening, legal protections, and clinical coordination.",
};

const ELIGIBILITY_CRITERIA = [
  {
    icon: Users,
    title: "Intending Couple",
    meta: "Woman 21–50 yrs · Man 21–55 yrs",
    description:
      "An infertile married couple where the woman is between 21 and 50 years of age, and the male partner is between 21 and 55 years of age.",
  },
  {
    icon: UserCheck,
    title: "Intending Woman",
    meta: "Age 21–50 yrs",
    description:
      "An unmarried, divorced, or widowed woman between 21 and 50 years of age seeking donor sperm services.",
  },
  {
    icon: Scale,
    title: "Legal Parentage (Section 31)",
    meta: "Full statutory rights",
    description:
      "Under Section 31 of the ART Act, any child born through ART using donor gametes is deemed the legitimate child of the intending couple or woman, with all rights of parentage and inheritance from birth. The donor has zero parental rights or financial obligations.",
  },
];

const ANONYMITY_PILLARS = [
  {
    icon: Lock,
    title: "Complete Legal Anonymity (Sections 27 & 28)",
    description:
      "The ART Bank and clinic are strictly prohibited by law from divulging the identity, name, photograph, or identifying contact details of the donor to the intending parents or child. Likewise, the identity of the recipient family is never disclosed to the donor.",
  },
  {
    icon: FileText,
    title: "Non-Identifying Profile Access",
    description:
      "Intending parents and their treating physicians receive extensive non-identifying information, including height, skin tone, eye color, hair texture, blood group, educational qualifications, occupational background, and comprehensive multi-generation family health pedigrees.",
  },
  {
    icon: Landmark,
    title: "Central Registry Tracking",
    description:
      "All donations are systematically logged in the National Assisted Reproductive Technology and Surrogacy Registry to enforce statutory single-lifetime donation limits and prevent consanguinity, ensuring absolute regulatory compliance.",
  },
];

const PARENT_RESOURCES = [
  { label: "Donor Screening Standards", href: "/aspiring-parents/donors" },
  { label: "Genetic Carrier & Thalassemia Testing", href: "/aspiring-parents/genetic-screening" },
  { label: "Quality & Clinical Assurance", href: "/aspiring-parents/assurance-programs" },
  { label: "Pricing & Financial Guidance", href: "/aspiring-parents/financing" },
  { label: "Intending Parent FAQs", href: "/aspiring-parents/faqs" },
];

const AspiringParentsPage = () => {
  return (
    <div className={`${dmSans.className} w-full bg-white text-[#162d34]`}>
      {/* ================= EDITORIAL HERO ================= */}
      <section className="relative w-full overflow-hidden bg-[#faf7f0] border-b border-[#1d3840]/10">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/img/aspiring-parent.webp"
            alt="For Intending Parents - Mediyaz ART Bank"
            fill
            priority
            quality={80}
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f0]/95 via-[#faf7f0]/86 to-[#faf7f0]/80 md:bg-gradient-to-r md:from-[#faf7f0]/96 md:via-[#faf7f0]/86 md:to-[#faf7f0]/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-1.5 text-xs font-medium text-[#536c72]">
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
              <li aria-current="page" className="text-[#162d34] font-semibold">
                For Intending Parents
              </li>
            </ol>
          </nav>

          {/* Statutory Pill */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#285b63]/20 text-[#1d3840] text-xs font-semibold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-[#285b63] shrink-0" aria-hidden="true" />
              Assisted Reproductive Technology (Regulation) Act, 2021
            </span>
          </div>

          <h1
            className={`${playfair.className} text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] tracking-[-0.025em] text-[#162d34] max-w-3xl text-balance`}
          >
            For Intending Parents
          </h1>

          <p className="mt-4 text-[#375157] text-base sm:text-lg leading-relaxed max-w-[58ch]">
            A clear guide to ethical donor sperm and oocyte access in India—covering statutory
            eligibility, cryopreservation protocols, donor anonymity, and clinic coordination.
          </p>
        </div>
      </section>

      {/* ================= MAIN CONTENT (EDITORIAL + STICKY SIDEBAR) ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 items-start">
          {/* LEFT MAIN EDITORIAL ARTICLE */}
          <article className="min-w-0">
            {/* Section 1: Overview */}
            <div>
              <h2
                className={`${playfair.className} text-3xl sm:text-4xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#162d34] text-balance`}
              >
                How Donor Gamete Access Works in India
              </h2>

              <p className="mt-5 text-[#41595f] text-[15.5px] sm:text-base leading-relaxed max-w-[65ch]">
                Mediyaz ART Bank welcomes intending couples and individuals seeking ethical assisted
                reproductive solutions. Under the{" "}
                <strong className="font-semibold text-[#162d34]">
                  Assisted Reproductive Technology (Regulation) Act, 2021
                </strong>
                , donor gametes (sperm and oocytes) are screened, cryopreserved, and supplied
                exclusively through registered ART Clinics. Whether you are addressing severe
                male-factor infertility, diminished ovarian reserve, or genetic concerns, we provide
                verified donor gametes with complete statutory compliance, medical safety, and
                transparency.
              </p>
            </div>

            {/* Editorial Visual Feature */}
            <figure className="mt-10 rounded-2xl overflow-hidden bg-[#162d34]">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src="/img/aspiring_parent_2.webp"
                  alt="Clinical Guidance Under Indian Law"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-5 py-4 bg-[#162d34] text-[#f8f6f1] text-sm font-medium flex flex-wrap items-center justify-between gap-2">
                <span>Compliant Clinical Support &amp; Rigorous Safety Standards Across India</span>
                <span className="text-xs text-[#e3c582]">ART Act, 2021 Compliant</span>
              </figcaption>
            </figure>

            {/* In-Content Donor Search Banner */}
            <div className="mt-10 rounded-2xl bg-[#edf5f2] p-6 sm:p-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
              <figure className="relative w-full h-44 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-white">
                <Image
                  src="/img/aspiring_parent_3.3.webp"
                  alt="Explore Donor Gametes"
                  fill
                  sizes="(max-width: 640px) 100vw, 128px"
                  className="object-cover"
                />
              </figure>
              <div className="flex-1 text-left">
                <h3
                  className={`${playfair.className} text-2xl font-semibold text-[#162d34] leading-snug`}
                >
                  Begin Your Donor Search
                </h3>
                <p className="mt-2 text-sm text-[#41595f] leading-relaxed max-w-[52ch]">
                  Review non-identifying health pedigrees, physical characteristics, and genetic
                  carrier screening reports in consultation with your treating fertility clinic.
                </p>
                <Link
                  href="/aspiring-parents/donors"
                  className="focus-ring mt-5 min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  Explore Donor Profiles
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Section 2: Statutory Eligibility */}
            <div className="mt-16 pt-12 border-t border-[#1d3840]/12">
              <h2
                className={`${playfair.className} text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance`}
              >
                Eligibility for Intending Parents Under Indian Law
              </h2>

              <p className="mt-4 text-[#41595f] text-[15.5px] sm:text-base leading-relaxed max-w-[65ch]">
                The ART (Regulation) Act, 2021 sets clear statutory eligibility criteria for
                individuals and couples accessing assisted reproductive services in India:
              </p>

              <dl className="mt-7 divide-y divide-[#1d3840]/12 border-y border-[#1d3840]/12">
                {ELIGIBILITY_CRITERIA.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="py-5 flex flex-col sm:flex-row sm:items-start gap-3.5 sm:gap-5"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#edf5f2] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <dt className="text-base font-semibold text-[#162d34]">{item.title}</dt>
                          <span className="text-xs font-semibold text-[#285b63] bg-[#edf5f2] px-2.5 py-1 rounded-full tabular-nums">
                            {item.meta}
                          </span>
                        </div>
                        <dd className="mt-1.5 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[62ch]">
                          {item.description}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>

            {/* Section 3: Gamete Banking Protocols */}
            <div className="mt-16 pt-12 border-t border-[#1d3840]/12">
              <h2
                className={`${playfair.className} text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance`}
              >
                Gamete Banking Protocols: Sperm &amp; Oocyte Cryopreservation
              </h2>

              <p className="mt-4 text-[#41595f] text-[15.5px] sm:text-base leading-relaxed max-w-[65ch]">
                Mediyaz ART Bank adheres to standardized cryopreservation and quarantine protocols to
                maximize safety and embryological outcomes:
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-[#faf7f0] p-6 sm:p-7 border border-[#1d3840]/10">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-4">
                    <Snowflake className="w-5 h-5 text-[#285b63]" aria-hidden="true" />
                  </div>
                  <h3
                    className={`${playfair.className} text-xl sm:text-2xl font-semibold text-[#162d34] leading-snug`}
                  >
                    Donor Semen Banking
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#41595f] leading-relaxed">
                    Semen samples are collected from eligible men (aged 21–55), evaluated per WHO
                    laboratory criteria, and cryopreserved for a mandatory{" "}
                    <strong className="font-semibold text-[#162d34]">
                      6-month (180-day) quarantine
                    </strong>
                    . Samples are released only after repeat negative serology for HIV, Hepatitis
                    B/C, and Syphilis.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#faf7f0] p-6 sm:p-7 border border-[#1d3840]/10">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-4">
                    <Microscope className="w-5 h-5 text-[#285b63]" aria-hidden="true" />
                  </div>
                  <h3
                    className={`${playfair.className} text-xl sm:text-2xl font-semibold text-[#162d34] leading-snug`}
                  >
                    Donor Oocyte Banking
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#41595f] leading-relaxed">
                    Oocyte donors are ever-married women aged 23–35 with at least one living child
                    of their own. Oocytes are retrieved via minor ultrasound-guided aspiration and
                    vitrified using ultra-rapid cryo protocols. Under Indian law, an oocyte donor
                    can donate only once in her life, and no more than 7 oocytes are allocated to
                    any single intending couple.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4: Statutory Donor Anonymity */}
            <div className="mt-16 pt-12 border-t border-[#1d3840]/12">
              <h2
                className={`${playfair.className} text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance`}
              >
                Strict Statutory Donor Anonymity in India
              </h2>

              <p className="mt-4 text-[#41595f] text-[15.5px] sm:text-base leading-relaxed max-w-[65ch]">
                Unlike jurisdictions with open-identity donor registries, Indian law mandates
                complete and perpetual anonymity between donors and intending parents:
              </p>

              <ul className="mt-7 divide-y divide-[#1d3840]/12 border-y border-[#1d3840]/12">
                {ANONYMITY_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <li key={pillar.title} className="py-6 flex items-start gap-4 list-none">
                      <div className="w-9 h-9 rounded-lg bg-[#1d3840] text-[#e3c582] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-[#162d34]">{pillar.title}</h3>
                        <p className="mt-1.5 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[62ch]">
                          {pillar.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Section 5: Working with Registered Clinics */}
            <div className="mt-16 pt-12 border-t border-[#1d3840]/12">
              <h2
                className={`${playfair.className} text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance`}
              >
                Working with Your Registered ART Clinic
              </h2>

              <p className="mt-4 text-[#41595f] text-[15.5px] sm:text-base leading-relaxed max-w-[65ch]">
                By law, Mediyaz ART Bank releases donor gametes solely to registered ART Clinics
                upon receiving a valid written clinical requisition from your treating reproductive
                endocrinologist. Our specialized cryo-logistics team coordinates directly with your
                clinic&apos;s embryology laboratory, ensuring seamless sample delivery in validated
                liquid nitrogen dry vapor shippers.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/aspiring-parents/donors"
                  className="focus-ring min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-3 text-sm font-semibold text-white transition-colors"
                >
                  Browse Donor Information
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/contacts"
                  className="focus-ring min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#1d3840]/25 bg-white hover:bg-[#edf5f2] px-6 py-3 text-sm font-semibold text-[#162d34] transition-colors"
                >
                  Speak with a Clinical Coordinator
                </Link>
              </div>
            </div>
          </article>

          {/* RIGHT STICKY SIDEBAR */}
          <aside className="space-y-7 lg:sticky lg:top-[128px]">
            {/* Find Your Match Panel */}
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
                  Find Your Match
                </h3>
                <p className="mt-2 text-sm text-[#cbe0e3] leading-relaxed">
                  Explore non-identifying donor profiles verified for health history, phenotypic
                  matching, and genetic screening.
                </p>
                <Link
                  href="/aspiring-parents/donors"
                  className="mt-5 min-h-[44px] inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#e3c582] hover:bg-[#d6b365] px-5 py-2.5 text-sm font-semibold text-[#162d34] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d3840]"
                >
                  Explore Donor Profiles
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Editorial Patient Quote */}
            <div className="rounded-2xl bg-[#faf7f0] p-6 border border-[#1d3840]/10">
              <span
                className={`${playfair.className} block text-4xl leading-none text-[#c53b2c]/70 select-none -mb-1`}
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <blockquote className="text-sm text-[#2c444a] leading-relaxed">
                The non-identifying health profile matched our family background perfectly. Knowing
                the donor was fully screened under the ART Act 2021 gave our doctor and us total
                peace of mind.
              </blockquote>
              <p className="mt-4 pt-3.5 border-t border-[#1d3840]/10 text-xs font-semibold text-[#162d34]">
                Intending Parents, New Delhi
              </p>
            </div>

            {/* Parent Resources Directory */}
            <nav
              aria-label="Intending Parent Resources"
              className="rounded-2xl bg-white p-6 border border-[#1d3840]/12"
            >
              <h3 className={`${playfair.className} text-xl font-semibold text-[#162d34] mb-4`}>
                Parent Resources
              </h3>
              <ul className="divide-y divide-[#1d3840]/10">
                {PARENT_RESOURCES.map((resource) => (
                  <li key={resource.href}>
                    <Link
                      href={resource.href}
                      className="focus-ring group flex items-center justify-between gap-2 py-3 text-sm font-medium text-[#2c444a] hover:text-[#c53b2c] transition-colors rounded-sm"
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
    </div>
  );
};

export default AspiringParentsPage;
