"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  MotionConfig,
} from "framer-motion";
import {
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Phone,
} from "lucide-react";

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ============================================================================
 * 2. EDITORIAL HERO (Warm Ivory Scrim + Breadcrumb + Statutory Pill + Anchors)
 * ============================================================================ */
export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface HeroAnchorItem {
  label: string;
  href: string;
}

interface EditorialHeroProps {
  title: string;
  subtitle?: string;
  badgeText?: string;
  imageSrc?: string;
  imageAlt?: string;
  breadcrumbs: BreadcrumbItem[];
  anchors?: HeroAnchorItem[];
}

export function EditorialHero({
  title,
  subtitle,
  badgeText = "Assisted Reproductive Technology (Regulation) Act, 2021",
  imageSrc = "/img/aspiring-parent.webp",
  imageAlt = "Mediyaz ART Bank",
  breadcrumbs,
  anchors,
}: EditorialHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#faf7f0] border-b border-[#1d3840]/10">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          quality={80}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f0]/95 via-[#faf7f0]/88 to-[#faf7f0]/82 md:bg-gradient-to-r md:from-[#faf7f0]/96 md:via-[#faf7f0]/88 md:to-[#faf7f0]/32" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#536c72]">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={crumb.label}>
                  {idx > 0 && (
                    <li aria-hidden="true">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </li>
                  )}
                  <li>
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="focus-ring hover:text-[#162d34] transition-colors rounded-sm"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className="text-[#162d34] font-semibold"
                      >
                        {crumb.label}
                      </span>
                    )}
                  </li>
                </React.Fragment>
              );
            })}
          </ol>
        </nav>

        {/* Statutory Pill */}
        {badgeText && (
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#285b63]/20 text-[#1d3840] text-xs font-semibold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-[#285b63] shrink-0" aria-hidden="true" />
              {badgeText}
            </span>
          </div>
        )}

        <h1 className="font-editorial text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-[-0.025em] text-[#162d34] max-w-3xl text-balance">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 text-[#375157] text-base sm:text-lg leading-relaxed max-w-[60ch]">
            {subtitle}
          </p>
        )}

        {anchors && anchors.length > 0 && (
          <nav
            aria-label="Page sections"
            className="mt-7 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {anchors.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="focus-ring shrink-0 min-h-[38px] inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white border border-[#1d3840]/12 text-xs font-semibold text-[#162d34] hover:text-[#c53b2c] transition-colors"
              >
                {anchor.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}

/* ============================================================================
 * 3. ANIMATED FAQ ACCORDION (Smooth exponential ease-out + keyboard accessible)
 * ============================================================================ */
export interface FaqEntry {
  question: string;
  answer: string;
  category?: string;
}

export function AnimatedFaqAccordion({
  items,
  defaultOpenIndex = 0,
}: {
  items: FaqEntry[];
  defaultOpenIndex?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <MotionConfig reducedMotion="user">
      <div className="divide-y divide-[#1d3840]/12 border-y border-[#1d3840]/12">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className="py-1">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="focus-ring w-full min-h-[56px] py-4 flex items-center justify-between gap-4 text-left cursor-pointer rounded-lg group"
              >
                <span
                  className={`text-base sm:text-[17px] font-semibold leading-snug transition-colors ${
                    isOpen
                      ? "text-[#c53b2c]"
                      : "text-[#162d34] group-hover:text-[#285b63]"
                  }`}
                >
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#536c72] transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[#c53b2c]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 pr-4 sm:pr-8 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[64ch]">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </MotionConfig>
  );
}

/* ============================================================================
 * 4. MOBILE STICKY ACTION BAR
 * ============================================================================ */
interface MobileStickyCtaProps {
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showCallButton?: boolean;
}

export function MobileStickyCta({
  primaryLabel,
  primaryHref,
  secondaryLabel = "Match Desk",
  secondaryHref = "tel:+919667780807",
  showCallButton = true,
}: MobileStickyCtaProps) {
  const isTel = secondaryHref.startsWith("tel:");
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#1d3840]/12 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-lg flex items-center gap-2.5">
        <Link
          href={primaryHref}
          className="focus-ring flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
        >
          <span>{primaryLabel}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
        {showCallButton &&
          (isTel ? (
            <a
              href={secondaryHref}
              className="focus-ring min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1d3840] hover:bg-[#162d34] px-4 py-2.5 text-sm font-semibold text-white transition-colors shrink-0"
              aria-label="Call Mediyaz ART Bank at +91 96677 80807"
            >
              <Phone className="w-4 h-4 text-[#e3c582]" aria-hidden="true" />
              <span>{secondaryLabel}</span>
            </a>
          ) : (
            <Link
              href={secondaryHref}
              className="focus-ring min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1d3840] hover:bg-[#162d34] px-4 py-2.5 text-sm font-semibold text-white transition-colors shrink-0"
            >
              <span>{secondaryLabel}</span>
            </Link>
          ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. SUBTLE SECTION REVEAL (Visible-safe: subtle y-settle, never hidden if JS off)
 * ============================================================================ */
export function SubtleReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0.92, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4, delay, ease: EASE_OUT_EXPO }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
