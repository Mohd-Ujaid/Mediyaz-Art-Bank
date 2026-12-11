"use client";

import React from "react";
import { motion, MotionConfig } from "framer-motion";
import { Search, X, SlidersHorizontal } from "lucide-react";
import type { DonorCatalogFilters, GameteFilter } from "../types";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface DonorControlsBarProps {
  filters: DonorCatalogFilters;
  totalCatalogCount: number;
  activeFiltersCount: number;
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
  onOpenMobileFilters: () => void;
  onResetAll: () => void;
}

export function DonorControlsBar({
  filters,
  totalCatalogCount,
  activeFiltersCount,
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
  onOpenMobileFilters,
  onResetAll,
}: DonorControlsBarProps) {
  const gameteSegments: { id: GameteFilter; label: string; dotColor?: string }[] = [
    { id: "all", label: `All Donors (${totalCatalogCount})` },
    { id: "egg", label: "Egg Donors", dotColor: "bg-[#c53b2c]" },
    { id: "sperm", label: "Sperm Donors", dotColor: "bg-[#285b63]" },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-white rounded-2xl border border-[#1d3840]/12 p-4 sm:p-5 mb-6">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          {/* Segmented Gamete Filter */}
          <div
            role="group"
            aria-label="Filter by gamete type"
            className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#edf5f2] self-start"
          >
            {gameteSegments.map((seg) => {
              const isActive = filters.gameteType === seg.id;
              return (
                <button
                  key={seg.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setGameteType(seg.id)}
                  className={`focus-ring relative min-h-[44px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-[13px] font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                    isActive ? "text-white" : "text-[#162d34] hover:text-[#285b63]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="gamete-segment-pill"
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      className={`absolute inset-0 rounded-lg ${
                        seg.id === "egg" ? "bg-[#c53b2c]" : "bg-[#1d3840]"
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
                    {seg.dotColor && (
                      <span
                        className={`w-2 h-2 rounded-full ${isActive ? "bg-white/90" : seg.dotColor}`}
                        aria-hidden="true"
                      />
                    )}
                    {seg.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search, Sort, View Mode & Mobile Filter Trigger */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full xl:w-auto">
            <div className="relative w-full sm:w-64 lg:w-72">
              <Search
                className="w-4 h-4 text-[#536c72] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Search donor profiles"
                placeholder="Code, profession, heritage…"
                value={filters.searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-xl border border-[#1d3840]/18 bg-[#faf7f0]/40 text-xs sm:text-[13px] text-[#162d34] placeholder:text-[#536c72] focus:outline-none focus:bg-white focus:border-[#285b63] focus:ring-2 focus:ring-[#285b63]/20 transition-colors"
              />
              {filters.searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="focus-ring absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-lg flex items-center justify-center text-[#536c72] hover:text-[#162d34] hover:bg-[#edf5f2] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-start gap-2.5 w-full sm:w-auto">
              <div className="flex items-center gap-2 flex-1 sm:flex-initial">
                <label htmlFor="donor-sort" className="text-xs font-medium text-[#536c72] hidden sm:inline">
                  Sort
                </label>
                <select
                  id="donor-sort"
                  aria-label="Sort donor profiles"
                  value={filters.sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full sm:w-auto min-h-[44px] py-2.5 px-3 rounded-xl border border-[#1d3840]/18 text-xs sm:text-[13px] font-medium text-[#162d34] bg-white focus:outline-none focus:border-[#285b63] focus:ring-2 focus:ring-[#285b63]/20 cursor-pointer"
                >
                  <option value="featured">Featured Order</option>
                  <option value="height-desc">Height: Tallest First</option>
                  <option value="height-asc">Height: Shortest First</option>
                  <option value="age-asc">Age: Youngest First</option>
                  <option value="age-desc">Age: Oldest First</option>
                </select>
              </div>

              {/* Mobile Filter Drawer Trigger */}
              <button
                type="button"
                onClick={onOpenMobileFilters}
                className="focus-ring lg:hidden min-h-[44px] px-4 py-2.5 rounded-xl bg-[#1d3840] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#162d34] shrink-0 transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#e3c582]" aria-hidden="true" />
                <span>Filters{activeFiltersCount > 0 ? ` (${activeFiltersCount})` : ""}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeFiltersCount > 0 && (
          <div className="mt-4 pt-3.5 border-t border-[#1d3840]/10 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#536c72] mr-0.5">Active:</span>
            {filters.gameteType !== "all" && (
              <FilterChip
                label={`${filters.gameteType === "egg" ? "Oocyte" : "Semen"} Donors`}
                onRemove={() => setGameteType("all")}
              />
            )}
            {filters.availability !== "all" && (
              <FilterChip
                label={`Status: ${filters.availability}`}
                onRemove={() => setAvailability("all")}
              />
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
              <FilterChip
                label={`Heritage: ${filters.ethnicity}`}
                onRemove={() => setEthnicity("all")}
              />
            )}
            {filters.education !== "all" && (
              <FilterChip
                label={`Education: ${filters.education}`}
                onRemove={() => setEducation("all")}
              />
            )}
            {filters.searchQuery && (
              <FilterChip
                label={`Search: "${filters.searchQuery}"`}
                onRemove={() => setSearchQuery("")}
              />
            )}
            <button
              type="button"
              onClick={onResetAll}
              className="focus-ring text-xs font-semibold text-[#c53b2c] hover:text-[#a82f22] underline underline-offset-4 ml-1 px-1 py-0.5 rounded-sm cursor-pointer"
            >
              Reset All
            </button>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full text-xs font-medium bg-[#edf5f2] text-[#162d34]">
      <span>{label}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="focus-ring h-5 w-5 rounded-full inline-flex items-center justify-center text-[#536c72] hover:bg-[#1d3840]/10 hover:text-[#c53b2c] transition-colors cursor-pointer"
      >
        <X className="w-3 h-3" aria-hidden="true" />
      </button>
    </span>
  );
}
