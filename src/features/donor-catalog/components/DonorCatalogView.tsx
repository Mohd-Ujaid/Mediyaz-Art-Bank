"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useDonorCatalog } from "../hooks/useDonorCatalog";
import type { GameteFilter } from "../types";
import { DonorControlsBar } from "./DonorControlsBar";
import { DonorFilterSidebar } from "./DonorFilterSidebar";
import { DonorGrid } from "./DonorGrid";
import { DonorTable } from "./DonorTable";
import { ComparisonDrawer } from "./ComparisonDrawer";
import { StatutoryProtocolsSection } from "./StatutoryProtocolsSection";

const ComparisonMatrixModal = dynamic(
  () => import("./ComparisonMatrixModal").then((m) => m.ComparisonMatrixModal),
  { ssr: false }
);
const DonorProfileModal = dynamic(
  () => import("./DonorProfileModal").then((m) => m.DonorProfileModal),
  { ssr: false }
);

export function DonorCatalogView({ initialGameteType }: { initialGameteType?: GameteFilter }) {
  const searchParams = useSearchParams();
  const paramType = searchParams?.get("type") || searchParams?.get("gameteType");

  const {
    filters,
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
    viewMode,
    setViewMode,
    mobileFiltersOpen,
    setMobileFiltersOpen,
    comparedDonorIds,
    setComparedDonorIds,
    comparedDonors,
    showComparisonModal,
    setShowComparisonModal,
    activeDonorProfile,
    setActiveDonorProfile,
    activeProfileTab,
    setActiveProfileTab,
    catalogDonors,
    filteredDonors,
    isLoading,
    loadError,
    toggleCompare,
    resetAllFilters,
    activeFiltersCount,
  } = useDonorCatalog(initialGameteType, paramType);

  return (
    <div className="min-h-screen bg-[#f8faf9] text-[#333] pb-20">
      <section className="bg-gradient-to-r from-[#173037] via-[#214b53] to-[#285b63] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-[#2d636b]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight">
              Find Your Donor Match
            </h1>
            <p className="mt-3 text-sm sm:text-base text-gray-200 leading-relaxed">
              Explore medical-grade vitrified oocyte (egg) and cryo-quarantined semen (sperm) donor profiles. Every donor is rigorously screened with Thalassemia HPLC, 550-band chromosomal karyotype, infectious serology, and verified 3-generation medical pedigrees.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <DonorControlsBar
          filters={filters}
          totalCatalogCount={catalogDonors.length}
          activeFiltersCount={activeFiltersCount}
          viewMode={viewMode}
          setGameteType={setGameteType}
          setAvailability={setAvailability}
          setBloodType={setBloodType}
          setEyeColor={setEyeColor}
          setHairColor={setHairColor}
          setSkinTone={setSkinTone}
          setEthnicity={setEthnicity}
          setEducation={setEducation}
          setSearchQuery={setSearchQuery}
          setSortBy={setSortBy}
          setViewMode={setViewMode}
          onOpenMobileFilters={() => setMobileFiltersOpen(true)}
          onResetAll={resetAllFilters}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-8">
          <DonorFilterSidebar
            filters={filters}
            activeFiltersCount={activeFiltersCount}
            filteredCount={filteredDonors.length}
            mobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
            setAvailability={setAvailability}
            setBloodType={setBloodType}
            setEyeColor={setEyeColor}
            setHairColor={setHairColor}
            setSkinTone={setSkinTone}
            setEthnicity={setEthnicity}
            setEducation={setEducation}
            onResetAll={resetAllFilters}
          />

          <div className="min-w-0">
            <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
              <div className="text-xs sm:text-sm text-gray-600">
                Showing <strong className="text-[#285b63]">{filteredDonors.length}</strong> of{" "}
                {catalogDonors.length} verified clinical profiles
                {isLoading && (
                  <span className="ml-2 text-xs text-gray-400">(Syncing live registry…)</span>
                )}
              </div>
              {comparedDonorIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowComparisonModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#ff7468] text-white text-xs font-bold hover:bg-[#ff5d50] transition shadow-xs"
                >
                  <span>Compare Selected ({comparedDonorIds.length}/3)</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>

            {loadError && (
              <div className="mb-4 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs">
                {loadError}
              </div>
            )}

            {filteredDonors.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-[#edf3f1] text-[#285b63] flex items-center justify-center mx-auto text-2xl mb-4">
                  🔍
                </div>
                <h3 className="font-serif text-xl font-bold text-[#285b63] mb-2">
                  No matching donor profiles found
                </h3>
                <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
                  We could not find any donors matching your specific combination of criteria. Try loosening some filters or contacting our match desk for personalized clinical allocations.
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="px-5 py-2.5 rounded-xl bg-[#285b63] text-white text-xs font-bold hover:bg-[#1f484f] transition"
                  >
                    Clear All Filters
                  </button>
                  <Link
                    href="/contacts"
                    className="px-5 py-2.5 rounded-xl border border-[#285b63] text-[#285b63] text-xs font-bold hover:bg-[#edf3f1] transition"
                  >
                    Contact Match Desk
                  </Link>
                </div>
              </div>
            ) : viewMode === "grid" ? (
              <DonorGrid
                donors={filteredDonors}
                comparedDonorIds={comparedDonorIds}
                onToggleCompare={toggleCompare}
                onSelectProfile={(donor) => {
                  setActiveDonorProfile(donor);
                  setActiveProfileTab("phenotype");
                }}
              />
            ) : (
              <DonorTable
                donors={filteredDonors}
                comparedDonorIds={comparedDonorIds}
                onToggleCompare={toggleCompare}
                onSelectProfile={(donor) => {
                  setActiveDonorProfile(donor);
                  setActiveProfileTab("phenotype");
                }}
              />
            )}
          </div>
        </div>
      </div>

      <ComparisonDrawer
        comparedDonors={comparedDonors}
        onToggleCompare={toggleCompare}
        onClearAll={() => setComparedDonorIds([])}
        onOpenModal={() => setShowComparisonModal(true)}
      />

      {showComparisonModal && (
        <ComparisonMatrixModal
          open={showComparisonModal}
          comparedDonors={comparedDonors}
          onClose={() => setShowComparisonModal(false)}
        />
      )}

      {activeDonorProfile && (
        <DonorProfileModal
          donor={activeDonorProfile}
          activeTab={activeProfileTab}
          isCompared={comparedDonorIds.includes(activeDonorProfile.id)}
          onChangeTab={setActiveProfileTab}
          onToggleCompare={toggleCompare}
          onClose={() => setActiveDonorProfile(null)}
        />
      )}

      <StatutoryProtocolsSection />
    </div>
  );
}
