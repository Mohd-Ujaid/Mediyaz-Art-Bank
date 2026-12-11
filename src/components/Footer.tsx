"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Phone, Mail, Clock, MapPin, ChevronDown } from "lucide-react";

interface FooterLinkItem {
  label: string;
  href: string;
  highlight?: boolean;
}

interface FooterColumn {
  id: string;
  title: string;
  href: string;
  links: FooterLinkItem[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: "parents",
    title: "Aspiring Parents",
    href: "/aspiring-parents",
    links: [
      { label: "Parent Overview", href: "/aspiring-parents" },
      { label: "Our Donors", href: "/donors" },
      { label: "Genetic Screening", href: "/aspiring-parents/genetic-screening" },
      { label: "Assurance Programs", href: "/aspiring-parents/assurance-programs" },
      { label: "Financing", href: "/aspiring-parents/financing" },
      { label: "Request a Donor", href: "/donor-request" },
    ],
  },
  {
    id: "donors",
    title: "For Donors",
    href: "/for-donors",
    links: [
      { label: "Donor Overview", href: "/for-donors" },
      { label: "Become an Egg Donor", href: "/for-donors/become-an-egg-donor" },
      { label: "Become a Sperm Donor", href: "/for-donors/become-a-sperm-donor" },
      { label: "How to Donate Eggs", href: "/for-donors/how-to-donate-eggs" },
      { label: "Insurance & Care", href: "/for-donors/donor-compensation" },
      { label: "Donor Pre-Screening", href: "/inquiry" },
    ],
  },
  {
    id: "clinics",
    title: "Partner Clinics",
    href: "/clinics",
    links: [
      { label: "For Fertility Clinics", href: "/clinics" },
      { label: "Become a Partner", href: "/clinics/become-partners" },
      { label: "Refer Partner Program", href: "/refer-partner", highlight: true },
      { label: "ART Act Compliance", href: "/compliance" },
      { label: "Donor FAQs", href: "/for-donors/faqs" },
    ],
  },
  {
    id: "company",
    title: "Mediyaz Bank",
    href: "/about",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Stories & Voices", href: "/testimonials" },
      { label: "Clinical Blog", href: "/blogs" },
      { label: "Parent FAQs", href: "/aspiring-parents/faqs" },
      { label: "Contact Desk", href: "/contacts" },
    ],
  },
];

