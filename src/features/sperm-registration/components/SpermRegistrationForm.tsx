"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  CheckCircle2,
  Phone,
  Loader2,
  ArrowRight,
  ArrowLeft,
  Mail,
} from "lucide-react";
import { toast } from "sonner";

export function SpermRegistrationForm({ draftId }: { draftId?: string }) {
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
      getSpermRegistrationAction(draftId).then((res) => {
        if (res.success && res.registration) {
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
          }
        }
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
          toast.error("Failed to initialize registration record.");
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
        setIsSubmitted(true);
        setSubmittedRegId(registrationId);
        toast.success("Sperm Donor Registration submitted successfully!");
      } else {
        toast.error(res.error || "Submission failed. Please try again.");
      }
    } catch (err: any) {
      console.error("Sperm submission error:", err);
      toast.error(err?.message || "An unexpected error occurred during submission.");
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
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-8">
        <div className="flex items-center justify-between relative max-w-2xl mx-auto">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-0 h-0.5 bg-[#285b63] -translate-y-1/2 z-0 transition-all duration-300"
            style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
          />

          {SPERM_WIZARD_STEPS.map((item) => {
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

      <Card className="border-border shadow-sm overflow-hidden">
        <CardHeader className="bg-slate-50/50 border-b border-border py-4 px-6 flex flex-row items-center justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-[#285b63] bg-[#285b63]/10 px-2 py-0.5 rounded">
              Sperm Donor Registry — Step {currentStep} of 4
            </span>
            <CardTitle className="text-lg font-serif text-[#1d3840] mt-1">
              {currentStep === 1 && "Identity & Contact Details"}
              {currentStep === 2 && "Medical Profile & Semen Screening Parameters"}
              {currentStep === 3 && "Identity Proofs & Signature Upload"}
              {currentStep === 4 && "Review & Legal Declarations"}
            </CardTitle>
          </div>
          <div className="flex items-center gap-2">
            {(contactInfo.mobileNumber || phoneInput) && (
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-slate-100 text-slate-800 border border-slate-200">
                <Phone className="w-3 h-3 text-[#285b63]" />
                +91 {contactInfo.mobileNumber || phoneInput}
              </span>
            )}
            {(contactInfo.emailAddress || emailInput) && (
              <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-slate-100 text-slate-800 border border-slate-200">
                <Mail className="w-3 h-3 text-[#285b63]" />
                {contactInfo.emailAddress || emailInput}
              </span>
            )}
            {registrationId && (
              <div className="text-right">
                <span className="text-[10px] text-gray-500 block">Registration ID</span>
                <span className="text-xs font-mono font-bold text-[#285b63]">{registrationId}</span>
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-6 md:p-8">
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

          <div className="pt-6 mt-6 border-t border-gray-200 flex items-center justify-between">
            {currentStep > 1 ? (
              <Button variant="outline" onClick={handlePrevStep} className="text-xs font-bold gap-1.5">
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </Button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-3">
              {currentStep < 4 ? (
                <Button
                  onClick={handleNextStep}
                  disabled={isSaving}
                  className="bg-[#285b63] hover:bg-[#1d464d] text-white text-xs font-bold gap-1.5 px-6"
                >
                  {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" /> : null}
                  Next Step <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              ) : (
                <Button
                  onClick={handleFinalSubmit}
                  disabled={isSubmitting}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold gap-1.5 px-8 h-10 shadow-md"
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-1" /> : <CheckCircle2 className="w-4 h-4 mr-1" />}
                  Submit Sperm Donor Registration
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
