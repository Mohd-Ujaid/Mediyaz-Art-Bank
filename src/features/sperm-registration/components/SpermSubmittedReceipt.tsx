"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  Phone,
  Copy,
  Check,
  ArrowRight,
  Printer,
} from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SpermSubmittedReceiptProps {
  submittedRegId: string;
  copiedId: boolean;
  onCopyId: (id: string) => void;
}

const NEXT_STEPS = [
  {
    step: "1",
    title: "Application & Eligibility Review",
    text: "Our medical team reviews donor age eligibility (21–55) and health pre-screening within 2 business days.",
  },
  {
    step: "2",
    title: "Semen Analysis & Health Screening",
    text: "A Mediyaz coordinator will schedule your semen parameter analysis and routine infectious disease screening.",
  },
  {
    step: "3",
    title: "180-Day Cryogenic Quarantine",
    text: "Mandatory cryogenic quarantine in liquid nitrogen is initiated after collection under Section 27 of the ART Act, 2021.",
  },
];

export function SpermSubmittedReceipt({
  submittedRegId,
  copiedId,
  onCopyId,
}: SpermSubmittedReceiptProps) {
  const submittedDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="font-body max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          className="rounded-2xl border border-[#1d3840]/14 bg-white overflow-hidden"
        >
          {/* Top Brand & Status Strip */}
          <div className="bg-[#faf7f0] border-b border-[#1d3840]/10 px-6 sm:px-9 py-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Image
                src="/img/logo.webp"
                alt="Mediyaz ART Bank"
                width={96}
                height={32}
                className="h-8 w-auto object-contain"
                priority
              />
              <div className="inline-flex items-center gap-2 text-xs text-[#41595f]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#285b63] bg-[#edf5f2] border border-[#285b63]/20 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                  Logged in Registry
                </span>
                <span className="tabular-nums text-[#536c72]">{submittedDate}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-6 h-6 text-[#285b63] shrink-0" aria-hidden="true" />
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#162d34] leading-tight">
                  Sperm Donor Registration Confirmed
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-[#41595f] leading-relaxed max-w-[58ch]">
                Your official semen donor dossier has been received under the ART (Regulation) Act,
                2021. Please keep your reference ID below for screening and appointment updates.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-9 space-y-7">
            {/* Reference ID Ticket */}
            <div className="rounded-xl bg-[#edf5f2]/80 border border-[#285b63]/20 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#536c72] uppercase tracking-wider">
                  Official Registration ID
                </p>
                <p className="text-xl sm:text-2xl font-bold text-[#162d34] font-mono tracking-wider tabular-nums mt-0.5 truncate">
                  {submittedRegId}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 print:hidden">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onCopyId(submittedRegId || "")}
                  className="h-9 px-3.5 bg-white hover:bg-[#faf7f0] border-[#1d3840]/18 text-[#162d34] text-xs font-semibold gap-1.5 rounded-xl cursor-pointer"
                  title="Copy Registration ID"
                >
                  {copiedId ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span className="text-emerald-800">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#285b63]" aria-hidden="true" />
                      <span>Copy ID</span>
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => window.print()}
                  className="h-9 px-3.5 bg-white hover:bg-[#faf7f0] border-[#1d3840]/18 text-[#162d34] text-xs font-semibold gap-1.5 rounded-xl cursor-pointer"
                  title="Print or Save Receipt as PDF"
                >
                  <Printer className="w-3.5 h-3.5 text-[#285b63]" aria-hidden="true" />
                  <span>Print</span>
                </Button>
              </div>
            </div>

            {/* Connected Clinical Timeline */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="font-editorial text-lg font-semibold text-[#162d34]">
                  What Happens Next
                </h2>
                <span className="text-xs font-medium text-[#285b63] bg-[#edf5f2] px-2.5 py-0.5 rounded-full">
                  Response within 24–48 hrs
                </span>
              </div>

              <ol className="relative space-y-5 pl-1">
                <span
                  className="absolute left-[15px] top-3 bottom-3 w-px bg-[#1d3840]/12"
                  aria-hidden="true"
                />
                {NEXT_STEPS.map(({ step, title, text }) => (
                  <li key={step} className="relative flex items-start gap-4">
                    <span className="relative z-10 w-7 h-7 rounded-full bg-[#edf5f2] border border-[#285b63]/25 text-[#1d3840] text-xs font-semibold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                      {step}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#162d34]">{title}</p>
                      <p className="text-xs sm:text-[13px] text-[#41595f] mt-0.5 leading-relaxed">
                        {text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Grounded Footer Band */}
          <div className="bg-[#faf7f0]/80 border-t border-[#1d3840]/10 px-6 sm:px-9 py-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#41595f]">
              <span className="inline-flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#285b63] shrink-0" aria-hidden="true" />
                <span>Semen Bank Clinical Desk &middot; Mon–Sat, 9:00 AM – 7:00 PM IST</span>
              </span>
              <a
                href="tel:+919667780807"
                className="font-semibold text-[#1d3840] hover:text-[#c53b2c] hover:underline tabular-nums"
              >
                +91 96677 80807
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 print:hidden">
              <Link
                href="/"
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#1d3840] hover:bg-[#162d34] text-white text-sm font-semibold py-2.5 px-5 rounded-xl transition-colors"
              >
                <span>Back to Home</span>
              </Link>
              <Link
                href="/contacts"
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 border border-[#1d3840]/20 bg-white hover:bg-[#edf5f2] text-[#162d34] text-sm font-semibold py-2.5 px-5 rounded-xl transition-colors"
              >
                <span>Contact Semen Bank Desk</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
