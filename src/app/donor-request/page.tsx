"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { VERIFIED_DONOR_CATALOG, DonorProfile } from "@/lib/donor-catalog";
import { submitDonorRequestAction } from "./actions";
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  ChevronRight,
  Lock,
  Phone,
  Snowflake,
  Building2,
  RefreshCw,
} from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const INPUT_CLS =
  "w-full min-h-[44px] rounded-xl border border-[#1d3840]/18 bg-[#faf7f0]/40 px-3.5 py-2.5 text-sm text-[#162d34] placeholder:text-[#536c72] focus:outline-none focus:bg-white focus:border-[#285b63] focus:ring-2 focus:ring-[#285b63]/20 transition-colors";

const LABEL_CLS = "block text-xs font-semibold text-[#162d34] mb-1.5";

function DonorRequestFormContent() {
  const searchParams = useSearchParams();
  const paramDonorCode = searchParams.get("donor") || "";
  const paramGameteType = searchParams.get("type") || "";

  const initialGamete: "egg" | "sperm" | "both" =
    paramGameteType === "sperm" ? "sperm" : "egg";

  // Live catalog merge so dynamically added DB donors (e.g. MED-SD-1205) also resolve
  const [liveDonors, setLiveDonors] = useState<DonorProfile[]>(VERIFIED_DONOR_CATALOG);

  useEffect(() => {
    let active = true;
    fetch("/api/donors")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const list: DonorProfile[] = Array.isArray(data)
          ? data
          : Array.isArray(data.donors)
          ? data.donors
          : [];
        if (list.length > 0) {
          setLiveDonors(list);
        }
      })
      .catch(() => {
        // Static catalog fallback remains active
      });
    return () => {
      active = false;
    };
  }, []);

  // Form State
  const [selectedDonorCode, setSelectedDonorCode] = useState<string>(paramDonorCode);
  const [showDonorPicker, setShowDonorPicker] = useState<boolean>(!paramDonorCode);
  const [gameteType, setGameteType] = useState<"egg" | "sperm" | "both">(initialGamete);
  const [requestorType, setRequestorType] = useState<
    "commissioning_couple" | "commissioning_individual" | "fertility_clinic"
  >("commissioning_couple");

  const [primaryContactName, setPrimaryContactName] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [preferredBloodGroup, setPreferredBloodGroup] = useState("");
  const [treatingClinicName, setTreatingClinicName] = useState("");
  const [treatingDoctorName, setTreatingDoctorName] = useState("");
  const [clinicCity, setClinicCity] = useState("");
  const [clinicArtRegNumber, setClinicArtRegNumber] = useState("");
  const [gameteQuantity, setGameteQuantity] = useState(
    initialGamete === "sperm"
      ? "2 Cryo Semen Vials (IUI/IVF/ICSI)"
      : "Standard Cohort (6-8 vitrified oocytes)"
  );
  const [tentativeCycleDate] = useState("Within 30 Days");
  const [specialRequirements, setSpecialRequirements] = useState("");
  const [statutoryConsent, setStatutoryConsent] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submissionResult, setSubmissionResult] = useState<{
    requisitionNumber: string;
    donorCode: string;
    gameteType: string;
    primaryContactName: string;
  } | null>(null);

  // Match donor code against live or static catalog
  const selectedDonorProfile: DonorProfile | undefined = useMemo(() => {
    if (!selectedDonorCode || selectedDonorCode === "general_match") return undefined;
    return liveDonors.find(
      (d) => d.donorCode.toLowerCase() === selectedDonorCode.toLowerCase()
    );
  }, [liveDonors, selectedDonorCode]);

  const handleGameteChange = (nextType: "egg" | "sperm") => {
    setGameteType(nextType);
    setGameteQuantity(
      nextType === "sperm"
        ? "2 Cryo Semen Vials (IUI/IVF/ICSI)"
        : "Standard Cohort (6-8 vitrified oocytes)"
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setServerError(null);
    setFieldErrors({});

    const formData = new FormData();
    formData.append("donorCode", selectedDonorCode);
    formData.append("gameteType", gameteType);
    formData.append("requestorType", requestorType);
    formData.append("primaryContactName", primaryContactName);
    formData.append("partnerName", partnerName);
    formData.append("phone", phone);
    formData.append("email", email);
    formData.append("city", city);
    formData.append("state", state);
    formData.append("country", "India");
    formData.append("preferredBloodGroup", preferredBloodGroup);
    formData.append("treatingClinicName", treatingClinicName);
    formData.append("treatingDoctorName", treatingDoctorName);
    formData.append("clinicCity", clinicCity);
    formData.append("clinicArtRegNumber", clinicArtRegNumber);
    formData.append("gameteQuantity", gameteQuantity);
    formData.append("tentativeCycleDate", tentativeCycleDate);
    formData.append("specialRequirements", specialRequirements);
    formData.append("statutoryConsent", statutoryConsent ? "true" : "false");

    try {
      const res = await submitDonorRequestAction(formData);
      if (res.success && res.requisitionNumber) {
        setSubmissionResult({
          requisitionNumber: res.requisitionNumber,
          donorCode: res.donorCode,
          gameteType: res.gameteType,
          primaryContactName: res.primaryContactName,
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setServerError(res.error || "Failed to submit requisition.");
        if (res.fieldErrors) {
          setFieldErrors(res.fieldErrors);
        }
      }
    } catch {
      setServerError("Network error occurred. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ================= SUCCESS CONFIRMATION VIEW =================
  if (submissionResult) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="font-body min-h-screen bg-[#faf7f0] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#1d3840]/12 overflow-hidden p-6 sm:p-10 space-y-7"
          >
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#edf5f2] text-xs font-semibold text-[#1d3840] mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-[#285b63]" aria-hidden="true" />
                Official Requisition Logged
              </span>

              <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162d34]">
                Donor Allocation Requisition Received
              </h1>
              <p className="text-sm sm:text-[15px] text-[#41595f] mt-2.5 max-w-[50ch] mx-auto leading-relaxed">
                Thank you,{" "}
                <strong className="font-semibold text-[#162d34]">
                  {submissionResult.primaryContactName}
                </strong>
                . Your clinical request has been securely queued with the Mediyaz ART Bank match
                desk.
              </p>
            </div>

            {/* Requisition Token Box */}
            <dl className="bg-[#edf5f2] rounded-xl p-5 divide-y divide-[#1d3840]/12 text-sm">
              <div className="pb-3 flex flex-wrap items-center justify-between gap-2">
                <dt className="text-xs font-semibold text-[#41595f]">Requisition Tracking No.</dt>
                <dd className="font-mono font-bold text-[#162d34] tabular-nums">
                  {submissionResult.requisitionNumber}
                </dd>
              </div>
              <div className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <dt className="text-[#41595f]">Requested Donor Profile</dt>
                <dd className="font-mono font-bold text-[#162d34] tabular-nums">
                  {submissionResult.donorCode}
                </dd>
              </div>
              <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <dt className="text-[#41595f]">Gamete Specification</dt>
                <dd className="font-semibold text-[#162d34]">
                  {submissionResult.gameteType === "egg"
                    ? "Vitrified Oocytes (Egg)"
                    : "Cryopreserved Semen (Sperm)"}
                </dd>
              </div>
            </dl>

            {/* Next Steps Roadmap */}
            <div className="bg-[#faf7f0] border border-[#1d3840]/10 rounded-xl p-5 space-y-3.5">
              <h2 className="font-editorial text-lg font-semibold text-[#162d34]">
                What Happens Next
              </h2>
              <ol className="space-y-3 text-xs sm:text-sm text-[#41595f]">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#1d3840] text-[#e3c582] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 tabular-nums">
                    1
                  </span>
                  <span>
                    <strong className="font-semibold text-[#162d34]">
                      Match Desk Verification (24 Hours):
                    </strong>{" "}
                    Our medical team verifies donor cohort availability and cross-checks ABO-Rh
                    blood group compatibility.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#1d3840] text-[#e3c582] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 tabular-nums">
                    2
                  </span>
                  <span>
                    <strong className="font-semibold text-[#162d34]">
                      Inter-Clinic Coordination:
                    </strong>{" "}
                    We contact your treating fertility specialist and laboratory embryologist to
                    align transfer cycle protocols.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#1d3840] text-[#e3c582] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 tabular-nums">
                    3
                  </span>
                  <span>
                    <strong className="font-semibold text-[#162d34]">Cryo-Shipper Dispatch:</strong>{" "}
                    Gametes are dispatched in certified liquid nitrogen dry shippers (-196°C) under
                    continuous temperature logging.
                  </span>
                </li>
              </ol>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
              <Link
                href="/donors"
                className="focus-ring min-h-[44px] inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#1d3840] hover:bg-[#162d34] text-white text-sm font-semibold transition-colors"
              >
                Return to Donor Catalog
              </Link>
              <Link
                href="/contacts"
                className="focus-ring min-h-[44px] inline-flex items-center justify-center px-6 py-3 rounded-xl border border-[#1d3840]/22 text-[#162d34] hover:bg-[#edf5f2] text-sm font-semibold transition-colors"
              >
                Contact Match Desk
              </Link>
            </div>
          </motion.div>
        </div>
      </MotionConfig>
    );
  }

  const isEggSelected = (selectedDonorProfile?.gameteType ?? gameteType) === "egg";

  return (
    <MotionConfig reducedMotion="user">
      <div className="font-body min-h-screen bg-[#faf7f0]/55 text-[#162d34] pb-20">
        {/* ================= CLINICAL HEADER ================= */}
        <section className="bg-[#162d34] text-[#f8f6f1] border-b border-white/10">
          <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12 py-10 sm:py-12">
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
                <li>
                  <Link
                    href="/donors"
                    className="hover:text-[#f8f6f1] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3c582]"
                  >
                    Verified Donor Catalog
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="w-3.5 h-3.5" />
                </li>
                <li aria-current="page" className="text-[#f8f6f1] font-semibold">
                  Donor Requisition
                </li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <div className="mb-3.5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/8 border border-white/15 text-[#e3c582] text-xs font-semibold tracking-wide">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Direct ART Clinic Gamete Requisition
                </span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.1] tracking-[-0.02em] text-[#f8f6f1] text-balance">
                Donor Gamete Requisition
              </h1>
              <p className="mt-3 text-sm sm:text-[15.5px] text-[#cbe0e3] leading-relaxed max-w-[62ch]">
                Submit a formal clinical requisition for vitrified oocytes or cryopreserved semen.
                All allocations comply strictly with Sections 27 &amp; 28 of India&apos;s Assisted
                Reproductive Technology (Regulation) Act, 2021.
              </p>
            </div>
          </div>
        </section>

        {/* ================= MAIN 2-COLUMN WORKSPACE ================= */}
        <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12 mt-8 sm:mt-10">
          {serverError && (
            <div
              role="alert"
              className="bg-rose-50 border border-rose-200 p-4 mb-6 rounded-xl flex items-start gap-3"
            >
              <AlertCircle className="h-5 w-5 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-rose-900">
                  Please Review Required Fields
                </h2>
                <p className="text-xs sm:text-sm text-rose-800 mt-0.5 leading-relaxed">
                  {serverError}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-8 items-start">
            {/* LEFT: STRUCTURED 4-SECTION REQUISITION FORM */}
            <form onSubmit={handleSubmit} className="space-y-6 min-w-0">
              {/* ================= SECTION 1: DONOR PROFILE & COHORT ================= */}
              <section className="bg-white rounded-2xl p-5 sm:p-7 border border-[#1d3840]/12 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1d3840]/10">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#1d3840] text-[#e3c582] flex items-center justify-center font-bold text-xs tabular-nums shrink-0">
                      01
                    </span>
                    <div>
                      <h2 className="font-editorial text-xl font-semibold text-[#162d34]">
                        Donor Profile Selection
                      </h2>
                      <p className="text-xs text-[#536c72] mt-0.5">
                        Confirm the selected donor code or request clinical phenotype matching.
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/donors"
                    className="focus-ring text-xs font-semibold text-[#c53b2c] hover:text-[#a82f22] inline-flex items-center gap-1 rounded-sm"
                  >
                    <span>Browse Catalog</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {/* Selected Donor Dossier Card (supports both static & live DB donor codes like MED-SD-1205) */}
                {selectedDonorCode && selectedDonorCode !== "general_match" && !showDonorPicker ? (
                  <div className="bg-[#edf5f2] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl shrink-0 overflow-hidden ${
                          isEggSelected ? "bg-[#faf7f0]" : "bg-white"
                        }`}
                      >
                        <Image
                          src={isEggSelected ? "/img/woman.png" : "/img/man.png"}
                          alt={isEggSelected ? "Oocyte Donor" : "Semen Donor"}
                          width={128}
                          height={128}
                          className="object-cover w-full h-full"
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-sm sm:text-base font-bold text-[#162d34] tabular-nums">
                            {selectedDonorCode}
                          </span>
                          <span
                            className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                              isEggSelected
                                ? "bg-[#fdf1ef] text-[#a82f22]"
                                : "bg-white text-[#1d3840]"
                            }`}
                          >
                            {isEggSelected ? "Vitrified Oocyte Donor" : "Cryo Semen Donor"}
                          </span>
                        </div>

                        {selectedDonorProfile ? (
                          <>
                            <p className="text-xs sm:text-[13px] text-[#41595f] mt-1.5 leading-relaxed">
                              Blood{" "}
                              <strong className="font-semibold text-[#c53b2c]">
                                {selectedDonorProfile.bloodType}
                              </strong>{" "}
                              · {selectedDonorProfile.heightFormatted} ·{" "}
                              {selectedDonorProfile.ethnicity} · {selectedDonorProfile.profession}
                            </p>
                            <p className="text-xs text-emerald-800 font-medium mt-1 inline-flex items-center gap-1.5">
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-emerald-700 shrink-0"
                                aria-hidden="true"
                              />
                              <span>
                                Thalassemia HPLC ({selectedDonorProfile.geneticScreenings.thalassemia.hba2Fraction}) ·{" "}
                                {selectedDonorProfile.geneticScreenings.karyotype.result}
                              </span>
                            </p>
                          </>
                        ) : (
                          <p className="text-xs text-[#41595f] mt-1.5 leading-relaxed">
                            Verified registry donor code selected. Clinical screening sheet and
                            availability will be confirmed with your treating clinic.
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => setShowDonorPicker(true)}
                        className="focus-ring flex-1 sm:flex-initial min-h-[40px] px-3.5 py-2 rounded-xl border border-[#1d3840]/20 bg-white hover:bg-[#faf7f0] text-[#162d34] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Change Donor</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="gamete-type" className={LABEL_CLS}>
                        Gamete Type Requested <span className="text-[#c53b2c]">*</span>
                      </label>
                      <select
                        id="gamete-type"
                        value={gameteType}
                        onChange={(e) => handleGameteChange(e.target.value as "egg" | "sperm")}
                        className={INPUT_CLS}
                      >
                        <option value="egg">Egg Donor (Vitrified Oocytes)</option>
                        <option value="sperm">Sperm Donor (Cryopreserved Semen)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="donor-profile-select" className={LABEL_CLS}>
                        Selected Donor Profile
                      </label>
                      <select
                        id="donor-profile-select"
                        value={selectedDonorCode || "general_match"}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSelectedDonorCode(val);
                          const found = liveDonors.find((d) => d.donorCode === val);
                          if (found) {
                            handleGameteChange(found.gameteType);
                            setShowDonorPicker(false);
                          }
                        }}
                        className={INPUT_CLS}
                      >
                        <option value="general_match">
                          Phenotypic Match Assistance (Let Mediyaz Match Us)
                        </option>
                        {selectedDonorCode &&
                          selectedDonorCode !== "general_match" &&
                          !selectedDonorProfile && (
                            <option value={selectedDonorCode}>
                              {selectedDonorCode} — Selected from Registry
                            </option>
                          )}
                        {liveDonors.map((donor) => (
                          <option key={donor.id} value={donor.donorCode}>
                            {donor.donorCode} — {donor.gameteType === "egg" ? "Egg" : "Sperm"} (
                            {donor.bloodType}, {donor.heightFormatted}, {donor.profession})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label htmlFor="preferred-blood-group" className={LABEL_CLS}>
                      Intending Parent Blood Group
                    </label>
                    <select
                      id="preferred-blood-group"
                      value={preferredBloodGroup}
                      onChange={(e) => setPreferredBloodGroup(e.target.value)}
                      className={INPUT_CLS}
                    >
                      <option value="">Any Compatible Blood Group</option>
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
                    <label htmlFor="gamete-quantity" className={LABEL_CLS}>
                      Requested Cohort / Vials
                    </label>
                    <select
                      id="gamete-quantity"
                      value={gameteQuantity}
                      onChange={(e) => setGameteQuantity(e.target.value)}
                      className={INPUT_CLS}
                    >
                      {isEggSelected ? (
                        <>
                          <option value="Standard Cohort (6-8 vitrified oocytes)">
                            Standard Oocyte Cohort (6–7 vitrified oocytes)
                          </option>
                          <option value="Clinic Specified Oocyte Cohort">
                            As Specified by Treating Embryologist
                          </option>
                        </>
                      ) : (
                        <>
                          <option value="2 Cryo Semen Vials (IUI/IVF/ICSI)">
                            2 Cryo Semen Vials (IUI / IVF / ICSI)
                          </option>
                          <option value="4 Cryo Semen Vials (Multi-Cycle Reserve)">
                            4 Cryo Semen Vials (Multi-Cycle Reserve)
                          </option>
                        </>
                      )}
                    </select>
                  </div>
                </div>
              </section>

              {/* ================= SECTION 2: COMMISSIONING INTENDING PARTY ================= */}
              <section className="bg-white rounded-2xl p-5 sm:p-7 border border-[#1d3840]/12 space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b border-[#1d3840]/10">
                  <span className="w-8 h-8 rounded-lg bg-[#1d3840] text-[#e3c582] flex items-center justify-center font-bold text-xs tabular-nums shrink-0">
                    02
                  </span>
                  <div>
                    <h2 className="font-editorial text-xl font-semibold text-[#162d34]">
                      Commissioning Intending Party Details
                    </h2>
                    <p className="text-xs text-[#536c72] mt-0.5">
                      Confidential patient details for statutory National ART Registry
                      chain-of-custody.
                    </p>
                  </div>
                </div>

                {/* Requestor Type */}
                <fieldset>
                  <legend className={LABEL_CLS}>
                    Submitted By <span className="text-[#c53b2c]">*</span>
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-1">
                    {(
                      [
                        {
                          id: "commissioning_couple",
                          title: "Commissioning Couple",
                          desc: "Legally married couple in India",
                        },
                        {
                          id: "commissioning_individual",
                          title: "Single Intending Parent",
                          desc: "Eligible woman per ART Act",
                        },
                        {
                          id: "fertility_clinic",
                          title: "Registered ART Clinic",
                          desc: "Clinic / embryologist requisition",
                        },
                      ] as const
                    ).map((opt) => {
                      const active = requestorType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setRequestorType(opt.id)}
                          className={`focus-ring min-h-[56px] p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            active
                              ? "border-[#1d3840] bg-[#edf5f2] text-[#162d34]"
                              : "border-[#1d3840]/15 bg-white text-[#41595f] hover:bg-[#faf7f0]"
                          }`}
                        >
                          <div className="text-xs sm:text-[13px] font-semibold text-[#162d34]">
                            {opt.title}
                          </div>
                          <div className="text-[11px] text-[#536c72] mt-0.5">{opt.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="primary-contact-name" className={LABEL_CLS}>
                      Primary Full Legal Name <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="primary-contact-name"
                      type="text"
                      placeholder="As per Aadhaar / Government Photo ID"
                      value={primaryContactName}
                      onChange={(e) => setPrimaryContactName(e.target.value)}
                      className={INPUT_CLS}
                      required
                    />
                    {fieldErrors.primaryContactName && (
                      <p className="text-xs text-[#c53b2c] mt-1">
                        {fieldErrors.primaryContactName[0]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="partner-name" className={LABEL_CLS}>
                      Spouse / Partner Full Name{" "}
                      {requestorType === "commissioning_couple" && (
                        <span className="text-[#c53b2c]">*</span>
                      )}
                    </label>
                    <input
                      id="partner-name"
                      type="text"
                      placeholder="Partner legal name (if applicable)"
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      className={INPUT_CLS}
                      aria-invalid={Boolean(fieldErrors.partnerName)}
                      required={requestorType === "commissioning_couple"}
                    />
                    {fieldErrors.partnerName && (
                      <p role="alert" className="text-xs text-[#c53b2c] mt-1">
                        {fieldErrors.partnerName[0]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className={LABEL_CLS}>
                      Contact Mobile Number <span className="text-[#c53b2c]">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#536c72] tabular-nums">
                        +91
                      </span>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="10-digit mobile number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`${INPUT_CLS} pl-12 tabular-nums`}
                        required
                      />
                    </div>
                    {fieldErrors.phone && (
                      <p className="text-xs text-[#c53b2c] mt-1">{fieldErrors.phone[0]}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={LABEL_CLS}>
                      Confidential Email Address <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="your.email@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={INPUT_CLS}
                      aria-invalid={Boolean(fieldErrors.email)}
                      required
                    />
                    {fieldErrors.email && (
                      <p role="alert" className="text-xs text-[#c53b2c] mt-1">{fieldErrors.email[0]}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="patient-city" className={LABEL_CLS}>
                      City <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="patient-city"
                      type="text"
                      placeholder="e.g. New Delhi, Mumbai, Bengaluru"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={INPUT_CLS}
                      aria-invalid={Boolean(fieldErrors.city)}
                      required
                    />
                    {fieldErrors.city && (
                      <p role="alert" className="text-xs text-[#c53b2c] mt-1">
                        {fieldErrors.city[0]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="patient-state" className={LABEL_CLS}>
                      State <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="patient-state"
                      type="text"
                      placeholder="e.g. Delhi NCR, Maharashtra, Karnataka"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className={INPUT_CLS}
                      aria-invalid={Boolean(fieldErrors.state)}
                      required
                    />
                    {fieldErrors.state && (
                      <p role="alert" className="text-xs text-[#c53b2c] mt-1">
                        {fieldErrors.state[0]}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* ================= SECTION 3: TREATING FERTILITY CLINIC ================= */}
              <section className="bg-white rounded-2xl p-5 sm:p-7 border border-[#1d3840]/12 space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b border-[#1d3840]/10">
                  <span className="w-8 h-8 rounded-lg bg-[#1d3840] text-[#e3c582] flex items-center justify-center font-bold text-xs tabular-nums shrink-0">
                    03
                  </span>
                  <div>
                    <h2 className="font-editorial text-xl font-semibold text-[#162d34]">
                      Treating ART Fertility Clinic Information
                    </h2>
                    <p className="text-xs text-[#536c72] mt-0.5">
                      Mandatory under ART Act 2021: Donor gametes are dispatched exclusively to a
                      registered Level 2 ART Clinic.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="clinic-name" className={LABEL_CLS}>
                      Fertility Clinic / Hospital Name <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="clinic-name"
                      type="text"
                      placeholder="e.g. Apollo Fertility, Cloudnine, Max Healthcare"
                      value={treatingClinicName}
                      onChange={(e) => setTreatingClinicName(e.target.value)}
                      className={INPUT_CLS}
                      required
                    />
                    {fieldErrors.treatingClinicName && (
                      <p className="text-xs text-[#c53b2c] mt-1">
                        {fieldErrors.treatingClinicName[0]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="doctor-name" className={LABEL_CLS}>
                      Treating Doctor / Embryologist Name
                    </label>
                    <input
                      id="doctor-name"
                      type="text"
                      placeholder="Dr. Full Name"
                      value={treatingDoctorName}
                      onChange={(e) => setTreatingDoctorName(e.target.value)}
                      className={INPUT_CLS}
                    />
                  </div>

                  <div>
                    <label htmlFor="clinic-city" className={LABEL_CLS}>
                      Clinic City &amp; Location <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="clinic-city"
                      type="text"
                      placeholder="e.g. South Extension, New Delhi"
                      value={clinicCity}
                      onChange={(e) => setClinicCity(e.target.value)}
                      className={INPUT_CLS}
                      required
                    />
                    {fieldErrors.clinicCity && (
                      <p className="text-xs text-[#c53b2c] mt-1">{fieldErrors.clinicCity[0]}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="clinic-reg" className={LABEL_CLS}>
                      Clinic ART Registration No. (Optional)
                    </label>
                    <input
                      id="clinic-reg"
                      type="text"
                      placeholder="If known (e.g. REG-CLINIC-DL-00192)"
                      value={clinicArtRegNumber}
                      onChange={(e) => setClinicArtRegNumber(e.target.value)}
                      className={INPUT_CLS}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="special-requirements" className={LABEL_CLS}>
                      Clinical Notes or Schedule Preferences
                    </label>
                    <textarea
                      id="special-requirements"
                      rows={3}
                      placeholder="Note any specific phenotypic preferences, carrier match criteria, or expected transfer dates…"
                      value={specialRequirements}
                      onChange={(e) => setSpecialRequirements(e.target.value)}
                      className={`${INPUT_CLS} min-h-[92px]`}
                    />
                  </div>
                </div>
              </section>

              {/* ================= SECTION 4: STATUTORY DECLARATION & SUBMIT ================= */}
              <section className="bg-white rounded-2xl p-5 sm:p-7 border border-[#1d3840]/12 space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b border-[#1d3840]/10">
                  <span className="w-8 h-8 rounded-lg bg-[#1d3840] text-[#e3c582] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h2 className="font-editorial text-xl font-semibold text-[#162d34]">
                    Statutory Declaration &amp; Legal Undertaking
                  </h2>
                </div>

                <div className="bg-[#edf5f2] rounded-xl p-4 sm:p-5 space-y-2">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="statutoryConsent"
                      checked={statutoryConsent}
                      onChange={(e) => setStatutoryConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-[#1d3840]/30 accent-[#1d3840] cursor-pointer"
                      required
                    />
                    <label
                      htmlFor="statutoryConsent"
                      className="text-xs sm:text-[13px] text-[#2c444a] leading-relaxed cursor-pointer select-none"
                    >
                      <strong className="font-semibold text-[#162d34]">
                        Mandatory Statutory Undertaking (Sections 27 &amp; 28, ART Act 2021):
                      </strong>{" "}
                      I/We declare that the donor gametes requested will be used exclusively for
                      our commissioning fertility treatment at the registered ART clinic named
                      above. I/We understand that donor identity is confidential and protected by
                      Indian law and cannot be revealed, and that the donor has relinquished all
                      parental rights. <span className="text-[#c53b2c]">*</span>
                    </label>
                  </div>
                  {fieldErrors.statutoryConsent && (
                    <p className="text-xs text-[#c53b2c] pl-7">
                      {fieldErrors.statutoryConsent[0]}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="focus-ring w-full min-h-[52px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] text-white py-3.5 px-6 text-sm sm:text-base font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin h-5 w-5" aria-hidden="true" />
                        <span>Submitting Requisition to Match Desk…</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Official Donor Requisition</span>
                        <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <p className="mt-3 text-center text-xs text-[#536c72] inline-flex items-center justify-center gap-1.5 w-full">
                    <Lock className="w-3.5 h-3.5 text-[#285b63] shrink-0" aria-hidden="true" />
                    <span>
                      All patient data is handled confidentially per the ART Act 2021 and ICMR
                      guidelines.
                    </span>
                  </p>
                </div>
              </section>
            </form>

            {/* RIGHT: STICKY CLINICAL REQUISITION SUMMARY & GUIDANCE */}
            <aside className="space-y-6 lg:sticky lg:top-[124px]">
              {/* Live Summary Panel */}
              <div className="rounded-2xl bg-[#162d34] text-[#f8f6f1] p-6">
                <h2 className="font-editorial text-xl font-semibold text-[#f8f6f1]">
                  Requisition Summary
                </h2>
                <p className="mt-1 text-xs text-[#9ab5ba]">
                  Updates live as you complete your clinical details.
                </p>

                <dl className="mt-5 divide-y divide-white/12 text-xs sm:text-[13px]">
                  <div className="py-3 flex items-center justify-between gap-2">
                    <dt className="text-[#9ab5ba]">Donor Profile</dt>
                    <dd className="font-mono font-bold text-[#e3c582] tabular-nums">
                      {selectedDonorCode && selectedDonorCode !== "general_match"
                        ? selectedDonorCode
                        : "Clinical Match"}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-2">
                    <dt className="text-[#9ab5ba]">Gamete Type</dt>
                    <dd className="font-semibold text-[#f8f6f1]">
                      {isEggSelected ? "Vitrified Oocytes" : "Cryopreserved Semen"}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-2">
                    <dt className="text-[#9ab5ba]">Treating Clinic</dt>
                    <dd className="font-medium text-[#cbe0e3] truncate max-w-[165px]">
                      {treatingClinicName || "Not entered yet"}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-2">
                    <dt className="text-[#9ab5ba]">Statutory Status</dt>
                    <dd className="inline-flex items-center gap-1 font-medium text-[#e3c582]">
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>ART Act 2021</span>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Allocation Process */}
              <div className="rounded-2xl bg-white border border-[#1d3840]/12 p-6 space-y-4">
                <h3 className="font-editorial text-lg font-semibold text-[#162d34]">
                  Allocation Workflow
                </h3>
                <ul className="space-y-3.5 text-xs text-[#41595f]">
                  <li className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#edf5f2] text-[#285b63] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-semibold text-[#162d34]">24-Hour Verification</div>
                      <p className="mt-0.5 leading-relaxed">
                        Cohort availability and ABO-Rh compatibility confirmed by our match desk.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#edf5f2] text-[#285b63] flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-semibold text-[#162d34]">Clinic-to-Clinic Transfer</div>
                      <p className="mt-0.5 leading-relaxed">
                        Certified medical records are shared directly with your treating IVF center.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#edf5f2] text-[#285b63] flex items-center justify-center shrink-0">
                      <Snowflake className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-semibold text-[#162d34]">-196°C Dry Vapor Dispatch</div>
                      <p className="mt-0.5 leading-relaxed">
                        Temperature-logged liquid nitrogen dry shippers ensure cold-chain safety.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Direct Match Desk Help */}
              <div className="rounded-2xl bg-[#edf5f2] p-6 border border-[#1d3840]/10">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#162d34]">
                  <span className="w-8 h-8 rounded-lg bg-[#1d3840] text-[#e3c582] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>Clinical Match Desk</span>
                </div>
                <p className="mt-2.5 text-xs text-[#41595f] leading-relaxed">
                  Need help selecting a donor cohort or coordinating with your embryologist?
                </p>
                <a
                  href="tel:+919667780807"
                  className="focus-ring mt-3 inline-block text-base font-bold text-[#162d34] hover:text-[#c53b2c] tabular-nums transition-colors rounded-sm"
                >
                  +91 96677 80807
                </a>
                <p className="mt-1 text-[11px] text-[#536c72]">Mon–Sat, 9:00 AM – 7:00 PM IST</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

export default function DonorRequestPage() {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="font-body min-h-screen flex flex-col items-center justify-center gap-3 bg-[#faf7f0]"
        >
          <Loader2 className="w-8 h-8 text-[#285b63] animate-spin" aria-hidden="true" />
          <span className="text-sm text-[#536c72]">Loading donor requisition form…</span>
        </div>
      }
    >
      <DonorRequestFormContent />
    </Suspense>
  );
}
