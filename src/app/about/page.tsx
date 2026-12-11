import React from "react";
import Image from "next/image";
import { Award, CheckCircle2, Stethoscope } from "lucide-react";
import type { Metadata } from "next";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

export const metadata: Metadata = {
  title:
    "About Mediyaz ART Bank | Leadership, Clinical Excellence & Statutory Compliance",
  description:
    "Learn about Mediyaz ART Bank: Founded by Imtiyaz Shaikh with 20+ years of gamete banking experience, advised by Chief IVF Specialist Dr. Nalini Gupta (Leeds, UK), and 100% compliant with the Indian ART Act 2021.",
};

const STATS = [
  {
    value: "20+",
    label: "Years Experience",
    subtext: "Leadership in Donor & Gamete Care",
  },
  {
    value: "100+",
    label: "Partner Clinics",
    subtext: "Accredited IVF Centers Pan-India",
  },
  {
    value: "100%",
    label: "ART Act 2021",
    subtext: "Statutory Registry Compliance",
  },
  {
    value: "180-Day",
    label: "Cryo-Quarantine",
    subtext: "Tested at −196°C Vapor Phase",
  },
];

const ADVISOR_HIGHLIGHTS = [
  "UK Leeds Embryology Oversight",
  "Advanced Oocyte & Sperm Screening",
  "Complex Infertility Specialization",
  "Holistic, Patient-Centric Ethics",
];

const OPERATIONAL_TEAM = [
  {
    name: "Dr. S.H. Hashmi",
    role: "General Physician, MBBS",
    tagline: "Clinical Health Screening & Medical Fitness",
    bio: "Oversees physical examinations, clinical evaluations, vital parameters, and serological infectious disease screenings for all voluntary donor applicants.",
    image: "/img/team/dr-hashmi.webp",
    badge: "MBBS Physician",
  },
  {
    name: "Mohd. Faiyaz",
    role: "Centre Coordinator",
    tagline: "Facility Operations & Chain-of-Custody",
    bio: "Manages day-to-day center operations, patient and clinic liaison schedules, biometric donor verification, and statutory documentation under ART Act protocols.",
    image: "/img/team/mohd-faiyaz.webp",
    badge: "Operations Lead",
  },
  {
    name: "Mohd. Riyaz",
    role: "Market Coordinator",
    tagline: "Hospital Outreach & Cryo-Logistics",
    bio: "Coordinates relationships with accredited fertility clinics and IVF hospitals, managing temperature-monitored cryogenic vapor shipper logistics across India.",
    image: "/img/team/mohd-riyaz.webp",
    badge: "Logistics Specialist",
  },
];

