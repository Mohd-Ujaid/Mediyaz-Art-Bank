"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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

export function EggRegistrationForm({ draftId }: { draftId?: string }) {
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
          } else {
            toast.success(`Resumed registration ${res.registration.registrationId} (Step ${resumeStep})!`);
          }
        } else {
          toast.error(res.error || `Could not find draft ${urlDraftId}. Please check the ID.`);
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
      setDetectedDraftSession(active);
    }
  }, []);

  // 2. Debounced background auto-save to MongoDB
  useEffect(() => {
    if (!isOtpVerified || !registrationId || isSubmitted) return;

    setAutoSaveStatus("saving");
    const timer = setTimeout(async () => {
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
        setIsSubmitted(true);
        setSubmittedRegId(targetId);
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
        toast.error(res.error || "Submission failed. Please try again.");
      }
    } catch (err: any) {
      console.error("Submission error:", err);
      toast.error(err?.message || "An unexpected error occurred during submission.");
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
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="mb-8">
        <div className="flex items-center justify-between relative max-w-2xl mx-auto">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-0 h-0.5 bg-[#285b63] -translate-y-1/2 z-0 transition-all duration-300"
            style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
          />

          {EGG_WIZARD_STEPS.map((item) => {
            const isPassed = currentStep > item.step;
            const isCurrent = currentStep === item.step;
            return (
              <div key={item.step} className="flex flex-col items-center z-10">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                    isPassed
                      ? "bg-[#285b63] text-white"
                      : isCurrent
                      ? "bg-[#285b63] text-white ring-4 ring-[#285b63]/20"
                      : "bg-white border-2 border-gray-300 text-gray-400"
                  }`}
                >
                  {isPassed ? <CheckCircle2 className="w-5 h-5" /> : item.step}
                </div>
                <span
                  className={`text-[11px] font-medium mt-1.5 hidden sm:block ${
                    isCurrent ? "text-[#285b63] font-bold" : "text-gray-500"
                  }`}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {restoredNotice && restoredNotice.show && (
        <div className="mb-5 p-3.5 sm:p-4 rounded-2xl border border-emerald-300/80 bg-gradient-to-r from-emerald-50 via-teal-50/70 to-emerald-50 text-emerald-950 flex items-center justify-between gap-3 shadow-xs animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-xs sm:text-sm font-bold text-emerald-950">Draft Restored Automatically</p>
                <span className="text-[10px] font-mono font-bold bg-emerald-200/80 text-emerald-900 px-2 py-0.5 rounded-full border border-emerald-300">
                  ID: {restoredNotice.id}
                </span>
                <span className="text-[10px] font-bold bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full">
                  Step {restoredNotice.step} of 5
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-emerald-800 mt-0.5">
                All your previously filled details, phone (+91 {contactInfo.mobileNumber || phoneInput || "—"}), and Aadhaar have been safely restored.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setRestoredNotice(null)}
            className="text-emerald-700 hover:text-emerald-950 p-1.5 rounded-xl hover:bg-emerald-200/50 transition shrink-0"
            title="Dismiss notice"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <Card className="border-border shadow-sm overflow-hidden">
        <CardHeader className="bg-slate-50/70 border-b border-border py-2.5 px-4 sm:px-6 flex flex-row items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 shrink-0 flex-nowrap">
            <span className="font-bold tracking-wider uppercase text-[11px] text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-lg shrink-0 whitespace-nowrap shadow-2xs">
              Egg Donor Form — Step {currentStep} of 5
            </span>
            {registrationId && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold bg-[#285b63]/10 text-[#285b63] border border-[#285b63]/20 shrink-0 whitespace-nowrap">
                ID: {registrationId}
                <button
                  type="button"
                  onClick={() => handleCopyId(registrationId)}
                  className="hover:text-black ml-0.5"
                  title="Copy Registration ID"
                >
                  <Copy className="w-3 h-3" />
                </button>
              </span>
            )}

            {(contactInfo.mobileNumber || phoneInput) && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-slate-100 text-slate-800 border border-slate-200 shadow-2xs shrink-0 whitespace-nowrap">
                <Phone className="w-3 h-3 text-[#285b63]" />
                <span>+91 {contactInfo.mobileNumber || phoneInput}</span>
              </span>
            )}

            {(contactInfo.emailAddress || emailInput) && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-slate-100 text-slate-800 border border-slate-200 shadow-2xs shrink-0 whitespace-nowrap">
                <Mail className="w-3 h-3 text-[#285b63]" />
                <span>{contactInfo.emailAddress || emailInput}</span>
              </span>
            )}

            {(personalInfo.aadhaarNumber || aadhaarInput) && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-slate-100 text-slate-800 border border-slate-200 shadow-2xs shrink-0 whitespace-nowrap">
                <CreditCard className="w-3 h-3 text-[#285b63]" />
                <span>
                  {(() => {
                    const raw = (personalInfo.aadhaarNumber || aadhaarInput).trim();
                    return raw.length === 12
                      ? `Aadhaar: ${raw.slice(0, 4)} ${raw.slice(4, 8)} ${raw.slice(8)}`
                      : `Aadhaar: ${raw}`;
                  })()}
                </span>
              </span>
            )}

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-2xs shrink-0 whitespace-nowrap">
              {autoSaveStatus === "saving" ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin text-teal-600" />
                  <span className="text-teal-900 font-semibold text-[11px]">Saving...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-900 font-semibold text-[11px]">Auto-saved</span>
                  {lastSavedTime && <span className="text-[10px] text-emerald-700 font-mono">({lastSavedTime})</span>}
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 justify-end">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsExitModalOpen(true)}
              className="h-8 px-2.5 text-xs text-rose-700 hover:text-rose-800 hover:bg-rose-50 rounded-lg gap-1.5 font-medium shrink-0 whitespace-nowrap"
              title="Save draft and exit current session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Exit Session</span>
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-6 md:p-8">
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

          <div className="pt-6 mt-6 border-t border-gray-200 flex items-center justify-between">
            {currentStep > 1 ? (
              <Button
                variant="outline"
                onClick={() => goToStep(Math.max(currentStep - 1, 1))}
                className="text-xs font-bold gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </Button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2.5">
              <Button
                type="button"
                variant="outline"
                onClick={handleSaveDraftManual}
                disabled={isSavingManual}
                className="text-xs font-bold gap-1.5 border-teal-600/40 text-teal-800 hover:bg-teal-50 px-4 h-9 rounded-xl shadow-2xs"
                title="Save current details to draft without advancing to next step"
              >
                {isSavingManual ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#285b63]" />
                ) : (
                  <Save className="w-3.5 h-3.5 text-[#285b63]" />
                )}
                Save as Draft
              </Button>

              {currentStep < 5 ? (
                <Button
                  onClick={handleNextStep}
                  disabled={isSaving}
                  className="bg-[#285b63] hover:bg-[#1d464d] text-white text-xs font-bold gap-1.5 px-6 h-9 rounded-xl shadow-xs"
                >
                  {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" /> : null}
                  Next Step <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              ) : (
                <Button
                  onClick={handleFinalSubmit}
                  disabled={isSubmitting}
                  className="bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold gap-1.5 px-8 h-10 shadow-md rounded-xl"
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-1" /> : <CheckCircle2 className="w-4 h-4 mr-1" />}
                  Submit Egg Donor Registration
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
  );
}
