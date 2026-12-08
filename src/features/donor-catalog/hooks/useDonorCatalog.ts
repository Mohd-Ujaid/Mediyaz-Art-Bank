"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { toast } from "sonner";
import { VERIFIED_DONOR_CATALOG, DonorProfile } from "@/lib/donor-catalog";
import type { DonorCatalogFilters, GameteFilter, ProfileTab, ViewMode } from "../types";

export function useDonorCatalog(initialGameteType?: GameteFilter, paramType?: string | null) {
  const defaultGamete: GameteFilter =
    initialGameteType || (paramType === "egg" ? "egg" : paramType === "sperm" ? "sperm" : "all");

  const [gameteType, setGameteType] = useState<GameteFilter>(defaultGamete);
  const [availability, setAvailability] = useState<string>("all");
  const [bloodType, setBloodType] = useState<string>("all");
  const [eyeColor, setEyeColor] = useState<string>("all");
  const [hairColor, setHairColor] = useState<string>("all");
  const [skinTone, setSkinTone] = useState<string>("all");
  const [ethnicity, setEthnicity] = useState<string>("all");
  const [education, setEducation] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);
  const [comparedDonorIds, setComparedDonorIds] = useState<string[]>([]);
  const [showComparisonModal, setShowComparisonModal] = useState<boolean>(false);

  const [activeDonorProfile, setActiveDonorProfile] = useState<DonorProfile | null>(null);
  const [activeProfileTab, setActiveProfileTab] = useState<ProfileTab>("phenotype");

  const [catalogDonors, setCatalogDonors] = useState<DonorProfile[]>(VERIFIED_DONOR_CATALOG);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadLiveDonors() {
      try {
        setLoadError(null);
        const res = await fetch("/api/donors");
        const data = await res.json();
        if (!active) return;
        if (data.success && Array.isArray(data.donors) && data.donors.length > 0) {
          setCatalogDonors(data.donors);
        }
      } catch (err) {
        if (!active) return;
        console.error("Failed to load live donors from API:", err);
        setLoadError("Showing verified baseline catalog while live sync reconnects.");
      } finally {
        if (active) setIsLoading(false);
      }
    }
    loadLiveDonors();
    return () => {
      active = false;
    };
  }, []);

  const filteredDonors = useMemo(() => {
    let list = [...catalogDonors];

    if (gameteType !== "all") {
      list = list.filter((d) => d.gameteType === gameteType);
    }
    if (availability !== "all") {
      list = list.filter((d) => d.availability === availability);
    }
    if (bloodType !== "all") {
      list = list.filter((d) => d.bloodType.toLowerCase() === bloodType.toLowerCase());
    }
    if (eyeColor !== "all") {
      list = list.filter((d) => d.eyeColor.toLowerCase().includes(eyeColor.toLowerCase()));
    }
    if (hairColor !== "all") {
      list = list.filter((d) => d.hairColor.toLowerCase().includes(hairColor.toLowerCase()));
    }
    if (skinTone !== "all") {
      list = list.filter((d) => d.skinTone.toLowerCase().includes(skinTone.toLowerCase()));
    }
    if (ethnicity !== "all") {
      list = list.filter((d) => d.ethnicity.toLowerCase().includes(ethnicity.toLowerCase()));
    }
    if (education !== "all") {
      list = list.filter((d) => d.educationLevel.toLowerCase().includes(education.toLowerCase()));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (d) =>
          d.donorCode.toLowerCase().includes(q) ||
          d.profession.toLowerCase().includes(q) ||
          d.degree.toLowerCase().includes(q) ||
          d.ethnicity.toLowerCase().includes(q) ||
          d.ancestryRegion.toLowerCase().includes(q) ||
          d.motherTongue.toLowerCase().includes(q) ||
          (d.talents || []).some((t) => t.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case "height-desc":
        list.sort((a, b) => b.heightCm - a.heightCm);
        break;
      case "height-asc":
        list.sort((a, b) => a.heightCm - b.heightCm);
        break;
      case "age-asc":
        list.sort((a, b) => a.age - b.age);
        break;
      case "age-desc":
        list.sort((a, b) => b.age - a.age);
        break;
      case "featured":
      default:
        break;
    }

    return list;
  }, [
    catalogDonors,
    gameteType,
    availability,
    bloodType,
    eyeColor,
    hairColor,
    skinTone,
    ethnicity,
    education,
    searchQuery,
    sortBy,
  ]);

  const comparedDonors = useMemo(
    () => catalogDonors.filter((d) => comparedDonorIds.includes(d.id)),
    [catalogDonors, comparedDonorIds]
  );

  const toggleCompare = useCallback((id: string) => {
    setComparedDonorIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        toast.info("You can compare up to 3 donor profiles side-by-side.");
        return prev;
      }
      return [...prev, id];
    });
  }, []);

  const resetAllFilters = useCallback(() => {
    setGameteType("all");
    setAvailability("all");
    setBloodType("all");
    setEyeColor("all");
    setHairColor("all");
    setSkinTone("all");
    setEthnicity("all");
    setEducation("all");
    setSearchQuery("");
    setSortBy("featured");
  }, []);

  const activeFiltersCount = [
    gameteType !== "all",
    availability !== "all",
    bloodType !== "all",
    eyeColor !== "all",
    hairColor !== "all",
    skinTone !== "all",
    ethnicity !== "all",
    education !== "all",
    Boolean(searchQuery.trim()),
  ].filter(Boolean).length;

  const filters: DonorCatalogFilters = {
    gameteType,
    availability,
    bloodType,
    eyeColor,
    hairColor,
    skinTone,
    ethnicity,
    education,
    searchQuery,
    sortBy,
  };

  return {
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
  };
}
