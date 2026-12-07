"use client";

import React from "react";
import type { DonorCatalogFilters, GameteFilter, ViewMode } from "../types";

interface DonorControlsBarProps {
  filters: DonorCatalogFilters;
  totalCatalogCount: number;
  activeFiltersCount: number;
  viewMode: ViewMode;
  setGameteType: (val: GameteFilter) => void;
  setAvailability: (val: string) => void;
  setBloodType: (val: string) => void;
  setEyeColor: (val: string) => void;
  setHairColor: (val: string) => void;
  setSkinTone: (val: string) => void;
  setEthnicity: (val: string) => void;
  setEducation: (val: string) => void;
  setSearchQuery: (val: string) => void;
  setSortBy: (val: string) => void;
  setViewMode: (val: ViewMode) => void;
  onOpenMobileFilters: () => void;
  onResetAll: () => void;
}

export function DonorControlsBar({
  filters,
  totalCatalogCount,
  activeFiltersCount,
  viewMode,
  setGameteType,
  setAvailability,
  setBloodType,
  setEyeColor,
  setHairColor,
  setSkinTone,
  setEthnicity,
  setEducation,
  setSearchQuery,
  setSortBy,
  setViewMode,
  onOpenMobileFilters,
  onResetAll,
}: DonorControlsBarProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xs border border-gray-200 p-4 sm:p-5 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setGameteType("all")}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition inline-flex items-center justify-center ${
              filters.gameteType === "all"
                ? "bg-[#285b63] text-white shadow-xs"
                : "bg-[#edf3f1] text-[#285b63] hover:bg-gray-200"
            }`}
          >
            All Donors ({totalCatalogCount})
          </button>
          <button
            type="button"
            onClick={() => setGameteType("egg")}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition inline-flex items-center justify-center gap-1.5 ${
              filters.gameteType === "egg"
                ? "bg-[#ff7468] text-white shadow-xs"
                : "bg-[#edf3f1] text-[#285b63] hover:bg-gray-200"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            Egg Donors (Oocytes)
          </button>
          <button
            type="button"
            onClick={() => setGameteType("sperm")}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition inline-flex items-center justify-center gap-1.5 ${
              filters.gameteType === "sperm"
                ? "bg-[#285b63] text-white shadow-xs"
                : "bg-[#edf3f1] text-[#285b63] hover:bg-gray-200"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-teal-400" />
            Sperm Donors (Semen)
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 w-full lg:w-auto">
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              aria-label="Search donor profiles"
              placeholder="Search code, profession, heritage..."
              value={filters.searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[44px] pl-9 pr-9 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-hidden focus:border-[#285b63] focus:ring-1 focus:ring-[#285b63]"
            />
            <svg
              className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {filters.searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center text-sm text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-start gap-2.5 w-full sm:w-auto">
            <div className="flex items-center gap-2 flex-1 sm:flex-initial">
              <span className="text-xs text-gray-500 hidden sm:inline">Sort:</span>
              <select
                aria-label="Sort donor profiles"
                value={filters.sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full sm:w-auto min-h-[44px] py-2.5 px-3 rounded-xl border border-gray-300 text-xs font-medium text-gray-700 bg-white focus:outline-hidden focus:border-[#285b63]"
              >
                <option value="featured">Featured Order</option>
                <option value="height-desc">Height: Tallest First</option>
                <option value="height-asc">Height: Shortest First</option>
                <option value="age-asc">Age: Youngest First</option>
                <option value="age-desc">Age: Oldest First</option>
              </select>
            </div>

            <div className="hidden sm:flex items-center border border-gray-300 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              title="Grid View"
              aria-label="Grid View"
              className={`p-2 text-xs font-bold transition ${
                viewMode === "grid" ? "bg-[#285b63] text-white" : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              title="List View"
              aria-label="List View"
              className={`p-2 text-xs font-bold transition ${
                viewMode === "list" ? "bg-[#285b63] text-white" : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenMobileFilters}
            className="lg:hidden min-h-[44px] px-4 py-2.5 rounded-xl bg-[#edf3f1] text-[#285b63] text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:bg-gray-200 shrink-0"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
          </button>
          </div>
        </div>
      </div>

      {activeFiltersCount > 0 && (
        <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap items-center gap-2">
          <span className="text-xs text-gray-500">Active Filters:</span>
          {filters.gameteType !== "all" && (
            <FilterChip
              label={`${filters.gameteType === "egg" ? "Oocytes" : "Semen"} Donors`}
              onRemove={() => setGameteType("all")}
            />
          )}
          {filters.availability !== "all" && (
            <FilterChip label={`Status: ${filters.availability}`} onRemove={() => setAvailability("all")} />
          )}
          {filters.bloodType !== "all" && (
            <FilterChip label={`Blood: ${filters.bloodType}`} onRemove={() => setBloodType("all")} />
          )}
          {filters.eyeColor !== "all" && (
            <FilterChip label={`Eyes: ${filters.eyeColor}`} onRemove={() => setEyeColor("all")} />
          )}
          {filters.hairColor !== "all" && (
            <FilterChip label={`Hair: ${filters.hairColor}`} onRemove={() => setHairColor("all")} />
          )}
          {filters.skinTone !== "all" && (
            <FilterChip label={`Skin: ${filters.skinTone}`} onRemove={() => setSkinTone("all")} />
          )}
          {filters.ethnicity !== "all" && (
            <FilterChip label={`Heritage: ${filters.ethnicity}`} onRemove={() => setEthnicity("all")} />
          )}
          {filters.education !== "all" && (
            <FilterChip label={`Education: ${filters.education}`} onRemove={() => setEducation("all")} />
          )}
          {filters.searchQuery && (
            <FilterChip label={`Search: "${filters.searchQuery}"`} onRemove={() => setSearchQuery("")} />
          )}
          <button
            type="button"
            onClick={onResetAll}
            className="text-xs font-bold text-[#ff7468] hover:underline ml-2"
          >
            Reset All
          </button>
        </div>
      )}
    </div>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#285b63]/10 text-[#285b63]">
      {label}
      <button type="button" onClick={onRemove} aria-label={`Remove ${label}`} className="hover:text-red-500">
        ×
      </button>
    </span>
  );
}
