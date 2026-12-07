"use client";

import React from "react";
import Link from "next/link";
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
    <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#edf3f1] text-[#285b63] uppercase tracking-wider font-semibold border-b border-gray-200">
            <tr>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Type</th>
              <th className="py-3.5 px-4">Blood</th>
              <th className="py-3.5 px-4">Height / Age</th>
              <th className="py-3.5 px-4">Eyes / Complexion</th>
              <th className="py-3.5 px-4">Education / Profession</th>
              <th className="py-3.5 px-4">Genetics</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {donors.map((donor) => {
              const isCompared = comparedDonorIds.includes(donor.id);
              return (
                <tr key={donor.id} className="hover:bg-gray-50/80 transition">
                  <td className="py-3.5 px-4">
                    <div className="font-mono font-bold text-[#1d3840] text-[11px]">{donor.donorCode}</div>
                    <div className="text-[10px] text-gray-400">{donor.availabilityLabel}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        donor.gameteType === "egg"
                          ? "bg-rose-50 text-rose-700 border border-rose-200"
                          : "bg-teal-50 text-[#285b63] border border-teal-200"
                      }`}
                    >
                      {donor.gameteType === "egg" ? "Oocyte" : "Semen"}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-[#ff7468] text-sm">{donor.bloodType}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-gray-800">{donor.heightFormatted}</div>
                    <div className="text-[11px] text-gray-500">{donor.age} yrs</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div>{donor.eyeColor} eyes</div>
                    <div className="text-gray-500">{donor.skinTone}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-gray-900 max-w-[180px] truncate">{donor.degree}</div>
                    <div className="text-gray-500 max-w-[180px] truncate">{donor.profession}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="text-emerald-700 font-medium">✓ Thalassemia Normal</div>
                    <div className="text-gray-500 text-[11px]">
                      Karyotype {donor.geneticScreenings?.karyotype?.result || "Normal"}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleCompare(donor.id)}
                        className={`p-1.5 rounded-lg border text-xs font-medium ${
                          isCompared ? "bg-[#ff7468] text-white border-[#ff7468]" : "bg-gray-50 text-gray-600 border-gray-200"
                        }`}
                        title="Compare"
                        aria-label={`Compare ${donor.donorCode}`}
                      >
                        {isCompared ? "✓" : "+"}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectProfile(donor)}
                        className="px-3 py-1.5 rounded-lg border border-[#285b63] text-[#285b63] font-bold hover:bg-[#edf3f1]"
                      >
                        Profile
                      </button>
                      <Link
                        href={`/donor-request?donor=${donor.donorCode}&type=${donor.gameteType}`}
                        className="px-3 py-1.5 rounded-lg bg-[#ff7468] text-white font-bold hover:bg-[#ff5d50]"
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
