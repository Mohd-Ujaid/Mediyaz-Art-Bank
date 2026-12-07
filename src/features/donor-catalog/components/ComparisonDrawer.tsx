"use client";

import React from "react";
import type { DonorProfile } from "@/lib/donor-catalog";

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
  if (comparedDonors.length === 0) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-[#1d3840] text-white py-3.5 px-4 sm:px-6 shadow-2xl border-t-2 border-[#ff7468] animate-in slide-in-from-bottom">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="text-xs font-bold uppercase tracking-wider text-[#95e0b9]">
            Compare Donors ({comparedDonors.length}/3):
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {comparedDonors.map((donor) => (
              <div
                key={donor.id}
                className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10 text-xs"
              >
                <span className="font-mono font-bold text-[#95e0b9]">{donor.donorCode}</span>
                <span className="text-gray-300">
                  ({donor.bloodType}, {donor.heightFormatted})
                </span>
                <button
                  type="button"
                  onClick={() => onToggleCompare(donor.id)}
                  aria-label={`Remove ${donor.donorCode} from comparison`}
                  className="text-gray-400 hover:text-white ml-1 font-bold"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs text-gray-300 hover:text-white underline"
          >
            Clear All
          </button>
          <button
            type="button"
            onClick={onOpenModal}
            className="px-5 py-2 rounded-xl bg-[#ff7468] text-white text-xs font-bold hover:bg-[#ff5d50] transition shadow-md flex items-center gap-1.5"
          >
            <span>View Comparison Matrix</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
