"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useEggFormStore } from "../store/egg-registration.store";
import { EggRegistrationDetailsReview } from "./EggRegistrationDetailsReview";
import { EggRegistrationReview } from "./EggRegistrationReview";
import { EggSubmittedReceipt } from "./EggSubmittedReceipt";
import { EggOtpGate } from "./EggOtpGate";
import { EggStepPersonalInfo } from "./EggStepPersonalInfo";
import { EggStepClinicalInfo } from "./EggStepClinicalInfo";
import { EggStepDocuments } from "./EggStepDocuments";
import { EggExitModal } from "./EggExitModal";
import { EGG_WIZARD_STEPS } from "../constants";
import {
  ActiveEggSession,
  clearActiveSession,
  getActiveSession,
  saveActiveSession,
} from "../utils/session";
import {
  validateEggStep1,
  validateEggStep2,
  validateEggStep3,
  validateEggStep4,
} from "../utils/validation";
import {
  createDraftEggRegistrationAction,
  getEggRegistrationAction,
  updateEggRegistrationStepAction,
  submitEggRegistrationAction,
} from "../actions/egg-registration.actions";
import {
  Check,
  CheckCircle2,
  Phone,
  Loader2,
  ArrowRight,
  ArrowLeft,
  Save,
  Copy,
  CreditCard,
  LogOut,
  Mail,
  X,
} from "lucide-react";
import { toast } from "sonner";

