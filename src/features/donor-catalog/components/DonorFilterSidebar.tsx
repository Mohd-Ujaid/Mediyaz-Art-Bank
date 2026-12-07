"use client";

import React from "react";
import type { DonorCatalogFilters } from "../types";

interface DonorFilterSidebarProps {
  filters: DonorCatalogFilters;
  activeFiltersCount: number;
  filteredCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  setAvailability: (val: string) => void;
  setBloodType: (val: string) => void;
  setEyeColor: (val: string) => void;
  setHairColor: (val: string) => void;
  setSkinTone: (val: string) => void;
  setEthnicity: (val: string) => void;
  setEducation: (val: string) => void;
  onResetAll: () => void;
}

function FilterSelectFields({
  filters,
  setAvailability,
  setBloodType,
  setEyeColor,
  setHairColor,
  setSkinTone,
  setEthnicity,
  setEducation,
}: Pick<
  DonorFilterSidebarProps,
  | "filters"
  | "setAvailability"
  | "setBloodType"
  | "setEyeColor"
  | "setHairColor"
  | "setSkinTone"
  | "setEthnicity"
  | "setEducation"
>) {
  return (
    <div className="space-y-5 text-xs">
      <div>
        <label className="block font-bold text-gray-700 uppercase tracking-wider mb-2">
          Availability Status
        </label>
        <select
          value={filters.availability}
          onChange={(e) => setAvailability(e.target.value)}
          className="w-full py-2 px-3 rounded-xl border border-gray-300 text-xs focus:outline-hidden focus:border-[#285b63]"
        >
          <option value="all">All Statuses</option>
          <option value="available">Available Immediately</option>
          <option value="quarantine">Pending Quarantine Release</option>
        </select>
      </div>

      <div>
        <label className="block font-bold text-gray-700 uppercase tracking-wider mb-2">
          Blood Group (ABO/Rh)
        </label>
        <select
          value={filters.bloodType}
          onChange={(e) => setBloodType(e.target.value)}
          className="w-full py-2 px-3 rounded-xl border border-gray-300 text-xs focus:outline-hidden focus:border-[#285b63]"
        >
          <option value="all">Any Blood Type</option>
          <option value="O+">O Positive (O+)</option>
          <option value="A+">A Positive (A+)</option>
          <option value="B+">B Positive (B+)</option>
          <option value="AB+">AB Positive (AB+)</option>
          <option value="O-">O Negative (O-)</option>
          <option value="A-">A Negative (A-)</option>
          <option value="B-">B Negative (B-)</option>
          <option value="AB-">AB Negative (AB-)</option>
        </select>
      </div>

      <div>
        <label className="block font-bold text-gray-700 uppercase tracking-wider mb-2">
          Eye Color
        </label>
        <select
          value={filters.eyeColor}
          onChange={(e) => setEyeColor(e.target.value)}
          className="w-full py-2 px-3 rounded-xl border border-gray-300 text-xs focus:outline-hidden focus:border-[#285b63]"
        >
          <option value="all">Any Eye Color</option>
          <option value="Dark Brown">Dark Brown</option>
          <option value="Black">Black</option>
          <option value="Hazel">Hazel / Light Brown</option>
        </select>
      </div>

      <div>
        <label className="block font-bold text-gray-700 uppercase tracking-wider mb-2">
          Hair Color
        </label>
        <select
          value={filters.hairColor}
          onChange={(e) => setHairColor(e.target.value)}
          className="w-full py-2 px-3 rounded-xl border border-gray-300 text-xs focus:outline-hidden focus:border-[#285b63]"
        >
          <option value="all">Any Hair Color</option>
          <option value="Black">Jet Black / Deep Black</option>
          <option value="Dark Brown">Dark Brown</option>
        </select>
      </div>

      <div>
        <label className="block font-bold text-gray-700 uppercase tracking-wider mb-2">
          Skin Complexion
        </label>
        <select
          value={filters.skinTone}
          onChange={(e) => setSkinTone(e.target.value)}
          className="w-full py-2 px-3 rounded-xl border border-gray-300 text-xs focus:outline-hidden focus:border-[#285b63]"
        >
          <option value="all">Any Complexion</option>
          <option value="Fair">Fair / Very Fair</option>
          <option value="Wheatish">Wheatish / Medium</option>
          <option value="Dusky">Dusky / Warm Wheatish</option>
        </select>
      </div>

      <div>
        <label className="block font-bold text-gray-700 uppercase tracking-wider mb-2">
          Indian Heritage / Region
        </label>
        <select
          value={filters.ethnicity}
          onChange={(e) => setEthnicity(e.target.value)}
          className="w-full py-2 px-3 rounded-xl border border-gray-300 text-xs focus:outline-hidden focus:border-[#285b63]"
        >
          <option value="all">Any Heritage</option>
          <option value="North Indian">North Indian</option>
          <option value="South Indian">South Indian</option>
          <option value="East Indian">East / Northeast Indian</option>
          <option value="West Indian">West Indian</option>
        </select>
      </div>

      <div>
        <label className="block font-bold text-gray-700 uppercase tracking-wider mb-2">
          Minimum Education
        </label>
        <select
          value={filters.education}
          onChange={(e) => setEducation(e.target.value)}
          className="w-full py-2 px-3 rounded-xl border border-gray-300 text-xs focus:outline-hidden focus:border-[#285b63]"
        >
          <option value="all">Any Degree Level</option>
          <option value="Bachelor's Degree">Bachelor&apos;s Degree or Higher</option>
          <option value="Master's Degree">Master&apos;s Degree or Higher</option>
          <option value="Doctorate">Doctorate / PhD</option>
        </select>
      </div>
    </div>
  );
}

export function DonorFilterSidebar(props: DonorFilterSidebarProps) {
  const { activeFiltersCount, filteredCount, mobileOpen, onCloseMobile, onResetAll } = props;

  return (
    <>
      <aside className="hidden lg:block space-y-6">
        <div className="bg-white rounded-2xl shadow-xs border border-gray-200 p-6 sticky top-28">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <h3 className="font-serif text-lg font-bold text-[#285b63] flex items-center gap-2">
              <svg className="w-5 h-5 text-[#ff7468]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                />
              </svg>
              Refine Criteria
            </h3>
            {activeFiltersCount > 0 && (
              <button type="button" onClick={onResetAll} className="text-xs font-bold text-[#ff7468] hover:underline">
                Clear All
              </button>
            )}
          </div>

          <div className="mt-4">
            <FilterSelectFields {...props} />
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 bg-[#edf3f1]/50 rounded-xl p-3 text-[11px] text-[#285b63] leading-relaxed">
            <span className="font-bold">Indian ART Act 2021:</span> All donors are strictly non-identifying. Full statutory profiles and clinical records are issued directly to your treating fertility center.
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-xs bg-white h-full p-6 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                <h3 className="font-serif text-lg font-bold text-[#285b63]">Filter Donors</h3>
                <button
                  type="button"
                  aria-label="Close filter drawer"
                  onClick={onCloseMobile}
                  className="text-gray-400 hover:text-gray-700 text-2xl"
                >
                  ✕
                </button>
              </div>
              <div className="mt-4">
                <FilterSelectFields {...props} />
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200 flex gap-3">
              <button
                type="button"
                onClick={onResetAll}
                className="flex-1 py-2.5 rounded-xl border border-gray-300 text-xs font-bold"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={onCloseMobile}
                className="flex-1 py-2.5 rounded-xl bg-[#285b63] text-white text-xs font-bold"
              >
                Apply ({filteredCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
