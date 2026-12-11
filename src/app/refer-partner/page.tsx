"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Users,
  CheckCircle2,
  Copy,
  Check,
  CreditCard,
  User,
  Loader2,
  Lock,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Chandigarh",
];

interface RegisteredPartner {
  fullName: string;
  agentCode: string;
  referName?: string;
}

const INPUT_CLS =
  "w-full min-h-[44px] rounded-xl border border-[#1d3840]/20 bg-[#faf7f0]/45 px-3.5 py-2.5 text-sm text-[#162d34] placeholder:text-[#536c72] transition-colors focus:bg-white focus:border-[#285b63] focus:outline-none focus:ring-2 focus:ring-[#285b63]/20";

const LABEL_CLS = "block text-xs font-semibold text-[#162d34] mb-1.5";

export default function ReferPartnerPage() {
  const router = useRouter();

  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");

  // Sign In state
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Sign Up state
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agencyName, setAgencyName] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const [accountHolderName, setAccountHolderName] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifscCode, setIfscCode] = useState("");
  const [upiId, setUpiId] = useState("");

  const [customReferName, setCustomReferName] = useState("");
  const [signupLoading, setSignupLoading] = useState(false);
  const [signupError, setSignupError] = useState<string | null>(null);
  const [registeredPartner, setRegisteredPartner] = useState<RegisteredPartner | null>(null);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    if (!loginIdentifier.trim()) {
      const msg = "Please enter your Refer Name (e.g. PRIYASHARMA) or 10-digit mobile number.";
      setLoginError(msg);
      toast.error(msg);
      return;
    }

    setLoginLoading(true);
    try {
      const res = await fetch("/api/agents/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: loginIdentifier.trim(),
          password: loginPassword.trim(),
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(data.message || "Sign in successful!");
        try {
          localStorage.setItem("mediyaz_partner_code", data.agent.agentCode);
          localStorage.setItem("mediyaz_refer_id", data.agent.agentCode);
        } catch {}
        router.push(`/refer-partner/dashboard?code=${data.agent.agentCode}`);
      } else {
        const msg = data.error || "Sign in failed. Please verify your Refer Name and password.";
        setLoginError(msg);
        toast.error(msg);
      }
    } catch {
      const msg = "Network connection error. Please check your internet connection and try again.";
      setLoginError(msg);
      toast.error(msg);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError(null);

    if (!fullName.trim()) {
      const msg = "Please enter your full name.";
      setSignupError(msg);
      toast.error(msg);
      return;
    }
    if (!mobileNumber.trim() || mobileNumber.replace(/[^0-9]/g, "").length < 10) {
      const msg = "Please enter a valid 10-digit mobile phone number.";
      setSignupError(msg);
      toast.error(msg);
      return;
    }
    if (!password.trim() || password.trim().length < 8) {
      const msg = "Please set a password of at least 8 characters.";
      setSignupError(msg);
      toast.error(msg);
      return;
    }
    if (!city.trim()) {
      const msg = "Please enter your city.";
      setSignupError(msg);
      toast.error(msg);
      return;
    }
    if (!state.trim()) {
      const msg = "Please select your state.";
      setSignupError(msg);
      toast.error(msg);
      return;
    }

    setSignupLoading(true);
    try {
      const res = await fetch("/api/agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          referName: customReferName.trim(),
          mobileNumber: mobileNumber.trim(),
          email: email.trim(),
          password: password.trim(),
          agencyName: agencyName.trim(),
          city: city.trim(),
          state: state.trim(),
          bankDetails: {
            accountHolderName: accountHolderName.trim() || fullName.trim(),
            bankName: bankName.trim(),
            accountNumber: accountNumber.trim(),
            ifscCode: ifscCode.trim().toUpperCase(),
            upiId: upiId.trim(),
          },
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setRegisteredPartner(data.agent);
        try {
          localStorage.setItem("mediyaz_partner_code", data.agent.agentCode);
          localStorage.setItem("mediyaz_refer_id", data.agent.agentCode);
        } catch {}
        toast.success(data.message || "Referral Partner registration successful!");
      } else {
        const msg = data.error || "Failed to register partner. Please review your details.";
        setSignupError(msg);
        toast.error(msg);
      }
    } catch {
      const msg = "Network connection error. Please check your internet connection and try again.";
      setSignupError(msg);
      toast.error(msg);
    } finally {
      setSignupLoading(false);
    }
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(type);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedLink(null), 2500);
  };

  const baseUrl =
    typeof window !== "undefined" ? window.location.origin : "https://mediyazartbank.com";

  if (registeredPartner) {
    const referId = registeredPartner.referName || registeredPartner.agentCode;
    const eggLink = `${baseUrl}/register/egg?ref=${referId}`;

    return (
      <div className="min-h-screen bg-[#faf7f0] py-12 px-4 sm:px-6 font-body">
        <div className="max-w-xl mx-auto">
          <div className="bg-white rounded-2xl border border-[#1d3840]/12 overflow-hidden">
            <div className="bg-[#edf5f2] border-b border-[#285b63]/15 px-6 sm:px-8 py-8 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#285b63]/20 text-[#285b63] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white text-[#285b63] border border-[#285b63]/20">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Official Mediyaz Refer Partner Program</span>
              </div>
              <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162d34]">
                Partner Registration Successful
              </h1>
              <p className="text-sm text-[#41595f] max-w-md mx-auto">
                Welcome, {registeredPartner.fullName}. Your unique Refer Name has been generated and activated.
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="p-5 sm:p-6 bg-[#faf7f0] border border-[#1d3840]/12 rounded-2xl text-center space-y-2">
                <p className="text-xs font-semibold text-[#536c72]">
                  Your Unique Refer Name
                </p>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl sm:text-3xl font-bold tracking-wider text-[#162d34] font-mono tabular-nums">
                    {referId}
                  </span>
                  <button
                    type="button"
                    aria-label="Copy Refer Name"
                    onClick={() => copyToClipboard(referId, "code")}
                    className="focus-ring min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-white border border-[#1d3840]/20 text-[#1d3840] hover:bg-[#edf5f2] transition-colors cursor-pointer"
                  >
                    {copiedLink === "code" ? (
                      <Check className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-[#41595f] pt-1 leading-relaxed">
                  Prospective egg donor candidates select{" "}
                  <strong className="text-[#162d34]">&ldquo;Refer&rdquo;</strong> and enter{" "}
                  <span className="font-mono font-semibold text-[#285b63]">{referId}</span> during registration.
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#162d34]">
                  1-Click Auto-Fill Egg Donor Referral Link
                </p>
                <div className="p-4 rounded-xl border border-[#1d3840]/12 bg-[#faf7f0]/60 space-y-2">
                  <div className="flex justify-between items-center gap-2 text-xs">
                    <span className="font-semibold text-[#c53b2c] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#c53b2c]" aria-hidden="true" />
                      Egg Donor Link (Auto-fills Refer Name)
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(eggLink, "egg")}
                      className="focus-ring min-h-[36px] px-2.5 rounded-lg text-xs font-semibold text-[#285b63] hover:bg-[#edf5f2] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedLink === "egg" ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" /> Copy Link
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs font-mono text-[#41595f] truncate">{eggLink}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1d3840]/10 flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/refer-partner/dashboard?code=${referId}`}
                  className="focus-ring min-h-[46px] flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d3840] hover:bg-[#162d34] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Open Partner Dashboard</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/"
                  className="focus-ring min-h-[46px] inline-flex items-center justify-center rounded-xl border border-[#1d3840]/20 bg-white hover:bg-[#edf5f2] px-5 py-3 text-sm font-semibold text-[#162d34] transition-colors"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f0] py-10 sm:py-14 px-4 sm:px-6 font-body">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#edf5f2] text-[#285b63] border border-[#285b63]/20">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Clinical Outreach &amp; Facilitation Program</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#162d34] tracking-[-0.02em]">
            Partner with Mediyaz ART Bank
          </h1>
          <p className="text-sm sm:text-base text-[#41595f] max-w-[58ch] mx-auto leading-relaxed">
            Coordinate prospective donors and clinical linkages with Mediyaz ART Bank. Track verification milestones and statutory facilitation allowances in strict compliance with the ART Act 2021.
          </p>
        </div>

        {/* Auth Container */}
        <div className="bg-white rounded-2xl border border-[#1d3840]/12 overflow-hidden">
          <div
            role="group"
            aria-label="Partner portal authentication mode"
            className="grid grid-cols-2 border-b border-[#1d3840]/12 bg-[#edf5f2]/60"
          >
            <button
              type="button"
              aria-pressed={authMode === "signin"}
              onClick={() => {
                setAuthMode("signin");
                setLoginError(null);
              }}
              className={`focus-ring min-h-[52px] px-4 py-3.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                authMode === "signin"
                  ? "bg-white text-[#162d34] border-b-2 border-[#1d3840]"
                  : "text-[#41595f] hover:text-[#162d34]"
              }`}
            >
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Sign In to Portal</span>
            </button>
            <button
              type="button"
              aria-pressed={authMode === "signup"}
              onClick={() => {
                setAuthMode("signup");
                setSignupError(null);
              }}
              className={`focus-ring min-h-[52px] px-4 py-3.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                authMode === "signup"
                  ? "bg-white text-[#162d34] border-b-2 border-[#1d3840]"
                  : "text-[#41595f] hover:text-[#162d34]"
              }`}
            >
              <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Register as Partner</span>
            </button>
          </div>

          {/* SIGN IN FORM */}
          {authMode === "signin" && (
            <div className="p-6 sm:p-10 max-w-md mx-auto space-y-6">
              <div className="text-center space-y-1.5">
                <h2 className="font-editorial text-2xl font-semibold text-[#162d34]">
                  Welcome Back
                </h2>
                <p className="text-sm text-[#41595f] leading-relaxed">
                  Access referred candidate status, clinical screening milestones, and facilitation reimbursement records.
                </p>
              </div>

              {loginError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#c53b2c]/30 bg-[#c53b2c]/8 px-4 py-3 text-sm text-[#162d34] flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-[#c53b2c] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleSignIn} noValidate className="space-y-4">
                <div>
                  <label htmlFor="partner-login-id" className={LABEL_CLS}>
                    Refer Name or Mobile Number <span className="text-[#c53b2c]">*</span>
                  </label>
                  <input
                    id="partner-login-id"
                    type="text"
                    placeholder="Enter Refer Name or 10-digit mobile"
                    value={loginIdentifier}
                    onChange={(e) => {
                      setLoginIdentifier(e.target.value);
                      if (loginError) setLoginError(null);
                    }}
                    className={INPUT_CLS}
                    aria-invalid={Boolean(loginError)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="partner-login-password" className={LABEL_CLS}>
                    Password / PIN <span className="text-[#c53b2c]">*</span>
                  </label>
                  <input
                    id="partner-login-password"
                    type="password"
                    placeholder="Enter your partner password"
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value);
                      if (loginError) setLoginError(null);
                    }}
                    className={INPUT_CLS}
                  />
                  <p className="text-xs text-[#536c72] mt-1.5 leading-relaxed">
                    If your account was created by the Mediyaz clinical desk without a password, enter your desired password to set it.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loginLoading}
                  className="focus-ring w-full min-h-[46px] rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] disabled:opacity-60 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer mt-2"
                >
                  {loginLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Verifying Account…</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In to Dashboard</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>

              <div className="text-center pt-2 border-t border-[#1d3840]/10">
                <p className="text-sm text-[#41595f]">
                  New to the program?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("signup");
                      setSignupError(null);
                    }}
                    className="focus-ring font-semibold text-[#285b63] hover:text-[#c53b2c] underline underline-offset-2 cursor-pointer rounded-sm"
                  >
                    Register as Refer Partner
                  </button>
                </p>
              </div>
            </div>
          )}

          {/* SIGN UP FORM */}
          {authMode === "signup" && (
            <form onSubmit={handleSignUp} noValidate className="p-6 sm:p-10 space-y-7">
              {signupError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#c53b2c]/30 bg-[#c53b2c]/8 px-4 py-3 text-sm text-[#162d34] flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-[#c53b2c] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{signupError}</span>
                </div>
              )}

              {/* Personal & Organization Details */}
              <div className="space-y-4">
                <div className="border-b border-[#1d3840]/12 pb-2.5">
                  <h2 className="font-editorial text-xl font-semibold text-[#162d34] flex items-center gap-2">
                    <User className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
                    <span>Partner Information</span>
                  </h2>
                  <p className="text-xs text-[#536c72] mt-1">
                    Provide your basic contact information to generate your official Refer ID.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="partner-full-name" className={LABEL_CLS}>
                      Full Name <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="partner-full-name"
                      type="text"
                      placeholder="Full legal name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={INPUT_CLS}
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-mobile" className={LABEL_CLS}>
                      Mobile Number (10 Digits) <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="partner-mobile"
                      type="tel"
                      inputMode="tel"
                      placeholder="10-digit mobile number"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className={`${INPUT_CLS} tabular-nums`}
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-email" className={LABEL_CLS}>
                      Email Address (Optional)
                    </label>
                    <input
                      id="partner-email"
                      type="email"
                      placeholder="your.email@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={INPUT_CLS}
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-password" className={LABEL_CLS}>
                      Create Password <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="partner-password"
                      type="password"
                      placeholder="Minimum 8 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={INPUT_CLS}
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-agency" className={LABEL_CLS}>
                      Clinic / Organization Name (Optional)
                    </label>
                    <input
                      id="partner-agency"
                      type="text"
                      placeholder="Clinic or organization name"
                      value={agencyName}
                      onChange={(e) => setAgencyName(e.target.value)}
                      className={INPUT_CLS}
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-refer-name" className={LABEL_CLS}>
                      Choose Unique Refer Name (Optional)
                    </label>
                    <input
                      id="partner-refer-name"
                      type="text"
                      placeholder="Auto-created if left blank"
                      value={customReferName}
                      onChange={(e) =>
                        setCustomReferName(e.target.value.replace(/[^a-zA-Z0-9_-]/g, "").toUpperCase())
                      }
                      className={`${INPUT_CLS} font-mono uppercase`}
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-city" className={LABEL_CLS}>
                      City <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="partner-city"
                      type="text"
                      placeholder="e.g. New Delhi, Mumbai"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={INPUT_CLS}
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-state" className={LABEL_CLS}>
                      State <span className="text-[#c53b2c]">*</span>
                    </label>
                    <select
                      id="partner-state"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className={INPUT_CLS}
                      required
                    >
                      <option value="">Select State</option>
                      {INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Payout Bank & UPI Details */}
              <div className="space-y-4 pt-2">
                <div className="border-b border-[#1d3840]/12 pb-2.5">
                  <h2 className="font-editorial text-xl font-semibold text-[#162d34] flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
                    <span>Facilitation &amp; Reimbursement Bank Details</span>
                  </h2>
                  <p className="text-xs text-[#536c72] mt-1 leading-relaxed">
                    Statutory conveyance, verified logistical expenses, and institutional coordination allowances are disbursed directly to this account by Mediyaz ART Bank.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="partner-acc-holder" className={LABEL_CLS}>
                      Account Holder Name
                    </label>
                    <input
                      id="partner-acc-holder"
                      type="text"
                      placeholder="Name as per bank records"
                      value={accountHolderName}
                      onChange={(e) => setAccountHolderName(e.target.value)}
                      className={INPUT_CLS}
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-bank-name" className={LABEL_CLS}>
                      Bank Name
                    </label>
                    <input
                      id="partner-bank-name"
                      type="text"
                      placeholder="e.g. HDFC Bank, SBI, ICICI"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className={INPUT_CLS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="partner-acc-number" className={LABEL_CLS}>
                      Account Number
                    </label>
                    <input
                      id="partner-acc-number"
                      type="text"
                      placeholder="Account number"
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value)}
                      className={`${INPUT_CLS} font-mono tabular-nums`}
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-ifsc" className={LABEL_CLS}>
                      IFSC Code
                    </label>
                    <input
                      id="partner-ifsc"
                      type="text"
                      placeholder="e.g. HDFC0001234"
                      value={ifscCode}
                      onChange={(e) => setIfscCode(e.target.value.toUpperCase())}
                      className={`${INPUT_CLS} font-mono uppercase`}
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-upi" className={LABEL_CLS}>
                      UPI ID (Optional)
                    </label>
                    <input
                      id="partner-upi"
                      type="text"
                      placeholder="e.g. name@upi"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className={`${INPUT_CLS} font-mono`}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1d3840]/12">
                <button
                  type="submit"
                  disabled={signupLoading}
                  className="focus-ring w-full min-h-[48px] rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] disabled:opacity-60 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {signupLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Registering Partner…</span>
                    </>
                  ) : (
                    <>
                      <span>Complete Registration &amp; Get Refer Name</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer Support Info */}
        <div className="text-center text-xs text-[#536c72] space-y-1">
          <p>Mediyaz ART Bank &middot; Assisted Reproductive Technology (Regulation) Act, 2021</p>
          <p>
            For referral queries or account support, email{" "}
            <a
              href="mailto:info@mediyazartbank.com"
              className="font-semibold text-[#1d3840] hover:text-[#c53b2c] underline underline-offset-2"
            >
              info@mediyazartbank.com
            </a>{" "}
            or call{" "}
            <a
              href="tel:+919667780807"
              className="font-semibold text-[#1d3840] hover:text-[#c53b2c] underline underline-offset-2 tabular-nums"
            >
              +91 96677 80807
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
