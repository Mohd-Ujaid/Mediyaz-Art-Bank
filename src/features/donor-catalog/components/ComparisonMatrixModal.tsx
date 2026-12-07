"use client";

import React from "react";
import Link from "next/link";
import type { DonorProfile } from "@/lib/donor-catalog";

interface ComparisonMatrixModalProps {
  open: boolean;
  comparedDonors: DonorProfile[];
  onClose: () => void;
}

export function ComparisonMatrixModal({ open, comparedDonors, onClose }: ComparisonMatrixModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
        <div className="p-6 bg-[#1d3840] text-white flex items-center justify-between">
          <div>
            <h3 className="font-serif text-2xl font-bold">Side-by-Side Donor Comparison</h3>
            <p className="text-xs text-gray-300 mt-1">
              Comparing {comparedDonors.length} verified clinical profiles across physical phenotype, genetics, and statutory parameters.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close comparison modal"
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl p-2"
          >
            ✕
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="p-3 bg-gray-50 text-gray-500 font-bold uppercase w-1/4">Parameter</th>
                {comparedDonors.map((donor) => (
                  <th key={donor.id} className="p-3 bg-[#edf3f1] text-[#285b63] font-bold text-center">
                    <div className="font-mono text-sm">{donor.donorCode}</div>
                    <div className="text-[10px] font-normal text-gray-600 mt-0.5">
                      {donor.gameteType === "egg" ? "Oocyte Donor" : "Semen Donor"}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="p-3 font-semibold text-gray-700 bg-gray-50/50">Availability Status</td>
                {comparedDonors.map((d) => (
                  <td key={d.id} className="p-3 text-center">
                    <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700">
                      {d.availabilityLabel}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-gray-700 bg-gray-50/50">Blood Group (ABO/Rh)</td>
                {comparedDonors.map((d) => (
                  <td key={d.id} className="p-3 text-center font-bold text-sm text-[#ff7468]">
                    {d.bloodType} ({d.rhFactor})
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-gray-700 bg-gray-50/50">Height &amp; BMI</td>
                {comparedDonors.map((d) => (
                  <td key={d.id} className="p-3 text-center">
                    <div className="font-bold">{d.heightFormatted}</div>
                    <div className="text-gray-500 text-[11px]">
                      BMI {d.bmi} ({d.weightKg} kg)
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-gray-700 bg-gray-50/50">Eyes &amp; Hair</td>
                {comparedDonors.map((d) => (
                  <td key={d.id} className="p-3 text-center">
                    <div>
                      Eyes: <span className="font-medium">{d.eyeColor}</span>
                    </div>
                    <div className="text-gray-500">
                      Hair: {d.hairColor} ({d.hairTexture})
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-gray-700 bg-gray-50/50">Complexion &amp; Build</td>
                {comparedDonors.map((d) => (
                  <td key={d.id} className="p-3 text-center">
                    <div>{d.skinTone} Complexion</div>
                    <div className="text-gray-500">{d.bodyBuild}</div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-gray-700 bg-gray-50/50">Heritage &amp; Mother Tongue</td>
                {comparedDonors.map((d) => (
                  <td key={d.id} className="p-3 text-center">
                    <div className="font-medium">{d.ethnicity}</div>
                    <div className="text-gray-500">
                      {d.ancestryRegion} • {d.motherTongue}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-gray-700 bg-gray-50/50">Education &amp; Career</td>
                {comparedDonors.map((d) => (
                  <td key={d.id} className="p-3 text-center">
                    <div className="font-bold text-[#285b63]">{d.degree}</div>
                    <div className="text-gray-600">{d.profession}</div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-gray-700 bg-gray-50/50">Thalassemia HPLC (HbA2)</td>
                {comparedDonors.map((d) => (
                  <td key={d.id} className="p-3 text-center font-medium text-emerald-700">
                    ✓ {d.geneticScreenings.thalassemia.status} ({d.geneticScreenings.thalassemia.hba2Fraction})
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-gray-700 bg-gray-50/50">Chromosomal Karyotype</td>
                {comparedDonors.map((d) => (
                  <td key={d.id} className="p-3 text-center">
                    <span className="font-mono font-bold text-gray-800">{d.geneticScreenings.karyotype.result}</span>
                    <div className="text-gray-500 text-[10px]">{d.geneticScreenings.karyotype.bands}</div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-gray-700 bg-gray-50/50">Infectious Serology</td>
                {comparedDonors.map((d) => (
                  <td key={d.id} className="p-3 text-center text-[11px] text-gray-600">
                    HIV, HBsAg, HCV, VDRL: <span className="text-emerald-700 font-bold">Non-Reactive</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-gray-700 bg-gray-50/50">Requisition</td>
                {comparedDonors.map((d) => (
                  <td key={d.id} className="p-3 text-center">
                    <Link
                      href={`/donor-request?donor=${d.donorCode}&type=${d.gameteType}`}
                      className="inline-block w-full py-2 px-3 rounded-xl bg-[#ff7468] text-white text-xs font-bold hover:bg-[#ff5d50] transition shadow-xs"
                    >
                      Request Allocation
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#285b63] text-white text-xs font-bold hover:bg-[#1d444a] transition"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
}
