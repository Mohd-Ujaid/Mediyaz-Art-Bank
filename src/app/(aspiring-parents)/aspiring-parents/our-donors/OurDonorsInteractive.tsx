"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  MotionConfig,
} from "framer-motion";
import {
  Stethoscope,
  Dna,
  UserCheck,
  Award,
  Snowflake,
  FileText,
  GraduationCap,
  Droplets,
  Ruler,
  Phone,
  ArrowRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ============================================================================
 * 2. INTERACTIVE 4-STAGE DONOR SCREENING PIPELINE (Focal Motion Moment)
 * ============================================================================ */
interface ScreeningStage {
  id: string;
  step: string;
  shortTitle: string;
  title: string;
  summary: string;
  highlights: {
    icon: "file" | "stethoscope" | "dna" | "user" | "award" | "snowflake";
    label: string;
    detail: string;
  }[];
}

const SCREENING_STAGES: ScreeningStage[] = [
  {
    id: "baseline",
    step: "Stage 1",
    shortTitle: "Baseline & Pedigree",
    title: "Baseline Documentation & 3-Generation Medical History",
    summary:
      "Every prospective donor satisfies statutory age requirements (23–35 years for oocyte donors with at least one living child; 21–55 years for semen donors) and completes comprehensive baseline documentation.",
    highlights: [
      {
        icon: "file",
        label: "3-Generation Family Medical History",
        detail:
          "Detailed lineage review going back three generations to investigate hereditary, metabolic, or familial health conditions.",
      },
      {
        icon: "award",
        label: "Educational & Occupational Verification",
        detail:
          "Verified academic degrees, professional credentials, and employment history records.",
      },
      {
        icon: "user",
        label: "Non-Identifying Personal Statement",
        detail:
          "Written donor narrative highlighting aptitudes, talents, interests, and personal values.",
      },
      {
        icon: "stethoscope",
        label: "Travel & Behavioral Screening",
        detail:
          "Statutory assessment evaluating infectious risk exposures and lifestyle health factors.",
      },
    ],
  },
  {
    id: "clinical",
    step: "Stage 2",
    shortTitle: "Clinical & Psych Exam",
    title: "Clinical Assessments by Registered Medical Specialists",
    summary:
      "Prospective donors undergo multi-disciplinary physical, genetic, psychological, and reproductive evaluations conducted by registered physicians.",
    highlights: [
      {
        icon: "stethoscope",
        label: "Physical & Clinical Exam",
        detail:
          "Conducted by registered reproductive physicians and nurse specialists, including full organ system examinations and BMI evaluation.",
      },
      {
        icon: "dna",
        label: "Genetic Counselor Review",
        detail:
          "Detailed consultation with clinical genetic specialists evaluating multi-generational pedigrees and molecular test results.",
      },
      {
        icon: "user",
        label: "Psychological Examination",
        detail:
          "Standardized psychological evaluations to guarantee voluntary informed consent, emotional stability, and statutory readiness.",
      },
      {
        icon: "award",
        label: "Reproductive Evaluation",
        detail:
          "Ultrasound antral follicle count (AFC) for oocyte donors; computerized semen analysis meeting strict WHO morphological criteria for sperm donors.",
      },
    ],
  },
  {
    id: "diagnostics",
    step: "Stage 3",
    shortTitle: "Serology & Genetics",
    title: "Infectious Disease Serology & Cytogenetic Testing",
    summary:
      "Laboratory diagnostics confirm that every donor meets stringent hematological, chromosomal, and infectious disease clearance thresholds.",
    highlights: [
      {
        icon: "stethoscope",
        label: "Infectious Disease Serology",
        detail:
          "Repeat testing for HIV 1 & 2, Hepatitis B (HBsAg), Hepatitis C (HCV), Syphilis (VDRL), and Chlamydia PCR.",
      },
      {
        icon: "dna",
        label: "Hemoglobin HPLC (Thalassemia Screening)",
        detail:
          "High Performance Liquid Chromatography to exclude Beta-Thalassemia carriers and abnormal hemoglobin variants.",
      },
      {
        icon: "dna",
        label: "550-Band Cytogenetic Karyotyping",
        detail:
          "Chromosomal analysis (46,XX or 46,XY) confirming normal chromosome structure and count prior to approval.",
      },
      {
        icon: "file",
        label: "Expanded Custom Panels Available",
        detail:
          "Intending parents may request customized carrier screening panels when advised by their treating fertility specialist.",
      },
    ],
  },
  {
    id: "quarantine",
    step: "Stage 4",
    shortTitle: "180-Day Quarantine",
    title: "Mandatory 180-Day Cryo-Quarantine & Release Verification",
    summary:
      "Gametes are cryopreserved in liquid nitrogen and held under statutory quarantine until repeat negative infectious disease serology clears them for clinical allocation.",
    highlights: [
      {
        icon: "snowflake",
        label: "Mandatory 180-Day Cryo-Quarantine",
        detail:
          "Cryopreservation in liquid nitrogen with repeat negative infectious disease testing prior to clinical release.",
      },
      {
        icon: "file",
        label: "National ART Registry Logging",
        detail:
          "Every donation is logged in the National ART and Surrogacy Registry to enforce single-lifetime statutory limits.",
      },
      {
        icon: "stethoscope",
        label: "Direct Clinic Coordination",
        detail:
          "Certified medical sheets are transmitted directly to your treating ART clinic's embryology laboratory.",
      },
      {
        icon: "snowflake",
        label: "Validated Cold-Chain Dispatch",
        detail:
          "Temperature-monitored delivery in certified liquid nitrogen dry vapor shippers directly to registered clinics.",
      },
    ],
  },
];

function StageIcon({ type }: { type: ScreeningStage["highlights"][number]["icon"] }) {
  const cls = "w-4 h-4 text-[#285b63]";
  switch (type) {
    case "file":
      return <FileText className={cls} aria-hidden="true" />;
    case "stethoscope":
      return <Stethoscope className={cls} aria-hidden="true" />;
    case "dna":
      return <Dna className={cls} aria-hidden="true" />;
    case "user":
      return <UserCheck className={cls} aria-hidden="true" />;
    case "award":
      return <Award className={cls} aria-hidden="true" />;
    case "snowflake":
      return <Snowflake className={cls} aria-hidden="true" />;
  }
}

export function ScreeningPipelineExplorer({ displayFontClass }: { displayFontClass: string }) {
  const [activeId, setActiveId] = useState<string>(SCREENING_STAGES[0].id);
  const currentStage =
    SCREENING_STAGES.find((stage) => stage.id === activeId) ?? SCREENING_STAGES[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="mt-7">
        {/* Scrollable Stage Tab Rail (Mobile + Desktop) */}
        <div
          role="tablist"
          aria-label="Donor Screening Stages"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1"
        >
          {SCREENING_STAGES.map((stage) => {
            const isActive = stage.id === activeId;
            return (
              <button
                key={stage.id}
                role="tab"
                type="button"
                id={`tab-${stage.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${stage.id}`}
                onClick={() => setActiveId(stage.id)}
                className={`focus-ring relative shrink-0 min-h-[44px] px-4 py-2.5 rounded-xl text-left transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "text-[#f8f6f1]"
                    : "text-[#41595f] bg-[#edf5f2]/70 hover:bg-[#edf5f2] hover:text-[#162d34]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="screening-active-pill"
                    transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0 rounded-xl bg-[#1d3840]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2 text-xs sm:text-[13px] font-semibold whitespace-nowrap">
                  <span
                    className={`tabular-nums text-[11px] font-bold ${
                      isActive ? "text-[#e3c582]" : "text-[#285b63]"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span>{stage.shortTitle}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Content Panel */}
        <div
          role="tabpanel"
          id={`panel-${currentStage.id}`}
          aria-labelledby={`tab-${currentStage.id}`}
          className="mt-4 rounded-2xl bg-[#faf7f0] border border-[#1d3840]/10 p-5 sm:p-7 overflow-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentStage.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#1d3840]/10">
                <h3
                  className={`${displayFontClass} text-xl sm:text-2xl font-semibold text-[#162d34] leading-snug`}
                >
                  {currentStage.title}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#285b63] bg-white px-3 py-1 rounded-full border border-[#1d3840]/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#285b63]" aria-hidden="true" />
                  ART Act 2021 Verified
                </span>
              </div>

              <p className="mt-4 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[62ch]">
                {currentStage.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentStage.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-white p-4 sm:p-5 border border-[#1d3840]/8"
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-lg bg-[#edf5f2] flex items-center justify-center shrink-0 mt-0.5">
                        <StageIcon type={item.icon} />
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-sm font-semibold text-[#162d34] leading-snug">
                          {item.label}
                        </h4>
                        <p className="mt-1.5 text-xs sm:text-[13px] text-[#41595f] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}

/* ============================================================================
 * 3. INTERACTIVE REGIONAL HERITAGE & TRAIT EXPLORER
 * ============================================================================ */
const REGIONAL_PROFILES = [
  {
    id: "north",
    label: "North India",
    states: "Delhi, Punjab, Haryana, Uttar Pradesh, Rajasthan",
    note: "Non-identifying phenotypic profiles with verified regional ancestry, mother tongue, and multi-generational family health pedigrees across North Indian communities.",
  },
  {
    id: "south",
    label: "South India",
    states: "Karnataka, Tamil Nadu, Andhra Pradesh, Telangana, Kerala",
    note: "Matched donor profiles representing South Indian linguistic and cultural heritage, paired with complete blood typing and carrier screening.",
  },
  {
    id: "west",
    label: "West India",
    states: "Maharashtra, Gujarat",
    note: "Verified donor profiles spanning West Indian communities with documented academic backgrounds, physical traits, and clinical health clearance.",
  },
  {
    id: "east",
    label: "East & Northeast",
    states: "West Bengal, Odisha, Bihar, Assam & Northeastern States",
    note: "Broad representation of East and Northeast Indian ancestral backgrounds with full statutory anonymity and medical screening records.",
  },
];

const TRAIT_PILLARS = [
  {
    icon: GraduationCap,
    title: "Intellect & Academic Background",
    detail:
      "Donors holding Bachelor's, Master's, and Doctorate degrees in engineering, medicine, data science, humanities, and business.",
  },
  {
    icon: Ruler,
    title: "Physical Characteristics",
    detail:
      "Detailed records of height (tall, medium, petite), build (athletic, slender, medium), skin tone, eye color, and fitness background.",
  },
  {
    icon: Droplets,
    title: "Blood Group Matching",
    detail:
      "Complete ABO and Rh typing (O+, A+, B+, AB+, and negative factors) to align with medical and family requirements.",
  },
];

export function RegionalHeritageExplorer() {
  const [selectedRegion, setSelectedRegion] = useState<string>(REGIONAL_PROFILES[0].id);
  const activeRegion =
    REGIONAL_PROFILES.find((r) => r.id === selectedRegion) ?? REGIONAL_PROFILES[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="mt-7 space-y-6">
        {/* Regional Selector */}
        <div className="rounded-2xl bg-[#edf5f2] p-5 sm:p-6">
          <div
            role="tablist"
            aria-label="Indian Regional Heritage Filter"
            className="flex flex-wrap gap-2"
          >
            {REGIONAL_PROFILES.map((region) => {
              const isSelected = region.id === selectedRegion;
              return (
                <button
                  key={region.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedRegion(region.id)}
                  className={`focus-ring relative min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "text-[#f8f6f1]"
                      : "text-[#162d34] bg-white/80 hover:bg-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="region-active-pill"
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 rounded-xl bg-[#285b63]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {region.label}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeRegion.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="mt-4 pt-4 border-t border-[#1d3840]/10"
            >
              <p className="text-xs font-semibold text-[#285b63] tracking-wide">
                {activeRegion.states}
              </p>
              <p className="mt-1.5 text-sm text-[#41595f] leading-relaxed max-w-[60ch]">
                {activeRegion.note}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Specialized Trait Pillars */}
        <dl className="divide-y divide-[#1d3840]/12 border-y border-[#1d3840]/12">
          {TRAIT_PILLARS.map((trait) => {
            const Icon = trait.icon;
            return (
              <div key={trait.title} className="py-5 flex items-start gap-4">
                <span className="w-9 h-9 rounded-lg bg-[#faf7f0] border border-[#1d3840]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-base font-semibold text-[#162d34]">{trait.title}</dt>
                  <dd className="mt-1 text-sm sm:text-[15px] text-[#41595f] leading-relaxed max-w-[60ch]">
                    {trait.detail}
                  </dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </MotionConfig>
  );
}

/* ============================================================================
 * 4. MOBILE STICKY QUICK-ACTION BAR (< lg viewports)
 * ============================================================================ */
export function MobileDonorActionBar() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#1d3840]/12 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-lg flex items-center gap-2.5">
        <Link
          href="/donors"
          className="focus-ring flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
        >
          <span>Find a Donor</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
        <a
          href="tel:+919667780807"
          className="focus-ring min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1d3840] hover:bg-[#162d34] px-4 py-2.5 text-sm font-semibold text-white transition-colors shrink-0"
          aria-label="Call Clinical Match Desk at +91 96677 80807"
        >
          <Phone className="w-4 h-4 text-[#e3c582]" aria-hidden="true" />
          <span>Match Desk</span>
        </a>
      </div>
    </div>
  );
}
