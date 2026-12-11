import React from "react";
import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { Playfair_Display, DM_Sans } from "next/font/google";
import {
  ShieldCheck,
  ArrowRight,
  ArrowDown,
  Clock,
  Dna,
  Snowflake,
  FileCheck2,
  Stethoscope,
  PhoneCall,
} from "lucide-react";
import { connectToDatabase } from "@/lib/mongodb";
import { Blog } from "@/models/Blog";
import {
  CountUpMetric,
  HeroEntrance,
  HeroParallaxBackdrop,
  HeroScrollCue,
  MaskedHeading,
  PhotoCurtainReveal,
  Reveal,
  ScrollRule,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/LandingMotion";

// Enable Incremental Static Regeneration (ISR) - caches page for 5 minutes
// Eliminates cold database roundtrips on slow mobile connections
export const revalidate = 300;

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

interface FeaturedArticle {
  title: string;
  slug: string;
  href: string;
  category: string;
  coverImage: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  author: { name: string };
}

const FALLBACK_GUIDES: FeaturedArticle[] = [
  {
    title: "Understanding the ART (Regulation) Act, 2021 for Clinics & Families",
    slug: "art-act-compliance",
    href: "/compliance",
    category: "Statutory Compliance",
    coverImage: "/img/about4.jpg",
    excerpt:
      "A clinical overview of donor anonymity, mandatory registration, and statutory documentation required for assisted reproduction across India.",
    readTime: "5 min read",
    publishedAt: "2026-01-15T00:00:00.000Z",
    author: { name: "Mediyaz Clinical Editorial Board" },
  },
  {
    title: "Expanded Genetic Carrier Screening & Thalassemia HPLC Panels",
    slug: "genetic-screening",
    href: "/aspiring-parents/genetic-screening",
    category: "Clinical Protocols",
    coverImage: "/img/home1.webp",
    excerpt:
      "How multi-generational medical histories, infectious disease testing, and carrier screening protect intending parents and future families.",
    readTime: "4 min read",
    publishedAt: "2026-01-10T00:00:00.000Z",
    author: { name: "Mediyaz Clinical Editorial Board" },
  },
  {
    title: "Altruistic Oocyte Donation: Medical Care & Statutory Insurance",
    slug: "donor-compensation",
    href: "/for-donors/donor-compensation",
    category: "Donor Welfare",
    coverImage: "/img/home.webp",
    excerpt:
      "Learn about eligibility, supervised clinical evaluations, and the mandatory 12-month health insurance coverage provided to altruistic egg donors.",
    readTime: "4 min read",
    publishedAt: "2026-01-05T00:00:00.000Z",
    author: { name: "Mediyaz Clinical Editorial Board" },
  },
];

async function getHomepageBlogs(): Promise<FeaturedArticle[]> {
  try {
    await connectToDatabase();
    // Projection: fetch only necessary lightweight fields for homepage cards
    const rawBlogs = await Blog.find({
      $or: [{ published: true }, { status: "PUBLISHED" }, { status: { $exists: false } }],
    })
      .select("title slug category coverImage image excerpt readTime publishedAt createdAt author")
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(3)
      .lean();

    if (rawBlogs && rawBlogs.length > 0) {
      return rawBlogs.map((b: Record<string, unknown>) => {
        const rawContent = typeof b.content === "string" ? b.content : "";
        const plainContent = rawContent
          .replace(/<[^>]+>/g, " ")
          .replace(/[\r\n]+/g, " ")
          .trim();
        const excerpt =
          (typeof b.excerpt === "string" && b.excerpt) ||
          (plainContent.length > 170 ? plainContent.slice(0, 170) + "..." : plainContent) ||
          "Clinical guidance and regulatory information.";
        const wordCount = plainContent ? plainContent.split(/\s+/).length : 0;
        const readTime =
          (typeof b.readTime === "string" && b.readTime) ||
          `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
        const coverImage =
          (typeof b.coverImage === "string" && b.coverImage) ||
          (typeof b.image === "string" && b.image) ||
          "/img/home.webp";
        const slug = String(b.slug || "");
        const authorObj =
          typeof b.author === "object" &&
          b.author !== null &&
          "name" in b.author &&
          typeof (b.author as { name?: unknown }).name === "string"
            ? { name: (b.author as { name: string }).name }
            : { name: "Mediyaz Clinical Editorial Board" };

        return {
          title: String(b.title || "Clinical Resource"),
          slug,
          href: `/blogs/${slug}`,
          category: String(b.category || "Clinical Guidance"),
          coverImage,
          excerpt,
          readTime,
          publishedAt: String(b.publishedAt || b.createdAt || new Date().toISOString()),
          author: authorObj,
        };
      });
    }
    return [];
  } catch (err) {
    console.error("Error loading homepage blogs from DB:", err);
    return [];
  }
}

const STATUTORY_PILLARS = [
  {
    icon: Stethoscope,
    title: "Full Health Checkups",
    detail: "Every donor passes blood and health tests before approval.",
  },
  {
    icon: Dna,
    title: "Genetic & Family Checks",
    detail: "Careful genetic testing and family health history review.",
  },
  {
    icon: Snowflake,
    title: "6-Month Safe Storage",
    detail: "Samples are safely frozen and re-tested before going to clinics.",
  },
  {
    icon: FileCheck2,
    title: "Donor Privacy & Insurance",
    detail: "Strict privacy for every donor and health insurance for egg donors.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "After struggling with severe male factor infertility, our reproductive specialist recommended donor insemination. Mediyaz ART Bank guided our clinic through the selection process. Having a donor with verified Thalassemia carrier clearance and complete semen quarantine gave us immense reassurance. Our healthy son was born last winter.",
    name: "Ananya & Vikram",
    role: "Intending Parents, New Delhi",
  },
  {
    quote:
      "Facing advanced maternal age, we required donor oocytes for our IVF treatment. Mediyaz ART Bank provided detailed, non-identifying clinical profiles matching our physical characteristics and blood group. The transparent process and legal adherence under the ART Act gave us absolute confidence at every step.",
    name: "Meera & Rajesh",
    role: "Intending Parents, Mumbai",
  },
  {
    quote:
      "As an ever-married mother of two choosing to donate eggs altruistically, the medical team treated me with utmost dignity. The clinical evaluations were thorough, the doctors explained every step of stimulation and retrieval, and the statutory health insurance coverage gave my family complete peace of mind.",
    name: "Pooja M.",
    role: "Altruistic Egg Donor, Gurugram",
  },
];

export default async function HomePage() {
  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const dbArticles = await getHomepageBlogs();
  const featuredArticles = dbArticles.length > 0 ? dbArticles : FALLBACK_GUIDES;

  const { props: desktopHeroProps } = getImageProps({
    src: "/img/hero.webp",
    alt: "Mediyaz ART Bank - Intended Parents and Altruistic Donor Gamete Support",
    fill: true,
    quality: 80,
    sizes: "100vw",
    priority: true,
  });

  const {
    props: { srcSet: mobileHeroSrcSet, style: mobileHeroStyle, alt: mobileHeroAlt, ...mobileHeroRest },
  } = getImageProps({
    src: "/img/hero-mobile.webp",
    alt: "Mediyaz ART Bank - Intended Parents and Altruistic Donor Gamete Support",
    fill: true,
    quality: 80,
    sizes: "100vw",
    priority: true,
  });

  return (
    <div className={`${dmSans.className} text-[#162d34] bg-white`}>
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-[#faf7f0] border-b border-[#1d3840]/10 min-h-[540px] sm:min-h-[600px] md:min-h-[calc(100svh-76px)] lg:min-h-[calc(100svh-82px)] flex items-center">
        {/* Full-bleed Hero Photography with scroll-scrubbed depth */}
        <HeroParallaxBackdrop>
          <picture className="block w-full h-full relative">
            <source media="(min-width: 768px)" srcSet={desktopHeroProps.srcSet} sizes="100vw" />
            <img
              {...mobileHeroRest}
              alt={mobileHeroAlt}
              srcSet={mobileHeroSrcSet}
              sizes="100vw"
              style={mobileHeroStyle}
              fetchPriority="high"
              loading="eager"
              decoding="sync"
              className="w-full h-full object-cover object-[74%_25%] md:object-[82%_28%]"
            />
          </picture>
          {/* Precision directional warm ivory veil: crisp left reading zone, crystal-clear family photography on right */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f0]/96 via-[#faf7f0]/86 to-[#faf7f0]/60 md:bg-[linear-gradient(90deg,rgba(250,247,240,0.97)_0%,rgba(250,247,240,0.88)_35%,rgba(250,247,240,0.32)_50%,rgba(250,247,240,0)_66%)]" />
        </HeroParallaxBackdrop>

        <div className="relative z-10 w-full max-w-[84rem] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-24 sm:py-20">
          <div className="max-w-[35rem]">
            <HeroEntrance delay={0} y={16}>
              <div
                aria-hidden="true"
                className="w-11 h-[2.5px] rounded-full bg-[#c53b2c]/80 mb-5 sm:mb-6"
              />
              <h1
                className={`${playfair.className} text-[2.25rem] sm:text-5xl lg:text-[4.65rem] font-semibold text-[#162d34] tracking-[-0.03em] leading-[1.05] sm:leading-[1.03] text-balance`}
              >
                The Registered{" "}
                <span className="italic font-medium text-[#285b63]">ART Bank</span>
              </h1>

              <p className="mt-4 sm:mt-5 text-[#2f4950] text-[15px] sm:text-[17.5px] max-w-[44ch] leading-[1.68]">
                Safe, private, and legally compliant egg and sperm banking across India—supporting
                aspiring parents, fertility clinics, and voluntary donors with trusted care.
              </p>
            </HeroEntrance>
          </div>
        </div>

        {/* Bottom-Center Animated Scroll Cue (fades out automatically once user starts scrolling) */}
        <HeroScrollCue className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-20">
          <a
            href="#pathways"
            className="group/scroll focus-ring inline-flex items-center gap-2.5 pl-2.5 pr-4 py-1.5 rounded-full bg-white/92 backdrop-blur-sm border border-[#1d3840]/14 shadow-[0_10px_28px_-12px_rgba(22,45,52,0.2)] hover:bg-white hover:border-[#285b63]/35 text-xs font-semibold tracking-wide text-[#1d3840] transition-all duration-300 whitespace-nowrap"
          >
            <span className="w-6 h-6 rounded-full bg-[#edf5f2] text-[#285b63] flex items-center justify-center shrink-0">
              <ArrowDown className="w-3.5 h-3.5 animate-scroll-down" aria-hidden="true" />
            </span>
            <span>Explore your pathway</span>
          </a>
        </HeroScrollCue>
      </section>

      {/* ================= DUAL AUDIENCE PATHWAYS (REVEALED ON SCROLL) ================= */}
      <section
        id="pathways"
        className="bg-[#faf7f0] py-12 sm:py-16 lg:py-20 border-b border-[#1d3840]/10"
      >
        <div className="max-w-[84rem] mx-auto px-5 sm:px-8 lg:px-12">
          <StaggerGroup stagger={0.12} className="grid grid-cols-1 xl:grid-cols-2 gap-6 xl:gap-8">
            {/* Pathway 1: Intending Parent */}
            <StaggerItem y={26} className="h-full">
              <SpotlightCard
                tone="light"
                className="h-full rounded-2xl bg-white border border-[#1d3840]/12 shadow-[0_14px_36px_-18px_rgba(22,45,52,0.16)] hover:border-[#285b63]/30 hover:shadow-[0_24px_50px_-22px_rgba(22,45,52,0.22)] transition-all duration-300 ease-out hover:-translate-y-1"
              >
                <article className="group h-full p-5 sm:p-6 xl:p-7 flex flex-col sm:flex-row gap-5 sm:gap-6 items-stretch sm:min-h-[290px] xl:min-h-[320px]">
                  <figure className="relative w-full aspect-[4/3] sm:aspect-auto sm:w-48 md:w-56 xl:w-48 2xl:w-52 sm:min-h-[245px] shrink-0 rounded-xl overflow-hidden bg-[#edf5f2] ring-1 ring-[#1d3840]/8">
                    <Image
                      src="/img/aspiring_parent_3.3.webp"
                      alt="Intending Parent Support"
                      fill
                      loading="lazy"
                      quality={84}
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </figure>

                  <div className="flex flex-col justify-between flex-1 text-left py-0.5">
                    <div>
                      <h2
                        className={`${playfair.className} text-2xl sm:text-[1.6rem] xl:text-[1.65rem] font-semibold text-[#162d34] leading-snug tracking-[-0.015em]`}
                      >
                        For Aspiring Parents
                      </h2>
                      <p className="mt-3 text-[#41595f] text-sm xl:text-[14.5px] leading-[1.68]">
                        <strong className="font-semibold text-[#162d34]">Mediyaz ART Bank</strong>{" "}
                        helps couples and women find medically tested sperm and egg donors safely,
                        privately, and in full compliance with Indian law (ART Act, 2021).
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      <Link
                        href="/aspiring-parents/donors"
                        className="group/btn focus-ring min-h-[44px] w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-white bg-[#c53b2c] hover:bg-[#a82f22] active:scale-[0.98] text-xs sm:text-[13px] font-semibold rounded-xl transition-all duration-200 whitespace-nowrap"
                      >
                        Find Your Donor
                        <ArrowRight
                          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        href="/aspiring-parents"
                        className="focus-ring min-h-[44px] w-full inline-flex items-center justify-center py-2.5 px-4 text-[#162d34] bg-[#edf5f2] hover:bg-[#dcebe5] active:scale-[0.98] text-xs sm:text-[13px] font-semibold rounded-xl transition-all duration-200 whitespace-nowrap"
                      >
                        Parent Guide
                      </Link>
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            </StaggerItem>

            {/* Pathway 2: Become a Donor */}
            <StaggerItem y={26} className="h-full">
              <SpotlightCard
                tone="light"
                className="h-full rounded-2xl bg-white border border-[#1d3840]/12 shadow-[0_14px_36px_-18px_rgba(22,45,52,0.16)] hover:border-[#285b63]/30 hover:shadow-[0_24px_50px_-22px_rgba(22,45,52,0.22)] transition-all duration-300 ease-out hover:-translate-y-1"
              >
                <article className="group h-full p-5 sm:p-6 xl:p-7 flex flex-col sm:flex-row gap-5 sm:gap-6 items-stretch sm:min-h-[290px] xl:min-h-[320px]">
                  <figure className="relative w-full aspect-[4/3] sm:aspect-auto sm:w-48 md:w-56 xl:w-48 2xl:w-52 sm:min-h-[245px] shrink-0 rounded-xl overflow-hidden bg-[#faf7f0] ring-1 ring-[#1d3840]/8">
                    <Image
                      src="/img/find_donor_1.webp"
                      alt="Become an Altruistic Donor"
                      fill
                      loading="lazy"
                      quality={84}
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </figure>

                  <div className="flex flex-col justify-between flex-1 text-left py-0.5">
                    <div>
                      <h2
                        className={`${playfair.className} text-2xl sm:text-[1.6rem] xl:text-[1.65rem] font-semibold text-[#162d34] leading-snug tracking-[-0.015em]`}
                      >
                        Become a Donor
                      </h2>
                      <p className="mt-3 text-[#41595f] text-sm xl:text-[14.5px] leading-[1.68]">
                        Help families who are hoping to have a child.{" "}
                        <strong className="font-semibold text-[#162d34]">Mediyaz ART Bank</strong>{" "}
                        welcomes healthy egg and sperm donors with full medical checkups, privacy,
                        and mandatory health insurance.
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      <Link
                        href="/register"
                        className="group/btn focus-ring min-h-[44px] w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-[#162d34] bg-[#e3c582] hover:bg-[#d6b365] active:scale-[0.98] text-xs sm:text-[13px] font-semibold rounded-xl transition-all duration-200 whitespace-nowrap"
                      >
                        Become a Donor
                        <ArrowRight
                          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        href="/for-donors"
                        className="focus-ring min-h-[44px] w-full inline-flex items-center justify-center py-2.5 px-4 text-[#162d34] bg-[#edf5f2] hover:bg-[#dcebe5] active:scale-[0.98] text-xs sm:text-[13px] font-semibold rounded-xl transition-all duration-200 whitespace-nowrap"
                      >
                        Donor Eligibility
                      </Link>
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* ================= WELCOME & STATUTORY MISSION ================= */}
      <section className="bg-[#1d3840] text-[#f8f6f1] py-16 sm:py-22 lg:py-28 overflow-hidden">
        <div className="max-w-[84rem] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Editorial Copy + Statutory Protocol Ledger */}
            <div className="lg:col-span-6 xl:col-span-7">
              <div
                aria-hidden="true"
                className="w-10 h-[2px] rounded-full bg-[#e3c582]/80 mb-5"
              />
              <MaskedHeading>
                <h2
                  className={`${playfair.className} text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold text-[#f8f6f1] leading-[1.08] tracking-[-0.025em] text-balance`}
                >
                  Welcome to{" "}
                  <span className="italic font-medium text-[#e3c582]">Mediyaz ART Bank</span>
                </h2>
              </MaskedHeading>

              <Reveal delay={0.1}>
                <p className="mt-5 text-[#d4e5e8] text-[15px] sm:text-base leading-[1.7] max-w-[56ch]">
                  Registered under India&apos;s ART Act, 2021, Mediyaz ART Bank supports aspiring
                  parents, fertility clinics, and voluntary donors with thoroughly tested donor
                  samples, safe frozen storage, and transparent care.
                </p>
              </Reveal>

              {/* Structured Statutory Protocol Ledger */}
              <StaggerGroup stagger={0.09} className="mt-8 sm:mt-9">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  {STATUTORY_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <StaggerItem key={pillar.title} y={20} className="h-full">
                        <SpotlightCard
                          tone="dark"
                          className="group h-full rounded-xl bg-white/[0.045] hover:bg-white/[0.08] border border-white/12 hover:border-[#e3c582]/40 transition-all duration-300 ease-out hover:-translate-y-0.5"
                        >
                          <div className="p-4 sm:p-5 flex items-start gap-3.5">
                            <div className="w-9 h-9 rounded-lg bg-[#e3c582]/15 group-hover:bg-[#e3c582]/25 border border-[#e3c582]/25 flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-300">
                              <Icon className="w-4 h-4 text-[#e3c582]" aria-hidden="true" />
                            </div>
                            <div>
                              <dt className="text-sm font-semibold text-[#f8f6f1] leading-snug">
                                {pillar.title}
                              </dt>
                              <dd className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#c2d8dc]">
                                {pillar.detail}
                              </dd>
                            </div>
                          </div>
                        </SpotlightCard>
                      </StaggerItem>
                    );
                  })}
                </dl>
              </StaggerGroup>

              <Reveal delay={0.18} className="mt-7">
                <Link
                  href="/about"
                  className="group/btn focus-ring min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#e3c582] hover:bg-[#d6b365] active:scale-[0.98] px-5 py-2.5 text-sm font-semibold text-[#162d34] transition-all duration-200"
                >
                  About Mediyaz ART Bank
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            </div>

            {/* Layered Editorial Photo Collage (1 Hero Frame + 1 Overlapping Inset Frame) */}
            <div className="lg:col-span-6 xl:col-span-5 relative pt-3 pb-4">
              {/* Architectural champagne hairline accent behind main frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 w-[82%] h-[72%] rounded-2xl border border-[#e3c582]/25 translate-x-2.5 -translate-y-2.5 hidden sm:block"
              />

              {/* Primary Clinical Photo (Top-Right Dominant Frame) */}
              <figure className="group relative z-10 w-[90%] sm:w-[86%] ml-auto aspect-[4/3] sm:aspect-[5/4] rounded-2xl overflow-hidden bg-[#162d34] ring-1 ring-white/15 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.45)]">
                <PhotoCurtainReveal offset={16} delay={0.06}>
                  <Image
                    src="/img/home.webp"
                    alt="Clinical Consultation and Medical Screening"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 86vw, 480px"
                    className="object-cover object-[50%_20%] brightness-[0.97] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </PhotoCurtainReveal>
              </figure>

              {/* Secondary Overlapping Inset Photo (Bottom-Left) */}
              <figure className="group relative z-20 w-[64%] sm:w-[60%] -mt-16 sm:-mt-24 aspect-[16/10] rounded-2xl overflow-hidden bg-[#162d34] ring-[6px] ring-[#1d3840] shadow-[0_24px_50px_-18px_rgba(0,0,0,0.55)]">
                <PhotoCurtainReveal offset={-14} delay={0.18}>
                  <Image
                    src="/img/about4.jpg"
                    alt="ART Bank Standards and Donor Care"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 62vw, 340px"
                    className="object-cover object-top brightness-[0.97] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </PhotoCurtainReveal>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRUSTED NETWORK METRICS (ARCHITECTURAL LEDGER) ================= */}
      <section className="bg-[#edf5f2] py-12 sm:py-20 lg:py-24 border-b border-[#1d3840]/10">
        <div className="max-w-[84rem] mx-auto px-5 sm:px-8 lg:px-12">
          <MaskedHeading className="max-w-2xl">
            <h2
              className={`${playfair.className} text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#162d34] leading-[1.15] tracking-[-0.02em] text-balance`}
            >
              Trusted Across India
            </h2>
          </MaskedHeading>

          <ScrollRule className="mt-10 sm:mt-12 h-px w-full bg-[#1d3840]/15" />

          <StaggerGroup stagger={0.1}>
            <ul className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1d3840]/15">
              <li className="py-8 md:py-10 md:pr-10 list-none group">
                <StaggerItem y={16}>
                  <p
                    className={`${playfair.className} text-5xl sm:text-6xl lg:text-[4.5rem] leading-none font-bold text-[#162d34] tabular-nums tracking-[-0.03em] transition-transform duration-300 ease-out group-hover:translate-x-1`}
                  >
                    <CountUpMetric target={20} suffix="k+" duration={1.7} delay={0} />
                  </p>
                  <p className="mt-3 text-base sm:text-lg font-semibold text-[#285b63]">Donors</p>
                  <p className="mt-1 text-sm text-[#41595f] max-w-[30ch]">
                    Healthy, medically tested donor profiles kept strictly private.
                  </p>
                </StaggerItem>
              </li>

              <li className="py-8 md:py-10 md:px-10 list-none group">
                <StaggerItem y={16}>
                  <p
                    className={`${playfair.className} text-5xl sm:text-6xl lg:text-[4.5rem] leading-none font-bold text-[#162d34] tabular-nums tracking-[-0.03em] transition-transform duration-300 ease-out group-hover:translate-x-1`}
                  >
                    <CountUpMetric target={100} suffix="+" duration={1.9} delay={0.12} />
                  </p>
                  <p className="mt-3 text-base sm:text-lg font-semibold text-[#285b63]">
                    Partner Fertility Clinics
                  </p>
                  <p className="mt-1 text-sm text-[#41595f] max-w-[30ch]">
                    Registered fertility clinics across India that trust our tested samples.
                  </p>
                </StaggerItem>
              </li>

              <li className="py-8 md:py-10 md:pl-10 list-none group">
                <StaggerItem y={16}>
                  <p
                    className={`${playfair.className} text-5xl sm:text-6xl lg:text-[4.5rem] leading-none font-bold text-[#162d34] tabular-nums tracking-[-0.03em] transition-transform duration-300 ease-out group-hover:translate-x-1`}
                  >
                    <CountUpMetric target={20} suffix="+" duration={1.7} delay={0.24} />
                  </p>
                  <p className="mt-3 text-base sm:text-lg font-semibold text-[#285b63]">
                    Years of Experience
                  </p>
                  <p className="mt-1 text-sm text-[#41595f] max-w-[30ch]">
                    Helping families and clinics with safe storage, delivery, and care.
                  </p>
                </StaggerItem>
              </li>
            </ul>
          </StaggerGroup>
        </div>
      </section>

      {/* ================= CLINICAL GUIDANCE & COLD-CHAIN ================= */}
      <section className="py-14 sm:py-20 lg:py-28 bg-white overflow-hidden">
        <div className="max-w-[84rem] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <MaskedHeading>
                <h2
                  className={`${playfair.className} text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.12] font-semibold text-[#162d34] tracking-[-0.02em] text-balance`}
                >
                  Clear Guidance You Can Trust
                </h2>
              </MaskedHeading>

              <Reveal delay={0.08}>
                <p className="mt-5 text-[#375157] text-[15px] sm:text-base leading-relaxed max-w-[58ch]">
                  Starting a family is a deeply personal decision. Following India&apos;s ART Act,
                  2021, our team helps aspiring parents and fertility doctors choose safe,
                  well-matched, and thoroughly tested donors.
                </p>
              </Reveal>

              {/* Scannable Clinical Standards */}
              <Reveal delay={0.14} className="mt-7">
                <ScrollRule className="h-px w-full bg-[#1d3840]/12" />
                <div className="divide-y divide-[#1d3840]/10">
                  <div className="group py-5 px-3 -mx-3 rounded-xl flex items-start gap-4 transition-colors duration-200 hover:bg-[#faf7f0]/80">
                    <div className="w-9 h-9 rounded-lg bg-[#edf5f2] group-hover:bg-[#285b63] text-[#285b63] group-hover:text-white flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200">
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#162d34]">
                        Private &amp; Anonymous Donor Profiles
                      </h3>
                      <p className="mt-1.5 text-sm text-[#41595f] leading-relaxed">
                        By Indian law, every donation stays strictly private. Parents and doctors
                        can review clear profiles showing physical traits, education, family health
                        history, and genetic screening results.
                      </p>
                    </div>
                  </div>

                  <div className="group py-5 px-3 -mx-3 rounded-xl flex items-start gap-4 transition-colors duration-200 hover:bg-[#faf7f0]/80">
                    <div className="w-9 h-9 rounded-lg bg-[#edf5f2] group-hover:bg-[#285b63] text-[#285b63] group-hover:text-white flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200">
                      <Snowflake className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#162d34]">
                        Safe Temperature-Controlled Delivery
                      </h3>
                      <p className="mt-1.5 text-sm text-[#41595f] leading-relaxed">
                        Once requested by your fertility clinic, we deliver tested and
                        temperature-monitored samples directly to your clinic&apos;s lab in
                        certified dry vapor containers.
                      </p>
                    </div>
                  </div>
                </div>
                <ScrollRule delay={0.18} className="h-px w-full bg-[#1d3840]/12" />
              </Reveal>

              <Reveal delay={0.2} className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  href="/clinics"
                  className="group/btn focus-ring min-h-[44px] text-white inline-flex items-center justify-center gap-2 text-sm rounded-xl font-semibold px-6 py-3 bg-[#1d3840] hover:bg-[#162d34] active:scale-[0.98] transition-all duration-200"
                >
                  For Fertility Clinics
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/compliance"
                  className="group/btn focus-ring min-h-[44px] inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#162d34] bg-[#edf5f2] hover:bg-[#dcebe5] active:scale-[0.98] rounded-xl px-5 py-3 transition-all duration-200"
                >
                  Safety &amp; Legal Standards
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <figure className="group relative aspect-[4/3] lg:aspect-[5/4] w-full rounded-2xl overflow-hidden bg-[#edf5f2] ring-1 ring-[#1d3840]/12 shadow-[0_22px_54px_-28px_rgba(22,45,52,0.24)]">
                <PhotoCurtainReveal offset={20} delay={0.08}>
                  <Image
                    src="/img/home1.webp"
                    alt="Clinical Guidance and Quality Protocols"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="object-cover object-[42%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </PhotoCurtainReveal>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EXPERIENCES & CLINICAL JOURNEYS ================= */}
      <section className="py-14 sm:py-20 lg:py-28 bg-[#faf7f0] border-t border-[#1d3840]/10">
        <div className="max-w-[84rem] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <MaskedHeading>
              <h2
                className={`${playfair.className} text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] font-semibold text-[#162d34] tracking-[-0.02em] text-balance`}
              >
                Stories from Families &amp; Donors
              </h2>
            </MaskedHeading>
            <Reveal delay={0.1}>
              <Link
                href="/testimonials"
                className="group/btn focus-ring min-h-[44px] inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#162d34] bg-white hover:bg-[#edf5f2] border border-[#1d3840]/12 active:scale-[0.98] rounded-xl px-5 py-2.5 transition-all duration-200 shrink-0 self-start md:self-auto"
              >
                Read all stories
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          <StaggerGroup stagger={0.12} className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {TESTIMONIALS.map((item) => (
              <StaggerItem key={item.name} y={24} className="h-full">
                <article className="group h-full border-t-2 border-[#1d3840]/15 hover:border-t-[#c53b2c]/70 pt-7 flex flex-col justify-between transition-colors duration-300">
                  <div>
                    <span
                      className={`${playfair.className} block text-5xl leading-none text-[#c53b2c]/70 group-hover:text-[#c53b2c] select-none -mb-2 transition-colors duration-300`}
                      aria-hidden="true"
                    >
                      &ldquo;
                    </span>
                    <blockquote className="text-left">
                      <p className="text-[15px] leading-relaxed text-[#2c444a]">{item.quote}</p>
                    </blockquote>
                  </div>

                  <div className="mt-7 pt-4 border-t border-[#1d3840]/10">
                    <cite className="not-italic text-left block">
                      <span className="block text-sm font-semibold text-[#162d34]">
                        {item.name}
                      </span>
                      <span className="block text-xs text-[#536c72] mt-0.5">{item.role}</span>
                    </cite>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ================= ARTICLES & REGULATORY RESOURCES ================= */}
      <section className="py-14 sm:py-20 lg:py-28 bg-white border-t border-[#1d3840]/10">
        <div className="max-w-[84rem] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <MaskedHeading className="max-w-2xl">
              <h2
                className={`${playfair.className} text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] font-semibold text-[#162d34] tracking-[-0.02em] text-balance`}
              >
                Helpful Guides &amp; Articles
              </h2>
            </MaskedHeading>

            <Reveal delay={0.1}>
              <Link
                href="/blogs"
                className="group/btn focus-ring min-h-[44px] inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#162d34] bg-[#edf5f2] hover:bg-[#dcebe5] active:scale-[0.98] rounded-xl px-5 py-2.5 transition-all duration-200 shrink-0 self-start md:self-auto"
              >
                View all articles
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          <StaggerGroup stagger={0.12} className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {featuredArticles.map((article) => (
              <StaggerItem key={article.slug} y={26} className="h-full">
                <SpotlightCard
                  tone="light"
                  className="h-full rounded-2xl bg-[#faf7f0]/65 hover:bg-[#faf7f0] border border-[#1d3840]/10 hover:border-[#285b63]/28 hover:shadow-[0_22px_48px_-24px_rgba(22,45,52,0.2)] transition-all duration-300 ease-out hover:-translate-y-1"
                >
                  <article className="group h-full flex flex-col justify-between">
                    <div>
                      <Link
                        href={article.href}
                        className="focus-ring block overflow-hidden bg-[#edf5f2]"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <Image
                            src={article.coverImage || "/img/home.webp"}
                            alt={article.title}
                            fill
                            loading="lazy"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                            className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                          />
                        </div>
                      </Link>

                      <div className="px-5 pt-5 sm:px-6 sm:pt-6">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center font-semibold text-[#1d3840] bg-[#edf5f2] px-2.5 py-1 rounded-md text-[11px] tracking-wide">
                            {article.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#536c72] shrink-0">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            {article.readTime}
                          </span>
                        </div>

                        <h3
                          className={`${playfair.className} text-xl leading-[1.3] font-semibold text-[#162d34] group-hover:text-[#c53b2c] transition-colors duration-200`}
                        >
                          <Link href={article.href} className="focus-ring rounded-sm">
                            {article.title}
                          </Link>
                        </h3>

                        <p className="mt-2.5 text-sm text-[#41595f] leading-relaxed line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 mx-5 sm:mx-6 py-4 border-t border-[#1d3840]/10 flex items-center justify-between gap-3">
                      <time
                        dateTime={article.publishedAt}
                        className="text-xs font-medium text-[#536c72]"
                      >
                        {formatDate(article.publishedAt)}
                      </time>
                      <Link
                        href={article.href}
                        className="focus-ring inline-flex items-center gap-1.5 text-sm font-semibold text-[#c53b2c] hover:text-[#a82f22] transition-colors"
                      >
                        Read article
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ================= PRE-FOOTER CLINICAL COORDINATION BAND ================= */}
      <section className="py-12 sm:py-20 lg:py-24 bg-[#faf7f0] border-t border-[#1d3840]/10">
        <div className="max-w-[84rem] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SpotlightCard
              tone="light"
              className="rounded-2xl bg-white border border-[#1d3840]/12 shadow-[0_20px_50px_-28px_rgba(22,45,52,0.16)] overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Editorial Message */}
                <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                  <h2
                    className={`${playfair.className} text-3xl sm:text-4xl lg:text-[2.45rem] font-semibold text-[#162d34] leading-[1.14] tracking-[-0.02em] text-balance`}
                  >
                    Speak with{" "}
                    <span className="italic font-medium text-[#285b63]">Our Team</span>
                  </h2>
                  <p className="mt-4 text-sm sm:text-[15.5px] text-[#41595f] leading-relaxed max-w-[54ch]">
                    Whether you are an aspiring parent, a fertility clinic, or a voluntary donor,
                    our team is here to give you private, step-by-step support.
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#1d3840]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#536c72]">
                    <span className="inline-flex items-center gap-1.5 text-[#1d3840]">
                      <ShieldCheck className="w-4 h-4 text-[#285b63] shrink-0" aria-hidden="true" />
                      100% Private &amp; Confidential
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#285b63] shrink-0" aria-hidden="true" />
                      Mon–Sat · 9:00 AM – 6:30 PM IST
                    </span>
                  </div>
                </div>

                {/* Right Support Helpline & Action Panel */}
                <div className="lg:col-span-5 bg-[#edf5f2]/75 border-t lg:border-t-0 lg:border-l border-[#1d3840]/10 p-7 sm:p-10 lg:p-11 flex flex-col justify-center gap-5">
                  <a
                    href="tel:+919667780807"
                    className="group/phone focus-ring flex items-center gap-4 rounded-xl bg-white border border-[#1d3840]/10 hover:border-[#285b63]/35 p-4 transition-all duration-200"
                  >
                    <span className="w-11 h-11 rounded-xl bg-[#edf5f2] group-hover/phone:bg-[#285b63] text-[#285b63] group-hover/phone:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                      <PhoneCall className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#536c72]">
                        Call Our Helpline
                      </span>
                      <span className="block mt-0.5 text-base sm:text-lg font-semibold text-[#162d34] group-hover/phone:text-[#c53b2c] tabular-nums transition-colors">
                        +91 96677 80807
                      </span>
                    </span>
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                    <Link
                      href="/contacts"
                      className="group/btn focus-ring min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#1d3840] hover:bg-[#162d34] active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
                    >
                      Contact Us
                      <ArrowRight
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href="/donor-request"
                      className="focus-ring min-h-[44px] inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold text-[#162d34] bg-white hover:bg-[#faf7f0] border border-[#1d3840]/14 active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
                    >
                      Request a Donor
                    </Link>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
