"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

type TestimonialCategory = "parents" | "clinics" | "donors";
type TestimonialFilter = "all" | TestimonialCategory;

interface Testimonial {
  id: string;
  category: TestimonialCategory;
  categoryLabel: string;
  quote: string;
  author: string;
  identity: string;
  location: string;
  date: string;
  rating: number;
  highlight: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    category: "parents",
    categoryLabel: "Intended Parents",
    highlight: "Healthy Twins After 6 Years of Waiting",
    quote:
      "After multiple failed cycles elsewhere, our fertility specialist recommended Mediyaz ART Bank for donor oocytes. The phenotypic matching was remarkably detailed, and having a full Beta-Thalassemia and genetic carrier report gave us absolute peace of mind. Today, we are blessed with healthy twins. The level of professionalism, legal clarity, and donor health verification is truly unmatched in India.",
    author: "Sneha & Rahul M.",
    identity: "Intended Parents (Verified)",
    location: "Mumbai, Maharashtra",
    date: "August 2026",
    rating: 5,
    avatar: "/img/t1.jpg",
  },
  {
    id: "t2",
    category: "clinics",
    categoryLabel: "IVF & Fertility Clinic",
    highlight: "Consistent Post-Thaw Motility & Zero Compliance Friction",
    quote:
      "As a clinical embryologist managing hundreds of ICSI cycles annually, sample consistency is paramount. Mediyaz donor semen straws feature superior post-thaw progressive motility (>45%) consistently. More importantly, their digital adherence to the ART Act 2021—from 180-day cryogenic quarantine documentation to National Registry compliance—makes audits effortless for our center.",
    author: "Dr. Ananya Sen, MD",
    identity: "Chief Embryologist, Nova Fertility Care",
    location: "Bengaluru, Karnataka",
    date: "July 2026",
    rating: 5,
    avatar: "/img/t2.jpg",
  },
  {
    id: "t3",
    category: "donors",
    categoryLabel: "Altruistic Donor",
    highlight: "Respectful Care & Complete Statutory Insurance",
    quote:
      "Deciding to become an egg donor was a meaningful personal choice. The medical team at Mediyaz treated me with immense dignity. Every ultrasound was explained patiently, the 12-month health insurance was handed over prior to stimulation, and retrieval was smooth with quick recovery. I felt protected, valued, and respected every step of the journey.",
    author: "Pooja V.",
    identity: "Verified Egg Donor",
    location: "Pune, Maharashtra",
    date: "June 2026",
    rating: 5,
    avatar: "/img/t3.jpg",
  },
  {
    id: "t4",
    category: "parents",
    categoryLabel: "Intended Parents",
    highlight: "Transparent Genetic Screening & Complete Confidentiality",
    quote:
      "We were nervous about donor anonymity and legal parentage. The legal counseling provided through Mediyaz clearly explained Sections 27 and 31 of the ART Act 2021. Reviewing the donor's multigenerational health pedigree gave us total confidence. Our baby girl is now 4 months old, and we will forever be grateful for Mediyaz's ethical commitment.",
    author: "Aakash & Neha T.",
    identity: "Intended Parents (Verified)",
    location: "New Delhi",
    date: "May 2026",
    rating: 5,
    avatar: "/img/testimonial-1.png",
  },
  {
    id: "t5",
    category: "clinics",
    categoryLabel: "IVF & Fertility Clinic",
    highlight: "Dependable Liquid Nitrogen Dry Shipper Logistics",
    quote:
      "Timely delivery in validated cryogenic vapor-phase shippers is crucial for embryo synchronization. Mediyaz has never missed a requisition window. Every vial arrives with continuous temperature data loggers and tamper-evident seals. They are our premier ART banking partner.",
    author: "Dr. K. R. Nambiar",
    identity: "Director, LifeBridge Reproductive Medicine",
    location: "Chennai, Tamil Nadu",
    date: "April 2026",
    rating: 5,
    avatar: "/img/testimonial-2.png",
  },
  {
    id: "t6",
    category: "donors",
    categoryLabel: "Altruistic Donor",
    highlight: "Transparent Pre-Screening & Professional Ethics",
    quote:
      "The pre-donation health checkup was thorough—including blood panels, ultrasound, and genetic counseling. The staff made sure I fully understood the altruistic nature and legal protections before giving my formal consent. It is rare to see an organization that prioritizes donor well-being as strictly as Mediyaz.",
    author: "Sunita D.",
    identity: "Verified Egg Donor",
    location: "Hyderabad, Telangana",
    date: "March 2026",
    rating: 5,
    avatar: "/img/testimonial-3.png",
  },
];

