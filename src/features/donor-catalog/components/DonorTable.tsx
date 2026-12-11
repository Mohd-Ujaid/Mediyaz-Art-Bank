"use client";

import React from "react";
import Link from "next/link";
import { Check, Plus, CheckCircle2 } from "lucide-react";
import type { DonorProfile } from "@/lib/donor-catalog";

interface DonorTableProps {
  donors: DonorProfile[];
  comparedDonorIds: string[];
  onToggleCompare: (id: string) => void;
  onSelectProfile: (donor: DonorProfile) => void;
}

export function DonorTable({
  donors,
  comparedDonorIds,
  onToggleCompare,
  onSelectProfile,
}: DonorTableProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#1d3840]/12 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#edf5f2] text-[#162d34] font-semibold border-b border-[#1d3840]/12">
            <tr>
              <th className="py-3.5 px-4">Code &amp; Status</th>
              <th className="py-3.5 px-4">Type</th>
              <th className="py-3.5 px-4">Blood</th>
              <th className="py-3.5 px-4">Height / Age</th>
              <th className="py-3.5 px-4">Eyes / Skin</th>
              <th className="py-3.5 px-4">Education / Profession</th>
              <th className="py-3.5 px-4">Genetics</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1d3840]/10">
            {donors.map((donor) => {
              const isCompared = comparedDonorIds.includes(donor.id);
              const isEgg = donor.gameteType === "egg";
              return (
                <tr key={donor.id} className="hover:bg-[#faf7f0]/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-mono font-bold text-[#162d34] text-xs tabular-nums">
                      {donor.donorCode}
                    </div>
                    <div className="text-[11px] text-[#536c72] mt-0.5">
                      {donor.availabilityLabel}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap ${
                        isEgg
                          ? "bg-[#fdf1ef] text-[#a82f22]"
                          : "bg-[#edf5f2] text-[#1d3840]"
                      }`}
                    >
                      {isEgg ? "Oocyte" : "Semen"}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-[#c53b2c] text-sm">{donor.bloodType}</span>
                  </td>
                  <td className="py-3.5 px-4 tabular-nums">
                    <div className="font-semibold text-[#162d34]">{donor.heightFormatted}</div>
                    <div className="text-[11px] text-[#536c72]">{donor.age} yrs</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="text-[#162d34] font-medium">{donor.eyeColor}</div>
                    <div className="text-[#536c72]">{donor.skinTone}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-[#162d34] max-w-[180px] truncate">
                      {donor.degree}
                    </div>
                    <div className="text-[#536c72] max-w-[180px] truncate">{donor.profession}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="text-emerald-800 font-medium inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                      <span>Thalassemia Normal</span>
                    </div>
                    <div className="text-[#536c72] text-[11px] mt-0.5">
                      Karyotype {donor.geneticScreenings?.karyotype?.result || "Normal"}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleCompare(donor.id)}
                        aria-pressed={isCompared}
                        className={`focus-ring h-9 w-9 rounded-lg border inline-flex items-center justify-center transition-colors cursor-pointer ${
                          isCompared
                            ? "bg-[#1d3840] text-white border-[#1d3840]"
                            : "bg-white text-[#41595f] border-[#1d3840]/18 hover:bg-[#edf5f2]"
                        }`}
                        title={isCompared ? "Remove from comparison" : "Add to comparison"}
                        aria-label={`Compare ${donor.donorCode}`}
                      >
                        {isCompared ? (
                          <Check className="w-3.5 h-3.5 text-[#e3c582]" aria-hidden="true" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectProfile(donor)}
                        className="focus-ring min-h-[36px] px-3 py-1.5 rounded-lg border border-[#1d3840]/22 text-[#162d34] font-semibold hover:bg-[#edf5f2] transition-colors cursor-pointer"
                      >
                        Profile
                      </button>
                      <Link
                        href={`/donor-request?donor=${donor.donorCode}&type=${donor.gameteType}`}
                        className="focus-ring min-h-[36px] inline-flex items-center px-3 py-1.5 rounded-lg bg-[#c53b2c] hover:bg-[#a82f22] text-white font-semibold transition-colors"
                      >
                        Request
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
