"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, Plus, GraduationCap, MapPin, ArrowRight } from "lucide-react";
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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {donors.map((donor) => {
        const isCompared = comparedDonorIds.includes(donor.id);
        const isEgg = donor.gameteType === "egg";
        return (
          <article
            key={donor.id}
            className="group bg-white rounded-2xl border border-[#1d3840]/12 hover:border-[#285b63]/40 transition-colors duration-200 overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Header: Avatar, Code, Type & Compare */}
              <div className="p-4 sm:p-5 pb-3.5 sm:pb-4 flex items-start justify-between gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProfile(donor)}
                  className="focus-ring flex items-center gap-3 sm:gap-3.5 min-w-0 text-left rounded-xl cursor-pointer group/head"
                >
                  <div
                    className={`w-14 h-14 sm:w-[72px] sm:h-[72px] rounded-xl shrink-0 overflow-hidden ${
                      isEgg ? "bg-[#faf7f0]" : "bg-[#edf5f2]"
                    }`}
                  >
                    <Image
                      src={isEgg ? "/img/woman.png" : "/img/man.png"}
                      alt={isEgg ? "Oocyte Donor Profile" : "Semen Donor Profile"}
                      width={144}
                      height={144}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover/head:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-[#162d34] group-hover/head:text-[#c53b2c] bg-[#edf5f2] px-2.5 py-0.5 rounded-md tabular-nums whitespace-nowrap transition-colors">
                        {donor.donorCode}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap ${
                          isEgg
                            ? "bg-[#fdf1ef] text-[#a82f22]"
                            : "bg-[#edf5f2] text-[#1d3840]"
                        }`}
                      >
                        {isEgg ? "Oocyte Donor" : "Semen Donor"}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 mt-1.5 sm:mt-2 text-xs text-[#41595f]">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          donor.availability === "available" ? "bg-emerald-600" : "bg-amber-600"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        {donor.availability === "available"
                          ? "Fresh Cycle Allocation"
                          : "Cryo-Quarantined"}
                      </span>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleCompare(donor.id)}
                  aria-pressed={isCompared}
                  className={`focus-ring min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer ${
                    isCompared
                      ? "bg-[#1d3840] text-white border-[#1d3840]"
                      : "bg-white text-[#41595f] border-[#1d3840]/18 hover:bg-[#edf5f2] hover:text-[#162d34]"
                  }`}
                  title="Compare side-by-side"
                >
                  {isCompared ? (
                    <Check className="w-3.5 h-3.5 text-[#e3c582]" aria-hidden="true" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span className="hidden xs:inline sm:inline">{isCompared ? "Added" : "Compare"}</span>
                </button>
              </div>

              {/* Quick Phenotypic Spec Strip */}
              <dl className="mx-5 py-3 px-3.5 rounded-xl bg-[#faf7f0] grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                <div>
                  <dt className="text-[11px] text-[#536c72] font-medium">Height</dt>
                  <dd className="text-xs sm:text-[13px] font-semibold text-[#162d34] mt-0.5 tabular-nums whitespace-nowrap">
                    {donor.heightFormatted}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#536c72] font-medium">Blood</dt>
                  <dd className="text-xs sm:text-[13px] font-semibold text-[#c53b2c] mt-0.5">
                    {donor.bloodType}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#536c72] font-medium">Eyes</dt>
                  <dd className="text-xs sm:text-[13px] font-semibold text-[#162d34] mt-0.5 truncate">
                    {donor.eyeColor}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#536c72] font-medium">Complexion</dt>
                  <dd className="text-xs sm:text-[13px] font-semibold text-[#162d34] mt-0.5 truncate">
                    {donor.skinTone}
                  </dd>
                </div>
              </dl>

              {/* Background Summary */}
              <div className="px-5 pt-3.5 pb-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#41595f]">
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <GraduationCap className="w-3.5 h-3.5 text-[#285b63] shrink-0" aria-hidden="true" />
                  <span className="truncate">{donor.degree}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <MapPin className="w-3.5 h-3.5 text-[#285b63] shrink-0" aria-hidden="true" />
                  <span className="truncate">{donor.ethnicity}</span>
                </span>
              </div>
            </div>

            {/* Card Footer Actions */}
            <div className="p-5 pt-4 mt-2 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onSelectProfile(donor)}
                className="focus-ring flex-1 min-h-[44px] py-2.5 px-4 rounded-xl border border-[#1d3840]/22 bg-white hover:bg-[#edf5f2] text-[#162d34] text-xs sm:text-[13px] font-semibold transition-colors inline-flex items-center justify-center text-center cursor-pointer"
              >
                View Full Profile
              </button>
              <Link
                href={`/donor-request?donor=${donor.donorCode}&type=${donor.gameteType}`}
                className="focus-ring min-h-[44px] py-2.5 px-4 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] text-white text-xs sm:text-[13px] font-semibold transition-colors inline-flex items-center justify-center gap-1.5 text-center whitespace-nowrap"
              >
                <span>Request</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
