"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  CheckCircle2,
  Phone,
  FileText,
  HeartPulse,
  ClipboardList,
  Copy,
  Check,
} from "lucide-react";

interface SpermSubmittedReceiptProps {
  submittedRegId: string;
  copiedId: boolean;
  onCopyId: (id: string) => void;
}

export function SpermSubmittedReceipt({
  submittedRegId,
  copiedId,
  onCopyId,
}: SpermSubmittedReceiptProps) {
  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 max-w-2xl animate-in fade-in zoom-in-95 duration-300">
      <div className="rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/60 overflow-hidden">
        <div className="relative bg-gradient-to-b from-[#1d3840] via-[#224b52] to-[#285b63] px-6 sm:px-10 py-10 text-center text-white overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/5 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />

          <div className="relative z-10">
            <div className="mx-auto w-16 h-16 rounded-full bg-emerald-400/20 border-2 border-emerald-400/50 flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/20">
              <CheckCircle2 className="w-9 h-9 text-emerald-300" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/10 text-emerald-200 border border-white/15 mb-2.5 backdrop-blur-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              ART Act 2021 Registered
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Sperm Registration Submitted!
            </h1>
            <p className="text-white/85 text-xs sm:text-sm mt-2 max-w-md mx-auto leading-relaxed">
              Your official male semen donor registration has been received and entered into the Mediyaz ART Bank secure registry.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="relative bg-gradient-to-br from-[#edf3f1] to-teal-50/60 border-2 border-[#285b63]/25 rounded-2xl p-5 sm:p-6 text-center shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[11px] font-bold text-[#285b63] uppercase tracking-wider">Official Registration ID</span>
              <span className="text-[10px] bg-white px-2.5 py-0.5 rounded-full border border-teal-200 text-teal-700 font-semibold shadow-2xs">
                Active Reference
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 my-2">
              <span className="text-2xl sm:text-3xl font-bold text-[#1d3840] font-mono tracking-wider">
                {submittedRegId}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onCopyId(submittedRegId || "")}
                className="h-8 px-2.5 bg-white hover:bg-slate-50 border-slate-300 text-slate-700 text-xs font-semibold gap-1.5 shadow-2xs cursor-pointer"
                title="Copy Registration ID"
              >
                {copiedId ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-bold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span>Copy ID</span>
                  </>
                )}
              </Button>
            </div>

            <p className="text-xs text-slate-500 mt-2">
              Please save this Registration ID to track semen analysis status, cryogenic quarantine, and appointment updates.
            </p>
          </div>

          <div className="space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-[#285b63]" />
                Next Clinical Steps
              </h3>
              <span className="text-[11px] text-slate-500 font-medium">Timeline: 24 - 48 Hours</span>
            </div>

            <div className="space-y-3">
              {[
                {
                  step: "1",
                  title: "Application & Eligibility Review",
                  text: "Our medical team reviews donor age eligibility (21-55) and health pre-screening within 2 business days.",
                  icon: FileText,
                },
                {
                  step: "2",
                  title: "Semen Analysis & Health Screening",
                  text: "You will be scheduled for semen parameter analysis and routine health screening tests.",
                  icon: HeartPulse,
                },
                {
                  step: "3",
                  title: "Cryogenic Quarantine",
                  text: "Mandatory 180-day cryogenic quarantine in liquid nitrogen is initiated after collection under Section 27 of ART Act 2021.",
                  icon: ShieldCheck,
                },
              ].map(({ step, title, text, icon: Icon }) => (
                <div
                  key={step}
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70 hover:bg-slate-50 transition"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#285b63]/10 border border-[#285b63]/20 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs text-[#285b63]">
                    <Icon className="w-4 h-4 text-[#285b63]" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs sm:text-sm font-bold text-slate-800">{title}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-teal-50/60 border border-teal-200/70 text-xs text-teal-900 flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-teal-700 shrink-0" />
            <span>Need help or have questions? Our Semen Bank clinical desk is available Monday through Saturday.</span>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link
              href="/"
              className="flex-1 text-center bg-[#285b63] hover:bg-[#1d464d] text-white text-xs sm:text-sm font-bold py-3 px-6 rounded-xl shadow-md shadow-[#285b63]/20 transition"
            >
              Back to Home
            </Link>
            <Link
              href="/contacts"
              className="flex-1 text-center border-2 border-[#285b63]/30 hover:border-[#285b63] text-[#285b63] hover:bg-[#edf3f1] text-xs sm:text-sm font-bold py-3 px-6 rounded-xl transition"
            >
              Contact Semen Bank Desk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
