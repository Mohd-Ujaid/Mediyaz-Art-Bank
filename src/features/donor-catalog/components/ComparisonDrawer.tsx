"use client";

import React from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import type { DonorProfile } from "@/lib/donor-catalog";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ComparisonDrawerProps {
  comparedDonors: DonorProfile[];
  onToggleCompare: (id: string) => void;
  onClearAll: () => void;
  onOpenModal: () => void;
}

export function ComparisonDrawer({
  comparedDonors,
  onToggleCompare,
  onClearAll,
  onOpenModal,
}: ComparisonDrawerProps) {
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {comparedDonors.length > 0 && (
          <motion.div
            initial={{ y: "100%", opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.9 }}
            transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
            className="fixed bottom-0 inset-x-0 z-40 bg-[#162d34] text-[#f8f6f1] py-3.5 px-4 sm:px-6 pb-[max(0.875rem,env(safe-area-inset-bottom))] border-t border-[#e3c582]/40 shadow-[0_-12px_36px_-12px_rgba(22,45,52,0.45)]"
          >
            <div className="mx-auto max-w-[84rem] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="text-xs font-semibold text-[#e3c582] tabular-nums">
                  Compare ({comparedDonors.length}/3):
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {comparedDonors.map((donor) => (
                    <div
                      key={donor.id}
                      className="inline-flex items-center gap-2 bg-white/10 pl-3 pr-1.5 py-1 rounded-xl border border-white/12 text-xs"
                    >
                      <span className="font-mono font-bold text-[#f8f6f1] tabular-nums">
                        {donor.donorCode}
                      </span>
                      <span className="text-[#cbe0e3]">
                        {donor.bloodType} · {donor.heightFormatted}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleCompare(donor.id)}
                        aria-label={`Remove ${donor.donorCode} from comparison`}
                        className="h-6 w-6 rounded-lg inline-flex items-center justify-center text-[#9ab5ba] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-xs font-medium text-[#cbe0e3] hover:text-white underline underline-offset-4 px-2 py-2 cursor-pointer"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={onOpenModal}
                  className="min-h-[42px] px-5 py-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3c582] focus-visible:ring-offset-2 focus-visible:ring-offset-[#162d34]"
                >
                  <span>View Comparison Matrix</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