export function EggRegistrationForm({
  draftId,
  onSubmitted,
}: {
  draftId?: string;
  onSubmitted?: () => void;
}) {
  const searchParams = useSearchParams();
  const store = useEggFormStore();

  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [aadhaarInput, setAadhaarInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [resendCountdown, setResendCountdown] = useState(0);

  const [currentStep, setCurrentStep] = useState(1);
  const [detectedDraftSession, setDetectedDraftSession] = useState<ActiveEggSession | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedRegId, setSubmittedRegId] = useState("");
  const [copiedId, setCopiedId] = useState(false);
  const [sameAsResidential, setSameAsResidential] = useState(false);
  const [restoredNotice, setRestoredNotice] = useState<{ show: boolean; step: number; id: string } | null>(null);

  // Error & recovery state
  const [formBannerError, setFormBannerError] = useState<string | null>(null);

  const [isSavingManual, setIsSavingManual] = useState(false);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [autoSaveStatus, setAutoSaveStatus] = useState<"saved" | "saving" | "idle">("saved");
  const [lastSavedTime, setLastSavedTime] = useState<string>("");

  const {
    registrationId,
    setRegistrationId,
    agentCode,
    setAgentCode,
    personalInfo,
    contactInfo,
    medicalInfo,
    donorInfo,
    documents,
    emergencyContact,
    consent,
    referral,
    updatePersonalInfo,
    updateContactInfo,
    updateMedicalInfo,
    updateDonorInfo,
    updateDocuments,
    updateEmergencyContact,
    updateConsent,
    updateReferral,
    loadFromServer,
    isSaving,
    isSubmitting,
    setIsSaving,
    setIsSubmitting,
  } = store;

  const handleCopyId = (id: string) => {
    if (!id) return;
    navigator.clipboard.writeText(id);
    setCopiedId(true);
    toast.success("Registration ID copied to clipboard!");
    setTimeout(() => setCopiedId(false), 2200);
  };

  const clearError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  // 1. Initial hydration & resume on refresh, direct URL draft, or stored session
  useEffect(() => {
    const urlDraftId = draftId || searchParams?.get("draftId") || searchParams?.get("id");
    const urlStep = searchParams?.get("step");
    const active = getActiveSession();

    if (urlDraftId) {
      getEggRegistrationAction(urlDraftId).then((res) => {
        if (res.success && res.registration) {
          loadFromServer(res.registration);
          setIsOtpVerified(true);
          setRegistrationId(res.registration.registrationId);
          if (res.registration.personalInfo?.aadhaarNumber) setAadhaarInput(res.registration.personalInfo.aadhaarNumber);
          if (res.registration.contactInfo?.mobileNumber) setPhoneInput(res.registration.contactInfo.mobileNumber);
          if (res.registration.contactInfo?.emailAddress) setEmailInput(res.registration.contactInfo.emailAddress);
          const resumeStep = urlStep ? parseInt(urlStep, 10) : res.registration.currentStep || 1;
          setCurrentStep(resumeStep);
          saveActiveSession({
            registrationId: res.registration.registrationId,
            isOtpVerified: true,
            aadhaarInput: res.registration.personalInfo?.aadhaarNumber || "",
            phoneInput: res.registration.contactInfo?.mobileNumber || "",
            emailInput: res.registration.contactInfo?.emailAddress || "",
            currentStep: resumeStep,
          });
          setRestoredNotice({ show: true, step: resumeStep, id: res.registration.registrationId });
          if (res.registration.status !== "DRAFT") {
            setIsSubmitted(true);
            setSubmittedRegId(res.registration.registrationId);
            onSubmitted?.();
          } else {
            toast.success(`Resumed registration ${res.registration.registrationId} (Step ${resumeStep})!`);
          }
        } else {
          const msg = res.error || `Could not find draft ${urlDraftId}. Please verify the ID or start a new registration.`;
          setFormBannerError(msg);
          toast.error(msg);
        }
      });
      return;
    }

    if (active && active.isOtpVerified && active.registrationId) {
      const resumeStep = urlStep ? parseInt(urlStep, 10) : active.currentStep || store.currentStep || 1;
      getEggRegistrationAction(active.registrationId).then((res) => {
        if (res.success && res.registration) {
          setIsOtpVerified(true);
          setCurrentStep(resumeStep);
          setRegistrationId(active.registrationId);
          loadFromServer(res.registration);
          if (res.registration.personalInfo?.aadhaarNumber) setAadhaarInput(res.registration.personalInfo.aadhaarNumber);
          if (res.registration.contactInfo?.mobileNumber) setPhoneInput(res.registration.contactInfo.mobileNumber);
          if (res.registration.contactInfo?.emailAddress) setEmailInput(res.registration.contactInfo.emailAddress);
          if (res.registration.status !== "DRAFT") {
            setIsSubmitted(true);
            setSubmittedRegId(res.registration.registrationId);
            onSubmitted?.();
          } else if (res.registration.currentStep && !urlStep) {
            setCurrentStep(res.registration.currentStep);
            saveActiveSession({ currentStep: res.registration.currentStep });
          }
          setRestoredNotice({ show: true, step: resumeStep, id: active.registrationId });
          toast.info(`Restored your active registration session (Step ${resumeStep})`, { duration: 3500 });
        } else {
          // Server OTP cookie expired or unauthorized — clear stale client session and return to OTP gate
          clearActiveSession();
          setIsOtpVerified(false);
          if (active.phoneInput) setPhoneInput(active.phoneInput);
          if (active.emailInput) setEmailInput(active.emailInput);
          toast.info("Your verification session expired. Please verify OTP to resume your draft.");
        }
      });
      return;
    }

    if (active && active.registrationId) {
      queueMicrotask(() => setDetectedDraftSession(active));
    }
  }, []);

  // 2. Debounced background auto-save to MongoDB
  useEffect(() => {
    if (!isOtpVerified || !registrationId || isSubmitted) return;

    const timer = setTimeout(async () => {
      setAutoSaveStatus("saving");
      try {
        const allData = store.getAllFormData();
        await updateEggRegistrationStepAction(registrationId, { ...allData, currentStep });
        saveActiveSession({
          registrationId,
          currentStep,
          isOtpVerified: true,
          aadhaarInput: personalInfo.aadhaarNumber || aadhaarInput,
          phoneInput: contactInfo.mobileNumber || phoneInput,
          emailInput: contactInfo.emailAddress || emailInput,
        });
        setAutoSaveStatus("saved");
        setLastSavedTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      } catch (err) {
        console.warn("Background auto-save draft:", err);
        setAutoSaveStatus("saved");
      }
    }, 1800);

    return () => clearTimeout(timer);
  }, [
    isOtpVerified,
    registrationId,
    currentStep,
    isSubmitted,
    personalInfo,
    contactInfo,
    medicalInfo,
    donorInfo,
    documents,
    emergencyContact,
    consent,
    referral,
  ]);

  // 3. Silent session save on unload
  useEffect(() => {
    const handleSaveOnUnload = () => {
      if (isOtpVerified && registrationId && !isSubmitted) {
        saveActiveSession({
          registrationId,
          currentStep,
          isOtpVerified: true,
          aadhaarInput: personalInfo.aadhaarNumber || aadhaarInput,
          phoneInput: contactInfo.mobileNumber || phoneInput,
          emailInput: contactInfo.emailAddress || emailInput,
        });
      }
    };
    window.addEventListener("beforeunload", handleSaveOnUnload);
    return () => window.removeEventListener("beforeunload", handleSaveOnUnload);
  }, [isOtpVerified, registrationId, currentStep, isSubmitted, personalInfo, contactInfo, aadhaarInput, phoneInput, emailInput]);

  // 4. Track refer code from query param
  useEffect(() => {
    const urlRefer =
      searchParams?.get("ref") ||
      searchParams?.get("referral") ||
      searchParams?.get("agent") ||
      searchParams?.get("agentCode");
    if (urlRefer) {
      const code = urlRefer.toUpperCase().trim();
      setAgentCode(code);
      updateReferral({ patientOrDonorId: code, sourceReferralType: "Refer" });
    }
  }, [searchParams]);

  // 5. OTP resend countdown
  useEffect(() => {
    if (resendCountdown <= 0) return;
    const timer = setTimeout(() => setResendCountdown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCountdown]);

  const goToStep = (stepNum: number) => {
    const clamped = Math.max(1, Math.min(stepNum, 5));
    setCurrentStep(clamped);
    saveActiveSession({ currentStep: clamped });
    if (typeof window !== "undefined" && registrationId) {
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.set("draftId", registrationId);
      newUrl.searchParams.set("step", String(clamped));
      window.history.replaceState(null, "", newUrl.toString());
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveDraftManual = async () => {
    if (!registrationId) {
      toast.error("No active draft session found to save.");
      return;
    }
    setIsSavingManual(true);
    try {
      const allData = store.getAllFormData();
      const res = await updateEggRegistrationStepAction(registrationId, { ...allData, currentStep });
      if (res.success) {
        saveActiveSession({
          registrationId,
          currentStep,
          isOtpVerified: true,
          aadhaarInput: personalInfo.aadhaarNumber || aadhaarInput,
          phoneInput: contactInfo.mobileNumber || phoneInput,
          emailInput: contactInfo.emailAddress || emailInput,
        });
        toast.success(`Draft successfully saved! (Step ${currentStep} of 5)`, {
          description: `All your entered details and documents are preserved. ID: ${registrationId}`,
          duration: 4500,
        });
      } else {
        toast.error(res.error || "Failed to save draft.");
      }
    } catch {
      toast.error("Network error while saving draft.");
    } finally {
      setIsSavingManual(false);
    }
  };

  const handleConfirmExit = async () => {
    setIsExiting(true);
    try {
      if (registrationId && !isSubmitted) {
        const allData = store.getAllFormData();
        await updateEggRegistrationStepAction(registrationId, { ...allData, currentStep });
      }
      clearActiveSession();
      store.resetForm();
      setIsOtpVerified(false);
      setRegistrationId(null);
      setCurrentStep(1);
      setAadhaarInput("");
      setPhoneInput("");
      setEmailInput("");
      setOtpInput("");
      setOtpSent(false);
      setDetectedDraftSession(null);
      setIsSubmitted(false);
      setSubmittedRegId("");
      setIsExitModalOpen(false);

      if (typeof window !== "undefined") {
        const newUrl = new URL(window.location.href);
        newUrl.searchParams.delete("draftId");
        newUrl.searchParams.delete("id");
        newUrl.searchParams.delete("step");
        window.history.replaceState(null, "", newUrl.toString());
      }

      toast.info("Session exited. All details are safely saved in your draft.", {
        description: registrationId ? `Your Registration ID is ${registrationId}` : undefined,
        duration: 5000,
      });
    } catch {
      toast.error("Error exiting session.");
    } finally {
      setIsExiting(false);
    }
  };

  const handleSendOtp = async () => {
    if (!aadhaarInput || aadhaarInput.length !== 12) {
      setOtpError("Aadhaar Number must be exactly 12 digits.");
      return;
    }
    if (!phoneInput || phoneInput.length < 10) {
      setOtpError("Mobile Number must be at least 10 digits.");
      return;
    }

    setOtpLoading(true);
    setOtpError("");
    try {
      const res = await fetch("/api/donor-registration/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "send",
          phone: phoneInput,
          aadhaar: aadhaarInput,
          donorType: "Egg Donor",
          registrationId: registrationId || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setOtpSent(true);
        setResendCountdown(30);
        toast.success(`Verification OTP sent via WhatsApp to +91 ${phoneInput}!`);
      } else {
        setOtpSent(false);
        const errMsg =
          data.error ||
          `There is an error sending OTP to this number (+91 ${phoneInput}). Please try again in some time.`;
        setOtpError(errMsg);
        toast.error(errMsg);
      }
    } catch {
      setOtpError("Network error. Please try again.");
      toast.error("Network error.");
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otpInput || otpInput.length < 4) {
      setOtpError("Please enter the 6-digit OTP sent to your WhatsApp.");
      return;
    }

    setOtpLoading(true);
    setOtpError("");
    try {
      const res = await fetch("/api/donor-registration/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify", phone: phoneInput, otp: otpInput }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("WhatsApp OTP verified successfully!");
        const createRes = await createDraftEggRegistrationAction({
          personalInfo: { aadhaarNumber: aadhaarInput, gender: "Female" },
          contactInfo: { mobileNumber: phoneInput },
          agentCode: agentCode || undefined,
        });

        if (createRes.success && createRes.registration) {
          loadFromServer(createRes.registration);
          setRegistrationId(createRes.registrationId);
          setIsOtpVerified(true);
          const resumeStep = createRes.registration.currentStep || 1;
          setCurrentStep(resumeStep);
          updatePersonalInfo({ aadhaarNumber: aadhaarInput, gender: "Female" });
          updateContactInfo({ mobileNumber: phoneInput });

          saveActiveSession({
            registrationId: createRes.registrationId,
            isOtpVerified: true,
            aadhaarInput,
            phoneInput,
            emailInput: "",
            currentStep: resumeStep,
          });

          if (typeof window !== "undefined") {
            const newUrl = new URL(window.location.href);
            newUrl.searchParams.set("draftId", createRes.registrationId);
            newUrl.searchParams.set("step", String(resumeStep));
            window.history.replaceState(null, "", newUrl.toString());
          }

          if (createRes.isExisting) {
            toast.success(`Draft found! Resumed your registration at Step ${resumeStep}.`, {
              description: `Registration ID: ${createRes.registrationId}`,
              duration: 4500,
            });
          } else {
            toast.success("Identity verified! Starting new registration.");
          }
        } else {
          const errMsg = createRes.error || "Failed to initialize registration record.";
          setOtpError(errMsg);
          toast.error(errMsg, { duration: 6000 });
        }
      } else {
        setOtpError(data.error || "Invalid OTP entered.");
        toast.error(data.error || "Invalid OTP.");
      }
    } catch {
      setOtpError("Verification failed. Try again.");
    } finally {
      setOtpLoading(false);
    }
  };

  const handleNextStep = async () => {
    if (currentStep === 1) {
      const errs = validateEggStep1(personalInfo, contactInfo, referral, agentCode);
      setErrors(errs);
      const errKeys = Object.keys(errs);
      if (errKeys.length > 0) {
        const firstKey = errKeys[0];
        toast.error(errs[firstKey] || "Please fill in all required fields.");
        setTimeout(() => {
          const el = document.querySelector(`[data-field="${firstKey}"], [name="${firstKey}"], #${firstKey}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            if (el instanceof HTMLElement && typeof el.focus === "function") el.focus();
          } else {
            window.scrollTo({ top: 150, behavior: "smooth" });
          }
        }, 50);
        return;
      }
    }
    if (currentStep === 2) {
      const errs = validateEggStep2(donorInfo, medicalInfo);
      setErrors(errs);
      if (Object.keys(errs).length > 0) {
        toast.error("Please fill in and select all required Medical & Clinical History fields.");
        setTimeout(() => {
          const firstErrEl = document.querySelector(".border-rose-500, [aria-invalid='true']");
          if (firstErrEl) {
            firstErrEl.scrollIntoView({ behavior: "smooth", block: "center" });
            if (firstErrEl instanceof HTMLElement && typeof firstErrEl.focus === "function") firstErrEl.focus();
          }
        }, 50);
        return;
      }
    }
    if (currentStep === 3) {
      const errs = validateEggStep3(documents);
      setErrors(errs);
      if (Object.keys(errs).length > 0) {
        toast.error("Please upload all required identity documents & signature.");
        return;
      }
    }

    const nextStepNum = Math.min(currentStep + 1, 5);
    goToStep(nextStepNum);

    if (registrationId) {
      setIsSaving(true);
      updateEggRegistrationStepAction(registrationId, {
        personalInfo,
        contactInfo,
        medicalInfo,
        donorInfo,
        documents,
        emergencyContact,
        consent,
        referral,
        agentCode: agentCode || (referral?.sourceReferralType === "Refer" ? referral?.patientOrDonorId : undefined),
        currentStep: nextStepNum,
      })
        .catch((saveErr) => console.warn("Auto-save draft warning:", saveErr))
        .finally(() => setIsSaving(false));
    }
  };

  const handleFinalSubmit = async () => {
    const errs = validateEggStep4(consent, personalInfo);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("Please confirm all mandatory statutory consent declarations below.");
      const consentEl = document.getElementById("statutory-consent-section");
      if (consentEl) consentEl.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setIsSubmitting(true);
    try {
      let targetId: string = registrationId || "";
      if (!targetId) {
        const createRes = await createDraftEggRegistrationAction({
          personalInfo: { ...personalInfo, gender: "Female" },
          contactInfo: { ...contactInfo, mobileNumber: contactInfo.mobileNumber || phoneInput },
          agentCode: agentCode || undefined,
        });
        if (createRes.success && createRes.registrationId) {
          targetId = createRes.registrationId;
          setRegistrationId(targetId);
        } else {
          toast.error("Registration record not found. Please restart or verify phone number.");
          return;
        }
      }

      const res = await submitEggRegistrationAction(targetId, {
        personalInfo,
        contactInfo,
        medicalInfo,
        donorInfo,
        documents,
        emergencyContact,
        consent,
        referral,
        agentCode: agentCode || (referral?.sourceReferralType === "Refer" ? referral?.patientOrDonorId : undefined),
      });

      if (res.success) {
        setFormBannerError(null);
        setIsSubmitted(true);
        setSubmittedRegId(targetId);
        onSubmitted?.();
        clearActiveSession();
        store.resetForm();
        if (typeof window !== "undefined") {
          const newUrl = new URL(window.location.href);
          newUrl.searchParams.delete("draftId");
          newUrl.searchParams.delete("step");
          window.history.replaceState(null, "", newUrl.toString());
        }
        toast.success("Egg Donor Registration submitted successfully!");
      } else {
        const msg = res.error || "Submission failed. Please review your details and try again.";
        setFormBannerError(msg);
        toast.error(msg);
      }
    } catch (err: unknown) {
      console.error("Submission error:", err);
      const msg =
        err instanceof Error ? err.message : "An unexpected error occurred during submission.";
      setFormBannerError(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <EggSubmittedReceipt
        submittedRegId={submittedRegId}
        copiedId={copiedId}
        onCopyId={handleCopyId}
      />
    );
  }

  if (!isOtpVerified) {
    return (
      <div className="space-y-4">
        {formBannerError && (
          <div
            role="alert"
            className="font-body max-w-lg mx-auto px-4 pt-4"
          >
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50 text-rose-900 text-xs sm:text-sm flex items-start justify-between gap-3">
              <div className="space-y-1 leading-relaxed">
                <p className="font-semibold text-rose-950">Unable to Resume Draft</p>
                <p>{formBannerError}</p>
                <p className="text-xs text-rose-800 pt-1">
                  Verify your Aadhaar &amp; mobile below to start fresh, or call{" "}
                  <a href="tel:+919667780807" className="font-semibold underline">
                    +91 96677 80807
                  </a>
                  .
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFormBannerError(null)}
                className="text-rose-700 hover:text-rose-950 p-1 rounded-lg cursor-pointer shrink-0"
                aria-label="Dismiss error"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
        <EggOtpGate
        aadhaarInput={aadhaarInput}
        setAadhaarInput={setAadhaarInput}
        phoneInput={phoneInput}
        setPhoneInput={setPhoneInput}
        otpInput={otpInput}
        setOtpInput={setOtpInput}
        otpSent={otpSent}
        setOtpSent={setOtpSent}
        otpLoading={otpLoading}
        otpError={otpError}
        setOtpError={setOtpError}
        resendCountdown={resendCountdown}
        agentCode={agentCode}
        detectedDraftSession={detectedDraftSession}
        onResumeDraft={async (session) => {
          const res = await getEggRegistrationAction(session.registrationId);
          if (!res.success || !res.registration) {
            clearActiveSession();
            setDetectedDraftSession(null);
            setIsOtpVerified(false);
            if (session.aadhaarInput) setAadhaarInput(session.aadhaarInput);
            if (session.phoneInput) setPhoneInput(session.phoneInput);
            toast.info("Your verification session expired. Please verify OTP to resume your draft.");
            return;
          }
          loadFromServer(res.registration);
          setIsOtpVerified(true);
          setAadhaarInput(res.registration.personalInfo?.aadhaarNumber || session.aadhaarInput || "");
          setPhoneInput(res.registration.contactInfo?.mobileNumber || session.phoneInput || "");
          const resumeStep = res.registration.currentStep || session.currentStep || 1;
          setCurrentStep(resumeStep);
          setRegistrationId(res.registration.registrationId);
          if (res.registration.status !== "DRAFT") {
            setIsSubmitted(true);
            setSubmittedRegId(res.registration.registrationId);
            return;
          }
          saveActiveSession({ isOtpVerified: true, currentStep: resumeStep });
          if (typeof window !== "undefined") {
            const newUrl = new URL(window.location.href);
            newUrl.searchParams.set("draftId", res.registration.registrationId);
            newUrl.searchParams.set("step", String(resumeStep));
            window.history.replaceState(null, "", newUrl.toString());
          }
          toast.success(`Resumed registration from Step ${resumeStep}!`);
        }}
        onDiscardDraft={() => {
          clearActiveSession();
          setDetectedDraftSession(null);
          store.resetForm();
          toast.info("Cleared previous session. Ready to start fresh.");
        }}
        onSendOtp={handleSendOtp}
        onVerifyOtp={handleVerifyOtp}
      />
      </div>
    );
  }

  const currentStepInfo =
    EGG_WIZARD_STEPS.find((s) => s.step === currentStep) ?? EGG_WIZARD_STEPS[0];

  const stepDescriptions: Record<number, string> = {
    1: "Provide your legal identity, residential address, spouse details, and emergency contact.",
    2: "Share your obstetric history, clinical measurements, and general medical background.",
    3: "Upload clear identity proofs, passport photograph, and digital signature.",
    4: "Verify every entered detail carefully before proceeding to statutory declarations.",
    5: "Confirm mandatory ART Act 2021 declarations and submit your registration dossier.",
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="font-body">
        {/* ================= FOCUSED CLINICAL INTAKE TOP BAR ================= */}
        <div className="sticky top-0 z-30 bg-[#faf7f0]/95 backdrop-blur-md border-b border-[#1d3840]/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Image
                src="/img/logo.webp"
                alt="Mediyaz ART Bank"
                width={96}
                height={32}
                className="h-8 w-auto object-contain shrink-0"
                priority
              />
              <span className="h-5 w-px bg-[#1d3840]/15 hidden sm:block" aria-hidden="true" />
              <div className="min-w-0 hidden sm:block">
                <p className="text-xs font-semibold text-[#162d34] truncate leading-tight">
                  Egg Donor Dossier
                </p>
                <div className="flex items-center gap-1.5 text-[11px] text-[#536c72] leading-tight mt-0.5">
                  {autoSaveStatus === "saving" ? (
                    <>
                      <Loader2 className="w-3 h-3 animate-spin text-[#285b63]" aria-hidden="true" />
                      <span>Saving draft…</span>
                    </>
                  ) : (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" aria-hidden="true" />
                      <span>Auto-saved{lastSavedTime ? ` · ${lastSavedTime}` : ""}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              {registrationId && (
                <button
                  type="button"
                  onClick={() => handleCopyId(registrationId)}
                  className="focus-ring inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-white text-[#162d34] border border-[#1d3840]/15 hover:border-[#285b63]/40 transition-colors cursor-pointer"
                  aria-label="Copy Registration ID"
                  title="Click to copy Registration ID"
                >
                  <span className="truncate max-w-[130px] sm:max-w-none">{registrationId}</span>
                  {copiedId ? (
                    <Check className="w-3 h-3 text-emerald-700 shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3 h-3 text-[#285b63] shrink-0" aria-hidden="true" />
                  )}
                </button>
              )}

              <a
                href="tel:+919667780807"
                className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#41595f] hover:text-[#162d34] hover:bg-[#edf5f2] transition-colors"
                title="Need help? Call Mediyaz Match Desk"
              >
                <Phone className="w-3.5 h-3.5 text-[#285b63]" aria-hidden="true" />
                <span className="tabular-nums">+91 96677 80807</span>
              </a>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsExitModalOpen(true)}
                className="h-9 px-3 text-xs text-[#c53b2c] border-[#c53b2c]/25 bg-white hover:bg-[#fdf1ef] hover:text-[#a82f22] rounded-xl gap-1.5 font-semibold shrink-0 cursor-pointer"
                title="Save draft and exit current session"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Exit</span>
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          {/* ================= STEPPER ================= */}
          <div className="mb-6 sm:mb-7">
            <div className="hidden sm:flex items-start justify-between relative max-w-3xl mx-auto">
              <div className="absolute top-[18px] left-5 right-5 h-[2px] bg-[#1d3840]/12 z-0" />
              <motion.div
                className="absolute top-[18px] left-5 h-[2px] bg-[#1d3840] z-0 origin-left"
                initial={false}
                animate={{ width: `calc(${((currentStep - 1) / 4) * 100}% - ${((currentStep - 1) / 4) * 40}px)` }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />

              {EGG_WIZARD_STEPS.map((item) => {
                const isPassed = currentStep > item.step;
                const isCurrent = currentStep === item.step;
                const StepWrapper = isPassed ? "button" : "div";
                return (
                  <StepWrapper
                    key={item.step}
                    {...(isPassed
                      ? {
                          type: "button" as const,
                          onClick: () => goToStep(item.step),
                          title: `Return to Step ${item.step}: ${item.label}`,
                        }
                      : {})}
                    className={`flex flex-col items-center z-10 w-28 text-center ${
                      isPassed ? "cursor-pointer group focus:outline-none" : ""
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-xs tabular-nums transition-all ${
                        isPassed
                          ? "bg-[#1d3840] text-[#e3c582] group-hover:bg-[#285b63] group-focus-visible:ring-2 group-focus-visible:ring-[#285b63] group-focus-visible:ring-offset-2"
                          : isCurrent
                          ? "bg-[#c53b2c] text-white ring-4 ring-[#c53b2c]/18"
                          : "bg-white border border-[#1d3840]/20 text-[#536c72]"
                      }`}
                    >
                      {isPassed ? <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> : item.step}
                    </div>
                    <span
                      className={`text-[11px] mt-2 leading-tight transition-colors ${
                        isCurrent
                          ? "text-[#162d34] font-semibold"
                          : isPassed
                          ? "text-[#1d3840] font-medium group-hover:text-[#285b63]"
                          : "text-[#536c72] font-medium"
                      }`}
                    >
                      {item.label}
                    </span>
                  </StepWrapper>
                );
              })}
            </div>

            {/* Mobile Compact Progress Header */}
            <div className="sm:hidden space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#162d34]">
                  Step {currentStep} of 5 &middot; {currentStepInfo.label}
                </span>
                <span className="text-[11px] text-[#536c72] tabular-nums font-medium">
                  {Math.round((currentStep / 5) * 100)}%
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#1d3840]/12 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-[#1d3840]"
                  initial={false}
                  animate={{ width: `${(currentStep / 5) * 100}%` }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          </div>

          {/* ================= COMPACT DRAFT RESTORED STRIP ================= */}
          <AnimatePresence>
            {restoredNotice && restoredNotice.show && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mb-4 px-4 py-2.5 rounded-xl border border-[#285b63]/20 bg-[#edf5f2] text-[#162d34] flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-[#285b63] shrink-0" aria-hidden="true" />
                  <p className="truncate text-[#162d34]">
                    <span className="font-semibold">Draft restored</span>
                    <span className="text-[#41595f]">
                      {" "}— continuing from Step {restoredNotice.step} with your verified phone and Aadhaar.
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setRestoredNotice(null)}
                  className="focus-ring text-[#536c72] hover:text-[#162d34] p-1 rounded-lg hover:bg-white/70 transition-colors shrink-0 cursor-pointer"
                  aria-label="Dismiss notice"
                  title="Dismiss notice"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ================= ERROR / FAILURE BANNER ================= */}
          {formBannerError && (
            <div
              role="alert"
              className="mb-5 p-4 rounded-xl border border-rose-200 bg-rose-50 text-rose-900 flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
                <span className="font-semibold shrink-0">Action Needed:</span>
                <span>{formBannerError}</span>
              </div>
              <button
                type="button"
                onClick={() => setFormBannerError(null)}
                className="text-rose-700 hover:text-rose-950 p-1 rounded-lg cursor-pointer shrink-0"
                aria-label="Dismiss error"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* ================= MAIN WIZARD CARD ================= */}
          <Card className="rounded-2xl border border-[#1d3840]/12 bg-white shadow-none overflow-hidden">
            {/* Clinical Dossier Header */}
            <div className="bg-white border-b border-[#1d3840]/10">
              <div className="px-5 sm:px-8 pt-6 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="min-w-0">
                  <h1 className="font-editorial text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.02em] text-[#162d34] leading-tight">
                    {currentStepInfo.label}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#41595f] mt-1.5 leading-relaxed max-w-[65ch]">
                    {stepDescriptions[currentStep]}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#536c72] tabular-nums shrink-0">
                  Step {currentStep} of 5
                </span>
              </div>

              {/* Verified Identity Strip */}
              {(contactInfo.mobileNumber || phoneInput || personalInfo.aadhaarNumber || aadhaarInput || contactInfo.emailAddress || emailInput) && (
                <div className="bg-[#faf7f0]/75 border-t border-[#1d3840]/10 px-5 sm:px-8 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-[#41595f]">
                  {(contactInfo.mobileNumber || phoneInput) && (
                    <span className="inline-flex items-center gap-1.5 font-mono font-medium">
                      <Phone className="w-3 h-3 text-[#285b63]" aria-hidden="true" />
                      <span>+91 {contactInfo.mobileNumber || phoneInput}</span>
                    </span>
                  )}

                  {(personalInfo.aadhaarNumber || aadhaarInput) && (
                    <span className="inline-flex items-center gap-1.5 font-mono font-medium">
                      <CreditCard className="w-3 h-3 text-[#285b63]" aria-hidden="true" />
                      <span>
                        {(() => {
                          const raw = (personalInfo.aadhaarNumber || aadhaarInput).trim();
                          return raw.length === 12
                            ? `Aadhaar ${raw.slice(0, 4)} ${raw.slice(4, 8)} ${raw.slice(8)}`
                            : `Aadhaar ${raw}`;
                        })()}
                      </span>
                    </span>
                  )}

                  {(contactInfo.emailAddress || emailInput) && (
                    <span className="inline-flex items-center gap-1.5 font-mono font-medium max-w-full truncate">
                      <Mail className="w-3 h-3 text-[#285b63] shrink-0" aria-hidden="true" />
                      <span className="truncate">{contactInfo.emailAddress || emailInput}</span>
                    </span>
                  )}
                </div>
              )}
            </div>

            <CardContent className="donor-wizard-form p-5 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {currentStep === 1 && (
                  <EggStepPersonalInfo
                    personalInfo={personalInfo}
                    contactInfo={contactInfo}
                    emergencyContact={emergencyContact}
                    referral={referral}
                    agentCode={agentCode}
                    phoneInput={phoneInput}
                    sameAsResidential={sameAsResidential}
                    setSameAsResidential={setSameAsResidential}
                    setEmailInput={setEmailInput}
                    setAgentCode={setAgentCode}
                    errors={errors}
                    clearError={clearError}
                    updatePersonalInfo={updatePersonalInfo}
                    updateContactInfo={updateContactInfo}
                    updateEmergencyContact={updateEmergencyContact}
                    updateReferral={updateReferral}
                  />
                )}

                {currentStep === 2 && (
                  <EggStepClinicalInfo
                    donorInfo={donorInfo}
                    medicalInfo={medicalInfo}
                    errors={errors}
                    clearError={clearError}
                    updateDonorInfo={updateDonorInfo}
                    updateMedicalInfo={updateMedicalInfo}
                  />
                )}

                {currentStep === 3 && (
                  <EggStepDocuments
                    documents={documents}
                    errors={errors}
                    updateDocuments={updateDocuments}
                  />
                )}

                {currentStep === 4 && (
                  <EggRegistrationDetailsReview
                    registrationId={registrationId}
                    personalInfo={personalInfo}
                    contactInfo={contactInfo}
                    donorInfo={donorInfo}
                    medicalInfo={medicalInfo}
                    emergencyContact={emergencyContact}
                    referral={referral}
                    documents={documents}
                    onEditStep={(step) => goToStep(step)}
                  />
                )}

                {currentStep === 5 && (
                  <EggRegistrationReview
                    registrationId={registrationId}
                    personalInfo={personalInfo}
                    contactInfo={contactInfo}
                    donorInfo={donorInfo}
                    medicalInfo={medicalInfo}
                    documents={documents}
                    consent={consent}
                    errors={errors}
                    updateConsent={updateConsent}
                    onEditStep={(step) => goToStep(step)}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Grounded Footer Controls */}
            <div className="-mx-5 sm:-mx-8 -mb-5 sm:-mb-8 mt-8 px-5 sm:px-8 py-4 bg-[#faf7f0]/75 border-t border-[#1d3840]/10 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
              {currentStep > 1 ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => goToStep(Math.max(currentStep - 1, 1))}
                  className="min-h-[44px] px-5 rounded-xl border-[#1d3840]/20 bg-white text-[#162d34] hover:bg-[#edf5f2] text-xs sm:text-sm font-semibold gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </Button>
              ) : (
                <div className="hidden sm:block" />
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleSaveDraftManual}
                  disabled={isSavingManual}
                  className="min-h-[44px] text-xs sm:text-sm font-semibold gap-1.5 border-[#285b63]/30 bg-white text-[#1d3840] hover:bg-[#edf5f2] px-4 rounded-xl cursor-pointer"
                  title="Save current details to draft without advancing to next step"
                >
                  {isSavingManual ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#285b63]" aria-hidden="true" />
                  ) : (
                    <Save className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
                  )}
                  <span>Save as Draft</span>
                </Button>

                {currentStep < 5 ? (
                  <Button
                    type="button"
                    onClick={handleNextStep}
                    disabled={isSaving}
                    className="min-h-[44px] bg-[#1d3840] hover:bg-[#162d34] text-white text-xs sm:text-sm font-semibold gap-1.5 px-6 rounded-xl cursor-pointer"
                  >
                    {isSaving && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    <span>Next Step</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleFinalSubmit}
                    disabled={isSubmitting}
                    className="min-h-[46px] bg-[#c53b2c] hover:bg-[#a82f22] text-white text-xs sm:text-sm font-semibold gap-2 px-7 rounded-xl cursor-pointer"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>Submit Egg Donor Registration</span>
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <EggExitModal
          open={isExitModalOpen}
          isExiting={isExiting}
          registrationId={registrationId}
          currentStep={currentStep}
          phoneInput={phoneInput}
          aadhaarInput={aadhaarInput}
          onClose={() => setIsExitModalOpen(false)}
          onConfirmExit={handleConfirmExit}
        />
        </div>
      </div>
    </MotionConfig>
  );
}