export default function AboutPage() {
  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">
      {/* ================= HERO SECTION ================= */}
      <EditorialHero
        title="Pioneering Ethical, Licensed & Advanced ART Banking in India"
        subtitle="Empowering intended parents, fertility specialists, and altruistic donors through uncompromising compliance with the Indian ART Act 2021, multi-tiered genetic health safeguards, and over two decades of dedicated care."
        badgeText="About Mediyaz ART Bank • ART (Regulation) Act, 2021"
        imageSrc="/img/about_4.webp"
        imageAlt="Mediyaz ART Bank Laboratory Standards"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        anchors={[
          { label: "Founder's Vision", href: "#founder" },
          { label: "Medical Advisory", href: "#advisor" },
          { label: "Care Team", href: "#team" },
        ]}
      />

      {/* ================= METRICS LEDGER ================= */}
      <section className="w-full bg-white border-b border-[#1d3840]/10">
        <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 lg:gap-0 lg:divide-x lg:divide-[#1d3840]/12">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${
                  idx === 0
                    ? "lg:pr-8"
                    : idx === STATS.length - 1
                    ? "lg:pl-8"
                    : "lg:px-8"
                }`}
              >
                <div className="font-editorial text-3xl sm:text-4xl font-semibold tabular-nums text-[#162d34] leading-none">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm font-semibold text-[#285b63]">
                  {stat.label}
                </div>
                <div className="mt-1 text-xs text-[#536c72] leading-relaxed">
                  {stat.subtext}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOUNDER SPOTLIGHT ================= */}
      <section
        id="founder"
        className="scroll-mt-32 mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 py-14 sm:py-20"
      >
        <SubtleReveal>
          <div className="rounded-2xl bg-[#faf7f0] border border-[#1d3840]/10 p-6 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              {/* Left: Editorial Founder Portrait */}
              <div className="lg:col-span-5">
                <figure className="w-full max-w-[320px] mx-auto lg:max-w-none rounded-2xl overflow-hidden bg-[#162d34]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src="/img/team/imtiyaz-shaikh.webp"
                      alt="Imtiyaz Shaikh - Founder, Mediyaz ART Bank"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 320px, 420px"
                    />
                  </div>
                  <figcaption className="px-5 py-4 bg-[#162d34] text-[#f8f6f1] flex items-center justify-between gap-3">
                    <div>
                      <div className="font-editorial text-lg font-semibold leading-snug">
                        Imtiyaz Shaikh
                      </div>
                      <div className="text-xs text-[#cbe0e3] mt-0.5">
                        Founder &amp; Managing Director
                      </div>
                    </div>
                    <span className="w-9 h-9 rounded-xl bg-white/10 text-[#e3c582] flex items-center justify-center shrink-0">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </figcaption>
                </figure>
              </div>

              {/* Right: Founder Vision & Story */}
              <div className="lg:col-span-7">
                <span
                  className="font-editorial block text-5xl leading-none text-[#c53b2c]/70 select-none -mb-2"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold leading-[1.2] tracking-[-0.015em] text-[#162d34] text-balance">
                  Every family&apos;s journey deserves unconditional integrity,
                  transparency, and absolute clinical precision.
                </h2>

                <div className="mt-6 space-y-4 text-sm sm:text-[15.5px] leading-relaxed text-[#41595f] max-w-[62ch]">
                  <p>
                    With more than two decades of hands-on experience in
                    assisted reproduction and donor services,{" "}
                    <strong className="font-semibold text-[#162d34]">
                      Imtiyaz Shaikh
                    </strong>{" "}
                    established Mediyaz ART Bank to address a vital need in
                    Indian healthcare: an independent, fully licensed gamete
                    bank founded on ethical donor care, statutory compliance,
                    and rigorous scientific benchmarks.
                  </p>
                  <p>
                    Having guided hundreds of aspiring parents and worked
                    directly with donors across varied socio-economic
                    backgrounds, Imtiyaz focuses on relating to people at a
                    deeply personal, human level. His philosophy bridges
                    compassionate patient support with the uncompromising
                    requirements of India&apos;s{" "}
                    <strong className="font-semibold text-[#162d34]">
                      ART (Regulation) Act, 2021
                    </strong>
                    .
                  </p>
                  <p>
                    Under his leadership, Mediyaz ART Bank has grown into a
                    trusted gamete cryo-facility, partnering with over 100
                    premier IVF hospitals and clinics nationwide, ensuring that
                    every intending couple receives safe, genetically evaluated,
                    and legally protected gametes.
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#1d3840]/12 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#536c72]">
                  <span className="font-semibold text-[#c53b2c]">
                    20+ Years in Gamete Banking &amp; Donor Care
                  </span>
                  <span aria-hidden="true" className="text-[#1d3840]/25">
                    &middot;
                  </span>
                  <span>Registered under ART Act 2021 · New Delhi, India</span>
                </div>
              </div>
            </div>
          </div>
        </SubtleReveal>
      </section>

      {/* ================= CHIEF MEDICAL ADVISOR: DR. NALINI GUPTA ================= */}
      <section
        id="advisor"
        className="scroll-mt-32 mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20"
      >
        <SubtleReveal>
          <div className="overflow-hidden rounded-2xl bg-white border border-[#1d3840]/12">
            {/* Calm Clinical Sage Header */}
            <div className="bg-[#edf5f2] border-b border-[#285b63]/15 px-6 py-7 sm:px-10 sm:py-8">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#285b63] mb-2">
                    <Stethoscope className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Chief IVF &amp; Embryology Advisory</span>
                  </div>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#162d34]">
                    Dr. Nalini Gupta
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#162d34] font-medium leading-relaxed">
                    MBBS, MD, M.Sc in Clinical Embryology with Distinction from
                    the University of Leeds, United Kingdom
                  </p>
                </div>

                <div className="rounded-xl bg-[#1d3840] px-5 py-3.5 text-left sm:text-right shrink-0">
                  <div className="font-editorial text-3xl font-semibold tabular-nums text-[#e3c582] leading-none">
                    30+
                  </div>
                  <div className="text-xs text-[#cbe0e3] mt-1">
                    Years Clinical Mastery
                  </div>
                </div>
              </div>
            </div>

            {/* Content Body (Portrait first on mobile, right on desktop) */}
            <div className="p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Bio Copy */}
                <div className="order-2 lg:order-1 lg:col-span-8 space-y-4 text-sm sm:text-[15.5px] leading-relaxed text-[#41595f] max-w-[64ch]">
                  <p className="font-medium text-[#162d34] text-base sm:text-lg leading-relaxed">
                    Dr. Nalini Gupta is an internationally acclaimed authority
                    in obstetrics, gynaecology, clinical embryology, and
                    advanced assisted reproductive treatments.
                  </p>
                  <p>
                    She holds an esteemed reputation across India and abroad for
                    her deep clinical expertise in managing complex reproductive
                    challenges, recurrent IVF failure, advanced maternal age
                    protocols, and individualized fertility therapies. Her
                    holistic approach bridges state-of-the-art laboratory
                    embryology with the emotional well-being of prospective
                    parents.
                  </p>
                  <p>
                    Having earned her{" "}
                    <strong className="font-semibold text-[#162d34]">
                      M.Sc in Clinical Embryology with distinction from the
                      University of Leeds (UK)
                    </strong>
                    , Dr. Gupta brings world-class scientific oversight to
                    Mediyaz ART Bank—advising our clinical teams on laboratory
                    vitrification protocols, carrier genetic screening
                    thresholds, computer-assisted semen analysis (CASA)
                    calibration, and clinic-to-patient matching ethics.
                  </p>

                  <ul className="pt-5 mt-5 border-t border-[#1d3840]/10 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#162d34]">
                    {ADVISOR_HIGHLIGHTS.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 font-medium">
                        <CheckCircle2
                          className="h-4 w-4 text-[#285b63] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Portrait */}
                <div className="order-1 lg:order-2 lg:col-span-4">
                  <figure className="w-full max-w-[260px] mx-auto lg:max-w-none rounded-2xl overflow-hidden bg-[#edf5f2] border border-[#1d3840]/10">
                    <div className="relative aspect-[4/5] w-full">
                      <Image
                        src="/img/team/dr-nalini-gupta.webp"
                        alt="Dr. Nalini Gupta - Senior IVF Specialist & Clinical Embryology Advisor"
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 1024px) 260px, 340px"
                      />
                    </div>
                    <figcaption className="px-4 py-3 bg-[#faf7f0] border-t border-[#1d3840]/10 text-center text-xs text-[#41595f] font-medium">
                      Senior IVF Specialist · New Delhi, India
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </SubtleReveal>
      </section>

      {/* ================= CORE OPERATIONAL & CLINICAL TEAM ================= */}
      <section
        id="team"
        className="scroll-mt-32 bg-[#edf5f2]/65 py-16 sm:py-22 border-t border-[#1d3840]/10"
      >
        <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#162d34] tracking-[-0.02em]">
              Clinical Governance &amp; Operations Team
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#41595f] leading-relaxed max-w-[60ch]">
              Dedicated professionals ensuring medical fitness, strict ART Act
              compliance, seamless facility coordination, and pan-India
              cryogenic delivery.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {OPERATIONAL_TEAM.map((member) => (
              <SubtleReveal key={member.name}>
                <article className="group h-full flex flex-col rounded-2xl bg-white border border-[#1d3840]/12 overflow-hidden transition-colors hover:border-[#285b63]/40">
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#faf7f0]">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 380px"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="inline-block rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#162d34]">
                        {member.badge}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-editorial text-xl font-semibold text-[#162d34]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#285b63] mt-0.5">
                      {member.role}
                    </p>
                    <p className="mt-1 text-xs text-[#c53b2c] font-medium">
                      {member.tagline}
                    </p>
                    <p className="mt-3.5 text-sm text-[#41595f] leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </article>
              </SubtleReveal>
            ))}
          </div>
        </div>
      </section>

      <MobileStickyCta
        primaryLabel="For Intended Parents"
        primaryHref="/aspiring-parents"
      />
    </div>
  );
}
