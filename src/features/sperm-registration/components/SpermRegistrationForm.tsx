"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useSpermFormStore } from "../store/sperm-registration.store";
import { SpermRegistrationReview } from "./SpermRegistrationReview";
import { SpermSubmittedReceipt } from "./SpermSubmittedReceipt";
import { SpermOtpGate } from "./SpermOtpGate";
import { SpermStepPersonalInfo } from "./SpermStepPersonalInfo";
import { SpermStepClinicalInfo } from "./SpermStepClinicalInfo";
import { SpermStepDocuments } from "./SpermStepDocuments";
import { SPERM_WIZARD_STEPS } from "../constants";
import {
  validateSpermStep1,
  validateSpermStep3,
  validateSpermStep4,
} from "../utils/validation";
import {
  createDraftSpermRegistrationAction,
  getSpermRegistrationAction,
  updateSpermRegistrationStepAction,
  submitSpermRegistrationAction,
} from "../actions/sperm-registration.actions";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  CreditCard,
  Phone,
  Loader2,
  ArrowRight,
  ArrowLeft,
  Mail,
  Copy,
} from "lucide-react";
import { toast } from "sonner";

export function SpermRegistrationForm({
  draftId,
  onSubmitted,
}: {
  draftId?: string;
  onSubmitted?: () => void;
}) {
  const searchParams = useSearchParams();
  const store = useSpermFormStore();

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
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedRegId, setSubmittedRegId] = useState("");
  const [copiedId, setCopiedId] = useState(false);
  const [formBannerError, setFormBannerError] = useState<string | null>(null);

  const {
    registrationId,
    setRegistrationId,
    personalInfo,
    contactInfo,
    medicalInfo,
    donorInfo,
    documents,
    emergencyContact,
    consent,
    referral,
    agentCode,
    updatePersonalInfo,
    updateContactInfo,
    updateMedicalInfo,
    updateDonorInfo,
    updateDocuments,
    updateEmergencyContact,
    updateConsent,
    updateReferral,
    setAgentCode,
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

  useEffect(() => {
    if (draftId) {
      getSpermRegistrationAction(draftId)
        .then((res) => {
          if (res.success && res.registration) {
            setFormBannerError(null);
            loadFromServer(res.registration);
            setIsOtpVerified(true);
            setAadhaarInput(res.registration.personalInfo?.aadhaarNumber || "");
            setPhoneInput(res.registration.contactInfo?.mobileNumber || "");
            if (res.registration.contactInfo?.emailAddress) {
              setEmailInput(res.registration.contactInfo.emailAddress);
            }
            if (res.registration.status !== "DRAFT") {
              setIsSubmitted(true);
              setSubmittedRegId(res.registration.registrationId);
              onSubmitted?.();
            }
          } else {
            const msg =
              res.error ||
              "We couldn't find or resume that draft record. Please verify your Aadhaar and WhatsApp number below to continue.";
            setFormBannerError(msg);
          }
        })
        .catch(() => {
          setFormBannerError(
            "Unable to load your saved draft due to a connection error. Please check your internet connection or verify below to continue."
          );
        });
    }
  }, [draftId]);

  useEffect(() => {
    if (resendCountdown <= 0) return;
    const timer = setTimeout(() => setResendCountdown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCountdown]);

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
          donorType: "Sperm Donor",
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
        const createRes = await createDraftSpermRegistrationAction({
          personalInfo: { aadhaarNumber: aadhaarInput, gender: "Male" },
          contactInfo: { mobileNumber: phoneInput },
          registrationSource: "online_inquiry",
          referral,
          agentCode: agentCode || (referral?.sourceReferralType === "Refer" ? referral?.patientOrDonorId : undefined),
        });

        if (createRes.success && createRes.registration) {
          loadFromServer(createRes.registration);
          setRegistrationId(createRes.registrationId);
          setIsOtpVerified(true);
          updatePersonalInfo({ aadhaarNumber: aadhaarInput, gender: "Male" });
          updateContactInfo({ mobileNumber: phoneInput });
          toast.success(createRes.isExisting ? "Existing draft loaded!" : "New draft initiated!");
        } else {
          const msg = createRes.error || "Failed to initialize registration record. Please try again.";
          setOtpError(msg);
          toast.error(msg);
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
      const errs = validateSpermStep1(personalInfo, contactInfo, referral, agentCode);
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
    if (currentStep === 3) {
      const errs = validateSpermStep3(documents);
      setErrors(errs);
      if (Object.keys(errs).length > 0) {
        toast.error("Please upload all required identity documents & signature.");
        return;
      }
    }

    setCurrentStep((prev) => Math.min(prev + 1, 4));
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (registrationId) {
      setIsSaving(true);
      updateSpermRegistrationStepAction(registrationId, {
        personalInfo,
        contactInfo,
        medicalInfo,
        donorInfo,
        documents,
        emergencyContact,
        consent,
        referral,
        agentCode: agentCode || (referral?.sourceReferralType === "Refer" ? referral?.patientOrDonorId : undefined),
        currentStep: currentStep + 1,
      })
        .catch((saveErr) => console.warn("Auto-save draft warning:", saveErr))
        .finally(() => setIsSaving(false));
    }
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFinalSubmit = async () => {
    const errs = validateSpermStep4(consent);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("Please confirm all mandatory statutory consent declarations.");
      return;
    }

    if (!registrationId) return;

    setIsSubmitting(true);
    try {
      const res = await submitSpermRegistrationAction(registrationId, {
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
        setSubmittedRegId(registrationId);
        onSubmitted?.();
        toast.success("Sperm Donor Registration submitted successfully!");
      } else {
        const msg = res.error || "Submission failed. Please review your details and try again.";
        setFormBannerError(msg);
        toast.error(msg);
      }
    } catch (err: unknown) {
      console.error("Sperm submission error:", err);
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
      <SpermSubmittedReceipt
        submittedRegId={submittedRegId}
        copiedId={copiedId}
        onCopyId={handleCopyId}
      />
    );
  }

  if (!isOtpVerified) {
    return (
      <>
        {formBannerError && (
          <div
            role="alert"
            className="font-body max-w-lg mx-auto mb-5 rounded-2xl border border-[#c53b2c]/25 bg-[#c53b2c]/8 px-4 py-3.5 text-sm text-[#162d34]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#c53b2c] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-semibold text-[#162d34] leading-snug">
                    Unable to Resume Draft
                  </p>
                  <p className="text-xs text-[#41595f] leading-relaxed">
                    {formBannerError}
                  </p>
                  <p className="text-xs text-[#41595f] pt-0.5">
                    Need help? Call our Donor Care Desk at{" "}
                    <a
                      href="tel:+919667780807"
                      className="font-semibold text-[#1d3840] underline underline-offset-2 hover:text-[#c53b2c]"
                    >
                      +91 96677 80807
                    </a>
                    .
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setFormBannerError(null)}
                aria-label="Dismiss error message"
                className="text-xs font-semibold text-[#536c72] hover:text-[#162d34] px-2 py-1 rounded-lg transition-colors shrink-0"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
        <SpermOtpGate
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
          onSendOtp={handleSendOtp}
          onVerifyOtp={handleVerifyOtp}
        />
      </>
    );
  }

  const currentStepInfo =
    SPERM_WIZARD_STEPS.find((s) => s.step === currentStep) ?? SPERM_WIZARD_STEPS[0];

  const stepDescriptions: Record<number, string> = {
    1: "Provide your legal identity, residential address, and emergency contact details.",
    2: "Share your physical profile, medical history, and semen screening parameters.",
    3: "Upload clear identity proofs, passport photograph, and digital signature.",
    4: "Review your entered details, confirm statutory declarations, and submit.",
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
                  Sperm Donor Dossier
                </p>
                <div className="flex items-center gap-1.5 text-[11px] text-[#536c72] leading-tight mt-0.5">
                  {isSaving ? (
                    <>
                      <Loader2 className="w-3 h-3 animate-spin text-[#285b63]" aria-hidden="true" />
                      <span>Saving draft…</span>
                    </>
                  ) : (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" aria-hidden="true" />
                      <span>ART Act 2021 Intake</span>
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
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#41595f] hover:text-[#162d34] hover:bg-[#edf5f2] transition-colors"
                title="Need help? Call Mediyaz Match Desk"
              >
                <Phone className="w-3.5 h-3.5 text-[#285b63]" aria-hidden="true" />
                <span className="tabular-nums">+91 96677 80807</span>
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          {/* ================= STEPPER ================= */}
          <div className="mb-6 sm:mb-7">
            <div className="hidden sm:flex items-start justify-between relative max-w-2xl mx-auto">
              <div className="absolute top-[18px] left-5 right-5 h-[2px] bg-[#1d3840]/12 z-0" />
              <motion.div
                className="absolute top-[18px] left-5 h-[2px] bg-[#1d3840] z-0 origin-left"
                initial={false}
                animate={{ width: `calc(${((currentStep - 1) / 3) * 100}% - ${((currentStep - 1) / 3) * 40}px)` }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />

              {SPERM_WIZARD_STEPS.map((item) => {
                const isPassed = currentStep > item.step;
                const isCurrent = currentStep === item.step;
                const StepWrapper = isPassed ? "button" : "div";
                return (
                  <StepWrapper
                    key={item.step}
                    {...(isPassed
                      ? {
                          type: "button" as const,
                          onClick: () => {
                            setCurrentStep(item.step);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          },
                          title: `Return to Step ${item.step}: ${item.label}`,
                        }
                      : {})}
                    className={`flex flex-col items-center z-10 w-32 text-center ${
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
                  Step {currentStep} of 4 &middot; {currentStepInfo.label}
                </span>
                <span className="text-[11px] text-[#536c72] tabular-nums font-medium">
                  {Math.round((currentStep / 4) * 100)}%
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#1d3840]/12 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-[#1d3840]"
                  initial={false}
                  animate={{ width: `${(currentStep / 4) * 100}%` }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          </div>

          {/* ================= ERROR / FAILURE BANNER ================= */}
          {formBannerError && (
            <div
              role="alert"
              className="mb-5 p-4 rounded-xl border border-rose-200 bg-rose-50 text-rose-900 text-xs sm:text-sm flex items-start justify-between gap-3"
            >
              <div className="leading-relaxed">
                <strong className="font-semibold">Submission Error: </strong>
                <span>{formBannerError}</span>
              </div>
              <button
                type="button"
                onClick={() => setFormBannerError(null)}
                className="text-rose-700 hover:text-rose-950 font-semibold text-xs underline shrink-0 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* ================= MAIN WIZARD CARD ================= */}
          <Card className="rounded-2xl border border-[#1d3840]/12 bg-white shadow-none overflow-hidden">
            <div className="bg-white border-b border-[#1d3840]/10">
              <div className="px-5 sm:px-8 pt-6 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="min-w-0">
                  <h1 className="font-editorial text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.02em] text-[#162d34] leading-tight">
                    {currentStep === 1 && "Identity & Contact Details"}
                    {currentStep === 2 && "Medical Profile & Semen Screening"}
                    {currentStep === 3 && "Identity Proofs & Signature"}
                    {currentStep === 4 && "Review & Legal Declarations"}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#41595f] mt-1.5 leading-relaxed max-w-[65ch]">
                    {stepDescriptions[currentStep]}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#536c72] tabular-nums shrink-0">
                  Step {currentStep} of 4
                </span>
              </div>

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
                  <SpermStepPersonalInfo
                    personalInfo={personalInfo}
                    contactInfo={contactInfo}
                    emergencyContact={emergencyContact}
                    referral={referral}
                    agentCode={agentCode}
                    phoneInput={phoneInput}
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
                  <SpermStepClinicalInfo
                    donorInfo={donorInfo}
                    medicalInfo={medicalInfo}
                    updateDonorInfo={updateDonorInfo}
                    updateMedicalInfo={updateMedicalInfo}
                  />
                )}

                {currentStep === 3 && (
                  <SpermStepDocuments
                    documents={documents}
                    errors={errors}
                    updateDocuments={updateDocuments}
                  />
                )}

                {currentStep === 4 && (
                  <SpermRegistrationReview
                    registrationId={registrationId}
                    personalInfo={personalInfo}
                    contactInfo={contactInfo}
                    donorInfo={donorInfo}
                    medicalInfo={medicalInfo}
                    emergencyContact={emergencyContact}
                    referral={referral}
                    documents={documents}
                    consent={consent}
                    errors={errors}
                    updateConsent={updateConsent}
                    onEditStep={(step) => {
                      setCurrentStep(step);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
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
                  onClick={handlePrevStep}
                  className="min-h-[44px] px-5 rounded-xl border-[#1d3840]/20 bg-white text-[#162d34] hover:bg-[#edf5f2] text-xs sm:text-sm font-semibold gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </Button>
              ) : (
                <div className="hidden sm:block" />
              )}

              <div className="flex items-center justify-end">
                {currentStep < 4 ? (
                  <Button
                    type="button"
                    onClick={handleNextStep}
                    disabled={isSaving}
                    className="w-full sm:w-auto min-h-[44px] bg-[#1d3840] hover:bg-[#162d34] text-white text-xs sm:text-sm font-semibold gap-1.5 px-6 rounded-xl cursor-pointer"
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
                    className="w-full sm:w-auto min-h-[46px] bg-[#c53b2c] hover:bg-[#a82f22] text-white text-xs sm:text-sm font-semibold gap-2 px-7 rounded-xl cursor-pointer"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>Submit Sperm Donor Registration</span>
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </MotionConfig>
  );
}
