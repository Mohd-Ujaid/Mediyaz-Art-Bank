"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { SlidersHorizontal, X, ShieldCheck } from "lucide-react";
import type { DonorCatalogFilters } from "../types";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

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

const SELECT_CLS =
  "w-full min-h-[42px] py-2 px-3 rounded-xl border border-[#1d3840]/18 bg-[#faf7f0]/40 text-xs sm:text-[13px] font-medium text-[#162d34] focus:outline-none focus:bg-white focus:border-[#285b63] focus:ring-2 focus:ring-[#285b63]/20 transition-colors cursor-pointer";

const LABEL_CLS = "block text-xs font-semibold text-[#162d34] mb-1.5";

function FilterSelectFields({
  filters,
  setAvailability,
  setBloodType,
  setEyeColor,
  setHairColor,
  setSkinTone,
  setEthnicity,
  setEducation,
  idPrefix,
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
> & { idPrefix: string }) {
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor={`${idPrefix}-availability`} className={LABEL_CLS}>
          Availability Status
        </label>
        <select
          id={`${idPrefix}-availability`}
          value={filters.availability}
          onChange={(e) => setAvailability(e.target.value)}
          className={SELECT_CLS}
        >
          <option value="all">All Statuses</option>
          <option value="available">Available Immediately</option>
          <option value="quarantine">Pending Quarantine Release</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-blood`} className={LABEL_CLS}>
          Blood Group (ABO/Rh)
        </label>
        <select
          id={`${idPrefix}-blood`}
          value={filters.bloodType}
          onChange={(e) => setBloodType(e.target.value)}
          className={SELECT_CLS}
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
        <label htmlFor={`${idPrefix}-eye`} className={LABEL_CLS}>
          Eye Color
        </label>
        <select
          id={`${idPrefix}-eye`}
          value={filters.eyeColor}
          onChange={(e) => setEyeColor(e.target.value)}
          className={SELECT_CLS}
        >
          <option value="all">Any Eye Color</option>
          <option value="Dark Brown">Dark Brown</option>
          <option value="Black">Black</option>
          <option value="Hazel">Hazel / Light Brown</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-hair`} className={LABEL_CLS}>
          Hair Color
        </label>
        <select
          id={`${idPrefix}-hair`}
          value={filters.hairColor}
          onChange={(e) => setHairColor(e.target.value)}
          className={SELECT_CLS}
        >
          <option value="all">Any Hair Color</option>
          <option value="Black">Jet Black / Deep Black</option>
          <option value="Dark Brown">Dark Brown</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-skin`} className={LABEL_CLS}>
          Skin Complexion
        </label>
        <select
          id={`${idPrefix}-skin`}
          value={filters.skinTone}
          onChange={(e) => setSkinTone(e.target.value)}
          className={SELECT_CLS}
        >
          <option value="all">Any Complexion</option>
          <option value="Fair">Fair / Very Fair</option>
          <option value="Wheatish">Wheatish / Medium</option>
          <option value="Dusky">Dusky / Warm Wheatish</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-ethnicity`} className={LABEL_CLS}>
          Indian Heritage / Region
        </label>
        <select
          id={`${idPrefix}-ethnicity`}
          value={filters.ethnicity}
          onChange={(e) => setEthnicity(e.target.value)}
          className={SELECT_CLS}
        >
          <option value="all">Any Heritage</option>
          <option value="North Indian">North Indian</option>
          <option value="South Indian">South Indian</option>
          <option value="East Indian">East / Northeast Indian</option>
          <option value="West Indian">West Indian</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-education`} className={LABEL_CLS}>
          Minimum Education
        </label>
        <select
          id={`${idPrefix}-education`}
          value={filters.education}
          onChange={(e) => setEducation(e.target.value)}
          className={SELECT_CLS}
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

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseMobile();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  return (
    <MotionConfig reducedMotion="user">
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block">
        <div className="bg-white rounded-2xl border border-[#1d3840]/12 p-5 sticky top-[124px]">
          <div className="flex items-center justify-between pb-4 border-b border-[#1d3840]/10">
            <h2 className="font-editorial text-lg font-semibold text-[#162d34] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
              <span>Refine Criteria</span>
            </h2>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={onResetAll}
                className="focus-ring text-xs font-semibold text-[#c53b2c] hover:text-[#a82f22] underline underline-offset-4 rounded-sm cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>

          <div className="mt-4">
            <FilterSelectFields {...props} idPrefix="desktop" />
          </div>

          <div className="mt-5 pt-4 border-t border-[#1d3840]/10">
            <div className="bg-[#edf5f2] rounded-xl p-3.5 text-xs text-[#2c444a] leading-relaxed flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="font-semibold text-[#162d34]">ART Act 2021:</strong> All donors
                are strictly non-identifying. Full clinical dossiers are issued directly to your
                treating fertility center.
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Slide-Over Filter Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter Donors"
            className="lg:hidden fixed inset-0 z-50 flex justify-end"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-[#162d34]/55 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="relative z-10 w-full max-w-xs bg-white h-full p-5 overflow-y-auto flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#1d3840]/12">
                  <h2 className="font-editorial text-xl font-semibold text-[#162d34]">
                    Filter Donors
                  </h2>
                  <button
                    type="button"
                    aria-label="Close filter drawer"
                    onClick={onCloseMobile}
                    className="focus-ring h-11 w-11 rounded-xl inline-flex items-center justify-center text-[#536c72] hover:bg-[#edf5f2] hover:text-[#162d34] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-5">
                  <FilterSelectFields {...props} idPrefix="mobile" />
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-[#1d3840]/12 flex gap-2.5 pb-[env(safe-area-inset-bottom)]">
                <button
                  type="button"
                  onClick={onResetAll}
                  className="focus-ring flex-1 min-h-[44px] py-2.5 rounded-xl border border-[#1d3840]/20 text-[#162d34] text-sm font-semibold hover:bg-[#faf7f0] transition-colors cursor-pointer"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  className="focus-ring flex-1 min-h-[44px] py-2.5 rounded-xl bg-[#1d3840] hover:bg-[#162d34] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Show ({filteredCount})
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