const FILTER_TABS: { key: TestimonialFilter; label: string }[] = [
  { key: "all", label: "All Testimonials" },
  { key: "parents", label: "Intending Parents" },
  { key: "clinics", label: "Fertility Clinics & Doctors" },
  { key: "donors", label: "Altruistic Donors" },
];

export default function TestimonialsPage() {
  const [activeTab, setActiveTab] = useState<TestimonialFilter>("all");

  const filtered = TESTIMONIALS.filter(
    (t) => activeTab === "all" || t.category === activeTab
  );

  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      {/* ================= HERO SECTION ================= */}
      <EditorialHero
        title="Stories of Hope, Trust & Clinical Excellence"
        subtitle="Discover how intended parents, leading ART reproductive clinics, and altruistic donors experience compassionate care, statutory protection, and scientific rigor with Mediyaz ART Bank."
        badgeText="Verified Experiences • Confidential & Anonymity Protected"
        imageSrc="/img/home.jpg"
        imageAlt="Mediyaz ART Bank Testimonials"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Testimonials" }]}
        anchors={[
          { label: "Verified Reviews", href: "#reviews" },
          { label: "Laboratory Assurance", href: "#assurance" },
        ]}
      />

      {/* ================= KEY STATS BAR ================= */}
      <section className="border-b border-[#1d3840]/10 bg-[#faf7f0] py-8 sm:py-10">
        <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium text-[#41595f]">
            <div className="flex items-center gap-2">
              <CheckCircle2
                className="h-4 w-4 text-[#285b63] shrink-0"
                aria-hidden="true"
              />
              <span>100% Verified Clinical Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck
                className="h-4 w-4 text-[#c53b2c] shrink-0"
                aria-hidden="true"
              />
              <span>Confidential &amp; Anonymity Protected</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="font-editorial text-3xl sm:text-4xl font-semibold tabular-nums text-[#162d34]">
                5,000+
              </div>
              <p className="text-xs sm:text-sm text-[#536c72] mt-1">
                Families Assisted
              </p>
            </div>
            <div>
              <div className="font-editorial text-3xl sm:text-4xl font-semibold tabular-nums text-[#285b63]">
                100+
              </div>
              <p className="text-xs sm:text-sm text-[#536c72] mt-1">
                Partner IVF Centers
              </p>
            </div>
            <div>
              <div className="font-editorial text-3xl sm:text-4xl font-semibold tabular-nums text-[#162d34]">
                99.8%
              </div>
              <p className="text-xs sm:text-sm text-[#536c72] mt-1">
                Post-Thaw Viability Rate
              </p>
            </div>
            <div>
              <div className="font-editorial text-3xl sm:text-4xl font-semibold tabular-nums text-[#285b63]">
                100%
              </div>
              <p className="text-xs sm:text-sm text-[#536c72] mt-1">
                ART Act 2021 Compliant
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FILTERABLE TESTIMONIALS SECTION ================= */}
      <section
        id="reviews"
        className="scroll-mt-32 mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 py-14 sm:py-20"
      >
        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter testimonials by category"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`focus-ring min-h-[44px] rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#1d3840] text-white"
                    : "bg-[#edf5f2] text-[#162d34] hover:bg-[#1d3840]/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#1d3840]/12 bg-white p-6 sm:p-8 transition-colors hover:border-[#285b63]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-block rounded-lg bg-[#edf5f2] px-3 py-1 text-xs font-semibold text-[#285b63]">
                    {item.categoryLabel}
                  </span>
                  <div
                    className="flex items-center gap-0.5 text-[#c89b3c]"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {[...Array(item.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#c89b3c] text-[#c89b3c]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[#162d34] leading-snug">
                  &ldquo;{item.highlight}&rdquo;
                </h3>

                <p className="mt-4 text-sm text-[#41595f] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#1d3840]/10 flex items-center gap-3.5">
                <div className="relative h-12 w-12 shrink-0 rounded-xl overflow-hidden bg-[#faf7f0] border border-[#1d3840]/10">
                  <Image
                    src={item.avatar}
                    alt={item.author}
                    fill
                    className="object-cover object-top"
                    sizes="48px"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-[#162d34]">
                    {item.author}
                  </h4>
                  <p className="text-xs text-[#41595f]">
                    {item.identity} • {item.location}
                  </p>
                  <p className="text-xs text-[#536c72] mt-0.5">{item.date}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= CLINICAL QUALITY SPOTLIGHT ================= */}
      <section
        id="assurance"
        className="bg-[#faf7f0] py-16 sm:py-20 border-t border-[#1d3840]/10"
      >
        <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
          <SubtleReveal>
            <div className="rounded-2xl bg-white border border-[#1d3840]/12 p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 lg:gap-12 items-center">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#162d34]">
                  Why Fertility Specialists Trust Mediyaz ART Bank
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#41595f] leading-relaxed max-w-[62ch]">
                  Fertility treatment outcomes hinge on gamete viability, normal
                  chromosomal karyotype, and absence of infectious contaminants.
                  Every sample released by Mediyaz meets stringent international
                  embryology thresholds:
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-[#162d34]">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-[#285b63] shrink-0"
                      aria-hidden="true"
                    />
                    <span>&gt; 45% post-thaw progressive sperm motility</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-[#285b63] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Automated CASA morphology verification</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-[#285b63] shrink-0"
                      aria-hidden="true"
                    />
                    <span>180-day serological window re-test release</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-[#285b63] shrink-0"
                      aria-hidden="true"
                    />
                    <span>ISO Class 5 clean air handling environments</span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link
                    href="/clinics"
                    className="focus-ring min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d3840] hover:bg-[#162d34] px-6 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Partner With Us (Clinics)</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/about"
                    className="focus-ring min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#1d3840]/20 bg-white hover:bg-[#faf7f0] px-6 py-3 text-sm font-semibold text-[#162d34] transition-colors"
                  >
                    Learn About Our Laboratory
                  </Link>
                </div>
              </div>

              <div className="relative h-[280px] sm:h-[340px] w-full rounded-xl overflow-hidden border border-[#1d3840]/10 bg-[#edf5f2]">
                <Image
                  src="/img/about_3.png"
                  alt="Embryology specialist at work"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
              </div>
            </div>
          </SubtleReveal>
        </div>
      </section>

      {/* ================= FINAL CALL TO ACTION ================= */}
      <section className="bg-[#162d34] text-white py-16 sm:py-20 px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight text-white">
            Start Your Journey with Mediyaz Today
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/85 max-w-[60ch] mx-auto leading-relaxed">
            Join thousands of satisfied parents and fertility specialists across
            India who trust Mediyaz for certified, compliant, and compassionate
            gamete banking.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/aspiring-parents"
              className="focus-ring min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-3 text-sm font-semibold text-white transition-colors"
            >
              For Intended Parents
            </Link>
            <Link
              href="/contacts"
              className="focus-ring min-h-[44px] inline-flex items-center justify-center rounded-xl bg-white hover:bg-[#faf7f0] px-6 py-3 text-sm font-semibold text-[#162d34] transition-colors"
            >
              Contact Our Medical Team
            </Link>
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
