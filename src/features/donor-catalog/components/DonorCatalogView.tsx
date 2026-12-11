"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  ChevronRight,
  SearchX,
  ArrowRight,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useDonorCatalog } from "../hooks/useDonorCatalog";
import type { GameteFilter } from "../types";
import { DonorControlsBar } from "./DonorControlsBar";
import { DonorFilterSidebar } from "./DonorFilterSidebar";
import { DonorGrid } from "./DonorGrid";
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
    <div className="font-body min-h-screen bg-[#faf7f0]/55 text-[#162d34] pb-24">
      {/* ================= CLINICAL CATALOG HEADER ================= */}
      <section className="bg-[#162d34] text-[#f8f6f1] border-b border-white/10">
        <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#9ab5ba]">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#f8f6f1] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3c582]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li aria-current="page" className="text-[#f8f6f1] font-semibold">
                Verified Donor Catalog
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="mb-3.5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/8 border border-white/15 text-[#e3c582] text-xs font-semibold tracking-wide">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ART (Regulation) Act, 2021 · Non-Identifying Registry
                </span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[3rem] font-semibold leading-[1.1] tracking-[-0.02em] text-[#f8f6f1] text-balance">
                Find Your Donor Match
              </h1>
              <p className="mt-3.5 text-sm sm:text-[15.5px] text-[#cbe0e3] leading-relaxed max-w-[62ch]">
                Explore medical-grade vitrified oocyte (egg) and cryo-quarantined semen (sperm)
                donor profiles. Every donor is rigorously screened with Thalassemia HPLC, 550-band
                chromosomal karyotype, infectious serology, and verified 3-generation medical
                pedigrees.
              </p>
            </div>

            {/* Compact Registry Telemetry */}
            <div className="flex flex-wrap items-center gap-6 lg:gap-8 pt-2 lg:pt-0 lg:border-l lg:border-white/15 lg:pl-8 shrink-0">
              <div>
                <div className="font-editorial text-2xl sm:text-3xl font-semibold text-[#f8f6f1] tabular-nums leading-none">
                  {catalogDonors.length}
                </div>
                <div className="mt-1 text-xs text-[#9ab5ba]">Verified Profiles</div>
              </div>
              <div>
                <div className="font-editorial text-2xl sm:text-3xl font-semibold text-[#e3c582] tabular-nums leading-none">
                  180d
                </div>
                <div className="mt-1 text-xs text-[#9ab5ba]">Cryo-Quarantine</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CATALOG WORKSPACE ================= */}
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12 mt-7 sm:mt-9">
        <DonorControlsBar
          filters={filters}
          totalCatalogCount={catalogDonors.length}
          activeFiltersCount={activeFiltersCount}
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
          onOpenMobileFilters={() => setMobileFiltersOpen(true)}
          onResetAll={resetAllFilters}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[276px_minmax(0,1fr)] gap-7 lg:gap-8 items-start">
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
            {/* Results Summary Strip */}
            <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
              <div className="text-xs sm:text-sm text-[#41595f] flex items-center gap-2">
                <span>
                  Showing{" "}
                  <strong className="font-semibold text-[#162d34] tabular-nums">
                    {filteredDonors.length}
                  </strong>{" "}
                  of{" "}
                  <span className="tabular-nums">{catalogDonors.length}</span> verified clinical
                  profiles
                </span>
                {isLoading && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#536c72]">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#285b63]" aria-hidden="true" />
                    Syncing registry…
                  </span>
                )}
              </div>

              {comparedDonorIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowComparisonModal(true)}
                  className="focus-ring min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>Compare Selected ({comparedDonorIds.length}/3)</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>

            {loadError && (
              <div
                role="alert"
                className="mb-5 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-900 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{loadError}</span>
              </div>
            )}

            {filteredDonors.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#1d3840]/12 px-6 py-14 text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#edf5f2] text-[#285b63] flex items-center justify-center mx-auto mb-5">
                  <SearchX className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="font-editorial text-2xl font-semibold text-[#162d34]">
                  No matching donor profiles found
                </h2>
                <p className="mt-2.5 text-sm text-[#41595f] max-w-[46ch] mx-auto leading-relaxed">
                  We could not find any donors matching your current combination of criteria. Try
                  widening a filter or speaking with our clinical match desk for personalized
                  allocations.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="focus-ring min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1d3840] hover:bg-[#162d34] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                  <Link
                    href="/contacts"
                    className="focus-ring min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-xl border border-[#1d3840]/25 bg-white hover:bg-[#edf5f2] text-[#162d34] text-sm font-semibold transition-colors"
                  >
                    Contact Match Desk
                  </Link>
                </div>
              </div>
            ) : (
              <DonorGrid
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
