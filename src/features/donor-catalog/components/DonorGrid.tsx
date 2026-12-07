"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { DonorProfile } from "@/lib/donor-catalog";

interface DonorGridProps {
  donors: DonorProfile[];
  comparedDonorIds: string[];
  onToggleCompare: (id: string) => void;
  onSelectProfile: (donor: DonorProfile) => void;
}

export function DonorGrid({
  donors,
  comparedDonorIds,
  onToggleCompare,
  onSelectProfile,
}: DonorGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
      {donors.map((donor) => {
        const isCompared = comparedDonorIds.includes(donor.id);
        return (
          <div
            key={donor.id}
            className="bg-white rounded-2xl border border-gray-200 shadow-xs hover:shadow-md transition duration-200 overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="p-5 pb-4 border-b border-gray-100 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-serif font-bold text-lg shadow-inner shrink-0 overflow-hidden"
                    style={{
                      background:
                        donor.gameteType === "egg"
                          ? "linear-gradient(135deg, #ff7468 0%, #e05b50 100%)"
                          : "linear-gradient(135deg, #285b63 0%, #173037 100%)",
                    }}
                  >
                    <Image
                      src={donor.gameteType === "egg" ? "/img/woman.png" : "/img/man.png"}
                      alt={donor.gameteType === "egg" ? "Oocyte Donor Profile" : "Semen Donor Profile"}
                      width={160}
                      height={160}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-[#1d3840] bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200 whitespace-nowrap">
                        {donor.donorCode}
                      </span>
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider whitespace-nowrap ${
                          donor.gameteType === "egg"
                            ? "bg-rose-50 text-rose-700 border border-rose-200"
                            : "bg-teal-50 text-[#285b63] border border-teal-200"
                        }`}
                      >
                        {donor.gameteType === "egg" ? "Oocyte Donor" : "Semen Donor"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-gray-500">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          donor.availability === "available" ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
                        }`}
                      />
                      <span className="whitespace-nowrap">
                        {donor.availability === "available" ? "Fresh Cycle Allocation" : "Cryo-Quarantined"}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleCompare(donor.id)}
                  className={`min-h-[44px] px-3 py-2 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 transition shrink-0 ${
                    isCompared
                      ? "bg-[#ff7468] text-white border-[#ff7468]"
                      : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                  }`}
                  title="Compare side-by-side"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={isCompared ? "M5 13l4 4L19 7" : "M12 4v16m8-8H4"}
                    />
                  </svg>
                  <span>{isCompared ? "Compared" : "Compare"}</span>
                </button>
              </div>

              <div className="p-4 py-3 bg-[#fbfdfc] border-b border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                <div className="bg-white p-2 rounded-xl border border-gray-100">
                  <div className="text-[10px] text-gray-400 uppercase font-semibold">Height</div>
                  <div className="text-xs font-bold text-[#285b63] mt-0.5 whitespace-nowrap">{donor.heightFormatted}</div>
                </div>
                <div className="bg-white p-2 rounded-xl border border-gray-100">
                  <div className="text-[10px] text-gray-400 uppercase font-semibold">Blood</div>
                  <div className="text-xs font-bold text-[#ff7468] mt-0.5">{donor.bloodType}</div>
                </div>
                <div className="bg-white p-2 rounded-xl border border-gray-100">
                  <div className="text-[10px] text-gray-400 uppercase font-semibold">Eyes</div>
                  <div className="text-xs font-bold text-gray-700 mt-0.5">{donor.eyeColor}</div>
                </div>
                <div className="bg-white p-2 rounded-xl border border-gray-100">
                  <div className="text-[10px] text-gray-400 uppercase font-semibold">Skin</div>
                  <div className="text-xs font-bold text-gray-700 mt-0.5">{donor.skinTone}</div>
                </div>
              </div>
            </div>

            <div className="p-4 pt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectProfile(donor)}
                className="flex-1 min-h-[44px] py-2.5 px-4 rounded-xl border border-[#285b63] text-[#285b63] text-xs font-bold hover:bg-[#edf3f1] transition inline-flex items-center justify-center text-center"
              >
                View Full Profile
              </button>
              <Link
                href={`/donor-request?donor=${donor.donorCode}&type=${donor.gameteType}`}
                className="min-h-[44px] py-2.5 px-4 rounded-xl bg-[#ff7468] text-white text-xs font-bold hover:bg-[#ff5d50] transition inline-flex items-center justify-center text-center shadow-xs"
              >
                Requisition
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