const DARK_FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3c582] focus-visible:ring-offset-2 focus-visible:ring-offset-[#162d34]";

const Footer = () => {
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenMobileSection((prev) => (prev === section ? null : section));
  };

  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#162d34] text-[#f8f6f1] border-t border-white/10"
    >
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12 pt-14 sm:pt-18 pb-6 sm:pb-8">
        {/* ================= MAIN 12-COLUMN EDITORIAL GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/12">
          {/* Left 4 Cols: Brand Lockup, Statutory Summary & Direct Contacts */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              className={`${DARK_FOCUS} inline-flex items-center gap-3.5 rounded-xl group`}
              aria-label="Mediyaz ART Bank Home"
            >
              <Image
                src="/img/logo-mark.webp"
                alt="Mediyaz ART Bank Emblem"
                width={431}
                height={453}
                quality={100}
                sizes="48px"
                className="h-11 w-auto object-contain brightness-0 invert transition-transform duration-200 group-hover:scale-[1.04]"
              />
              <span className="flex flex-col text-left">
                <span className="font-editorial text-xl font-semibold tracking-[-0.015em] text-[#f8f6f1] leading-tight">
                  Mediyaz ART Bank
                </span>
                <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e3c582]">
                  Seeds for Life
                </span>
              </span>
            </Link>

            <p className="text-[13.5px] text-[#bfd5d9] leading-[1.68] max-w-[40ch]">
              Registered under India&apos;s ART (Regulation) Act, 2021. Ethical donor screening,
              cryopreservation, and cold-chain supply exclusively for registered fertility clinics.
            </p>

            <div className="space-y-2.5 text-sm">
              <a
                href="tel:+919667780807"
                className={`${DARK_FOCUS} group inline-flex items-center gap-3 text-[#f8f6f1] hover:text-[#e3c582] transition-colors rounded-lg`}
              >
                <span className="w-8 h-8 rounded-lg bg-white/[0.06] group-hover:bg-[#e3c582]/18 border border-white/10 flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-[#e3c582]" aria-hidden="true" />
                </span>
                <span className="font-medium tabular-nums tracking-wide">+91 96677 80807</span>
              </a>

              <div>
                <a
                  href="mailto:info@mediyazartbank.com"
                  className={`${DARK_FOCUS} group inline-flex items-center gap-3 text-[#c4d9dc] hover:text-[#f8f6f1] transition-colors rounded-lg`}
                >
                  <span className="w-8 h-8 rounded-lg bg-white/[0.06] group-hover:bg-[#e3c582]/18 border border-white/10 flex items-center justify-center shrink-0 transition-colors">
                    <Mail className="w-3.5 h-3.5 text-[#e3c582]" aria-hidden="true" />
                  </span>
                  <span className="text-[13.5px]">info@mediyazartbank.com</span>
                </a>
              </div>

              <div className="flex items-start gap-3 text-[#bfd5d9] text-[13px] leading-relaxed pt-0.5">
                <span className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#e3c582]" aria-hidden="true" />
                </span>
                <address className="not-italic max-w-[32ch]">
                  336-C/2, Gali No. 4, Govindpuri, Kalkaji, New Delhi 110019
                </address>
              </div>

              <div className="flex items-center gap-3 text-[#9ab5ba] text-xs pt-0.5">
                <span className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/8 flex items-center justify-center shrink-0">
                  <Clock className="w-3.5 h-3.5 text-[#9ab5ba]" aria-hidden="true" />
                </span>
                <span>Mon–Sat · 9:00 AM – 6:30 PM IST</span>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.facebook.com/mediyazartbank"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mediyaz ART Bank on Facebook"
                className={`${DARK_FOCUS} w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-[#e3c582]/18 border border-white/10 hover:border-[#e3c582]/40 text-[#c4d9dc] hover:text-[#e3c582] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5`}
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13A22.8 22.8 0 0 0 14.31 3c-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V21h3.32Z" />
                </svg>
              </a>
              <a
                href="https://x.com/mediyazartbank"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mediyaz ART Bank on X"
                className={`${DARK_FOCUS} w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-[#e3c582]/18 border border-white/10 hover:border-[#e3c582]/40 text-[#c4d9dc] hover:text-[#e3c582] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5`}
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/mediyazartbank"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mediyaz ART Bank on Instagram"
                className={`${DARK_FOCUS} w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-[#e3c582]/18 border border-white/10 hover:border-[#e3c582]/40 text-[#c4d9dc] hover:text-[#e3c582] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5`}
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324Zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right 8 Cols: 4 Balanced Navigation Columns (Desktop) */}
          <nav
            aria-label="Footer Navigation"
            className="hidden lg:grid lg:col-span-8 grid-cols-4 gap-8 pt-1"
          >
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.id}>
                <Link
                  href={col.href}
                  className={`${DARK_FOCUS} mb-4 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#e3c582] hover:text-[#f8f6f1] transition-colors rounded-sm`}
                >
                  {col.title}
                </Link>

                <ul className="space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={`${DARK_FOCUS} inline-block text-[13.5px] leading-snug transition-colors rounded-sm ${
                          item.highlight
                            ? "text-[#e3c582] font-medium hover:text-[#f8f6f1]"
                            : "text-[#bfd5d9] hover:text-[#f8f6f1]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Mobile & Tablet Accordions (< lg) */}
          <nav aria-label="Mobile Footer Navigation" className="block lg:hidden">
            <ul className="divide-y divide-white/12 border-t border-white/12">
              {FOOTER_COLUMNS.map((col) => {
                const isOpen = openMobileSection === col.id;
                return (
                  <li key={col.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleSection(col.id)}
                      className={`${DARK_FOCUS} min-h-[48px] flex w-full items-center justify-between py-3 text-left text-sm font-semibold text-[#f8f6f1] cursor-pointer rounded-lg`}
                    >
                      <span>{col.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#9ab5ba] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#e3c582]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <ul className="space-y-1 pb-4 pl-3 border-l border-white/15 ml-1.5">
                        {col.links.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              className={`${DARK_FOCUS} min-h-[40px] flex items-center px-2 py-1.5 text-sm rounded-lg transition-colors ${
                                item.highlight
                                  ? "text-[#e3c582] font-medium hover:text-[#f8f6f1]"
                                  : "text-[#bfd5d9] hover:text-[#f8f6f1]"
                              }`}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* ================= BOTTOM LEGAL & COPYRIGHT ROW ================= */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#9ab5ba]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href="/terms"
              className={`${DARK_FOCUS} hover:text-[#f8f6f1] transition-colors rounded-sm`}
            >
              Terms of Use
            </Link>
            <span aria-hidden="true" className="text-white/25">
              &middot;
            </span>
            <Link
              href="/privacy"
              className={`${DARK_FOCUS} hover:text-[#f8f6f1] transition-colors rounded-sm`}
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-white/25">
              &middot;
            </span>
            <Link
              href="/compliance"
              className={`${DARK_FOCUS} hover:text-[#f8f6f1] transition-colors rounded-sm`}
            >
              ART Act Compliance
            </Link>
          </div>

          <p className="text-xs text-[#b8d0d4]">
            &copy; 2026 Mediyaz ART Bank. All rights reserved.
          </p>
        </div>

        {/* ================= ARCHITECTURAL FADED WORDMARK ================= */}
        <div className="relative mt-7 pt-2 select-none text-center pointer-events-none w-full">
          <svg
            viewBox="0 0 1200 135"
            className="w-full h-auto max-w-full select-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="footerBrandFade" x1="0" y1="0" x2="0" y2="100%">
                <stop offset="0%" stopColor="#f8f6f1" stopOpacity="0.22" />
                <stop offset="55%" stopColor="#f8f6f1" stopOpacity="0.07" />
                <stop offset="98%" stopColor="#f8f6f1" stopOpacity="0" />
              </linearGradient>
            </defs>
            <text
              x="50%"
              y="108"
              textAnchor="middle"
              fill="url(#footerBrandFade)"
              className="font-editorial"
              style={{
                fontSize: "112px",
                fontWeight: 600,
                letterSpacing: "-0.025em",
              }}
            >
              Mediyaz ART Bank
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
