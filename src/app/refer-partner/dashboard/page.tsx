"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Users,
  Copy,
  Check,
  Clock,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  Building2,
  Search,
  RefreshCw,
  LogOut,
  ShieldCheck,
  Share2,
  Save,
  Loader2,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";

interface BankDetails {
  accountHolderName?: string;
  bankName?: string;
  accountNumber?: string;
  ifscCode?: string;
  upiId?: string;
}

interface DashboardAgent {
  fullName: string;
  agentCode: string;
  referName?: string;
  status: string;
  agencyName?: string;
  city?: string;
  state?: string;
  mobileNumber?: string;
  bankDetails?: BankDetails;
}

interface DashboardStats {
  totalEggDonors: number;
  approvedDonors: number;
  eggDonorCommission: number;
  totalEarnings: number;
  paidPayout: number;
  pendingPayout: number;
}

interface ReferredDonor {
  registrationId: string;
  maskedName: string;
  city?: string;
  bloodGroup?: string;
  createdAt?: string;
  registrationStatus: string;
  payoutAmount?: number;
  payoutStatus: string;
  paidAt?: string;
  paymentReference?: string;
  paymentNotes?: string;
}

interface DashboardPayload {
  success: boolean;
  agent: DashboardAgent;
  stats: DashboardStats;
  donors: ReferredDonor[];
}

const INPUT_CLS =
  "w-full min-h-[44px] rounded-xl border border-[#1d3840]/20 bg-[#faf7f0]/45 px-3.5 py-2.5 text-sm text-[#162d34] placeholder:text-[#536c72] transition-colors focus:bg-white focus:border-[#285b63] focus:outline-none focus:ring-2 focus:ring-[#285b63]/20";

const LABEL_CLS = "block text-xs font-semibold text-[#162d34] mb-1.5";

function formatINR(value?: number) {
  return `₹${(value ?? 0).toLocaleString("en-IN")}`;
}

function ReferPartnerDashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [activeCode, setActiveCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<DashboardPayload | null>(null);
  const [error, setError] = useState("");
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"donors" | "payouts" | "bank">("donors");

  const [bankForm, setBankForm] = useState({
    accountHolderName: "",
    bankName: "",
    accountNumber: "",
    ifscCode: "",
    upiId: "",
  });
  const [savingBank, setSavingBank] = useState(false);
  const [bankFeedback, setBankFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const fetchDashboard = useCallback(async (code: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/agents/dashboard?code=${encodeURIComponent(code)}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setDashboardData(data);
        setActiveCode(code);
        try {
          localStorage.setItem("mediyaz_partner_code", code);
          localStorage.setItem("mediyaz_refer_id", code);
        } catch {}

        if (data.agent?.bankDetails) {
          setBankForm({
            accountHolderName: data.agent.bankDetails.accountHolderName || data.agent.fullName || "",
            bankName: data.agent.bankDetails.bankName || "",
            accountNumber: data.agent.bankDetails.accountNumber || "",
            ifscCode: data.agent.bankDetails.ifscCode || "",
            upiId: data.agent.bankDetails.upiId || "",
          });
        }
      } else {
        setError(data.error || "Failed to load Refer Partner profile.");
        setDashboardData(null);
      }
    } catch {
      setError("Network connection error. Please try again.");
      setDashboardData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      const urlCode = searchParams?.get("code")?.trim().toUpperCase();
      let savedCode = "";
      try {
        savedCode =
          localStorage.getItem("mediyaz_partner_code") ||
          localStorage.getItem("mediyaz_refer_id") ||
          localStorage.getItem("mediyaz_agent_code") ||
          "";
      } catch {}

      const targetCode = urlCode || savedCode;
      if (cancelled) return;
      if (targetCode) {
        setActiveCode(targetCode);
        await fetchDashboard(targetCode);
      } else {
        setLoading(false);
      }
    };
    void init();
    return () => {
      cancelled = true;
    };
  }, [searchParams, fetchDashboard]);

  const handleLogout = async () => {
    try {
      await fetch("/api/agents/logout", { method: "POST" });
    } catch {}
    try {
      localStorage.removeItem("mediyaz_partner_code");
      localStorage.removeItem("mediyaz_refer_id");
      localStorage.removeItem("mediyaz_agent_code");
      document.cookie = "mediyaz_partner_code=; Max-Age=0; path=/;";
    } catch {}
    setActiveCode(null);
    setDashboardData(null);
    router.push("/refer-partner");
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(type);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedLink(null), 2500);
  };

  const handleSaveBankDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCode) return;
    setSavingBank(true);
    setBankFeedback(null);
    try {
      const res = await fetch("/api/agents/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentCode: activeCode,
          bankDetails: bankForm,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const msg = "Payout bank & UPI details updated successfully.";
        setBankFeedback({ type: "success", message: msg });
        toast.success(msg);
        fetchDashboard(activeCode);
      } else {
        const msg = data.error || "Failed to update payout details.";
        setBankFeedback({ type: "error", message: msg });
        toast.error(msg);
      }
    } catch {
      const msg = "Network error while updating payout details. Please try again.";
      setBankFeedback({ type: "error", message: msg });
      toast.error(msg);
    } finally {
      setSavingBank(false);
    }
  };

  const baseUrl =
    typeof window !== "undefined" ? window.location.origin : "https://mediyazartbank.com";

  if (!activeCode || (!loading && !dashboardData)) {
    return (
      <div className="min-h-screen bg-[#faf7f0] py-16 px-4 font-body">
        <div className="max-w-md mx-auto space-y-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#edf5f2] border border-[#285b63]/20 text-[#285b63] flex items-center justify-center mx-auto">
            <Users className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162d34]">
              Refer Partner Portal
            </h1>
            <p className="text-sm text-[#41595f] leading-relaxed">
              Sign in to access your Egg Donor referrals, clinical screening milestones, and disbursement records.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#1d3840]/12 p-6 space-y-4">
            {error && (
              <div
                role="alert"
                className="p-3.5 text-xs font-medium text-[#162d34] bg-[#c53b2c]/8 border border-[#c53b2c]/25 rounded-xl flex items-start gap-2 text-left"
              >
                <AlertCircle className="w-4 h-4 text-[#c53b2c] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <Link
              href="/refer-partner"
              className="focus-ring min-h-[46px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              <span>Sign In to Partner Portal</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>

            <div className="pt-3 border-t border-[#1d3840]/10 text-center">
              <p className="text-xs text-[#536c72]">
                Don&apos;t have a Refer ID yet?{" "}
                <Link
                  href="/refer-partner"
                  className="font-semibold text-[#285b63] hover:text-[#c53b2c] underline underline-offset-2"
                >
                  Register as a Partner
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading && !dashboardData) {
    return (
      <div
        role="status"
        className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#faf7f0] font-body"
      >
        <Loader2 className="w-7 h-7 text-[#285b63] animate-spin" aria-hidden="true" />
        <p className="text-sm font-medium text-[#41595f]">Loading your Partner Dashboard…</p>
      </div>
    );
  }

  if (!dashboardData) return null;

  const { agent, stats, donors = [] } = dashboardData;
  const partnerCode = agent.referName || agent.agentCode;
  const eggReferralLink = `${baseUrl}/register/egg?ref=${partnerCode}`;
  const whatsappShareText = encodeURIComponent(
    `Hello! If you are interested in becoming an altruistic Egg Donor with Mediyaz ART Bank, please use our official registration link (Refer Name ${partnerCode} is pre-applied): ${eggReferralLink}`
  );

  const filteredDonors = donors.filter((d) => {
    if (statusFilter !== "all") {
      if (statusFilter === "PAID" && d.payoutStatus !== "PAID") return false;
      if (statusFilter === "PENDING" && d.payoutStatus === "PAID") return false;
      if (statusFilter === "APPROVED" && d.registrationStatus !== "APPROVED") return false;
      if (
        statusFilter === "SUBMITTED" &&
        !["SUBMITTED", "UNDER_REVIEW"].includes(d.registrationStatus)
      ) {
        return false;
      }
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      return (
        d.registrationId?.toLowerCase().includes(q) ||
        d.maskedName?.toLowerCase().includes(q) ||
        d.city?.toLowerCase().includes(q) ||
        d.bloodGroup?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#faf7f0] py-8 sm:py-10 px-4 sm:px-6 lg:px-8 font-body">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Profile Header */}
        <div className="bg-white rounded-2xl border border-[#1d3840]/12 p-5 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 rounded-2xl bg-[#1d3840] text-[#e3c582] flex items-center justify-center font-editorial font-bold text-2xl shrink-0">
              {agent.fullName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34] truncate">
                  {agent.fullName}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#edf5f2] text-[#285b63] border border-[#285b63]/20">
                  {agent.status}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#faf7f0] text-[#1d3840] border border-[#1d3840]/15">
                  Egg Donor Partner
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#41595f] flex flex-wrap items-center gap-x-2 gap-y-1 mt-1">
                <span>{agent.agencyName || "Independent Partner"}</span>
                {agent.city && (
                  <span>
                    &middot; {agent.city}
                    {agent.state ? `, ${agent.state}` : ""}
                  </span>
                )}
                {agent.mobileNumber && (
                  <span className="tabular-nums">&middot; +91 {agent.mobileNumber}</span>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => fetchDashboard(agent.agentCode)}
              className="focus-ring min-h-[44px] px-4 rounded-xl border border-[#1d3840]/20 bg-white hover:bg-[#edf5f2] text-xs sm:text-sm font-semibold text-[#162d34] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="focus-ring min-h-[44px] px-4 rounded-xl border border-[#c53b2c]/30 bg-white hover:bg-[#c53b2c]/8 text-xs sm:text-sm font-semibold text-[#c53b2c] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Referral Link & Refer Name Banner */}
        <div className="bg-[#162d34] rounded-2xl p-6 sm:p-8 text-[#f8f6f1] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/15 text-[#e3c582]">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Official Referral Partner</span>
            </div>
            <h2 className="font-editorial text-2xl font-semibold text-white">Your Refer Name</h2>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-2xl sm:text-3xl font-bold tracking-wider font-mono bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-white tabular-nums">
                {partnerCode}
              </span>
              <button
                type="button"
                onClick={() => copyToClipboard(partnerCode, "code")}
                className="min-h-[44px] px-4 rounded-xl bg-[#e3c582] hover:bg-[#d6b66f] text-[#162d34] transition-colors cursor-pointer font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {copiedLink === "code" ? (
                  <Check className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{copiedLink === "code" ? "Copied" : "Copy Code"}</span>
              </button>
            </div>
            <p className="text-xs text-[#cbe0e3] leading-relaxed">
              Egg donor candidates select <strong className="text-white">&ldquo;Refer&rdquo;</strong> and enter{" "}
              <span className="font-mono font-semibold text-[#e3c582]">{partnerCode}</span> during registration.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white/8 border border-white/15 rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap justify-between items-center gap-2 text-xs">
              <span className="font-semibold text-[#f8f6f1]">
                Direct Egg Donor Referral Link
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={`https://wa.me/?text=${whatsappShareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#285b63] hover:bg-[#326f78] text-white font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyToClipboard(eggReferralLink, "egg")}
                  className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  {copiedLink === "egg" ? (
                    <Check className="w-3.5 h-3.5 text-[#e3c582]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedLink === "egg" ? "Copied" : "Copy Link"}</span>
                </button>
              </div>
            </div>
            <p className="text-xs font-mono text-[#cbe0e3] bg-black/25 px-3 py-2.5 rounded-xl truncate">
              {eggReferralLink}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#cbe0e3] pt-1">
              <span>
                Facilitation Allowance:{" "}
                <strong className="text-[#e3c582] font-semibold tabular-nums">
                  {formatINR(stats?.eggDonorCommission)}
                </strong>{" "}
                / approved egg donor
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#cbe0e3]">
                <HeartHandshake className="w-3.5 h-3.5 text-[#e3c582]" aria-hidden="true" />
                <span>Disbursed directly by Mediyaz ART Bank</span>
              </span>
            </div>
          </div>
        </div>

        {/* 4 Metric KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-[#1d3840]/12 space-y-1">
            <p className="text-xs font-semibold text-[#536c72]">Total Egg Donors Sent</p>
            <p className="font-editorial text-3xl font-semibold text-[#162d34] tabular-nums">
              {stats?.totalEggDonors ?? 0}
            </p>
            <p className="text-xs text-[#536c72] pt-0.5">Candidates referred to registry</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#1d3840]/12 space-y-1">
            <p className="text-xs font-semibold text-[#285b63]">Approved Donors</p>
            <p className="font-editorial text-3xl font-semibold text-[#285b63] tabular-nums">
              {stats?.approvedDonors ?? 0}
            </p>
            <p className="text-xs text-[#536c72] pt-0.5">Cleared clinical &amp; ART screening</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#1d3840]/12 space-y-1">
            <p className="text-xs font-semibold text-[#1d3840]">Disbursements Received</p>
            <p className="font-editorial text-3xl font-semibold text-[#1d3840] tabular-nums">
              {formatINR(stats?.paidPayout)}
            </p>
            <p className="text-xs text-[#536c72] pt-0.5">Transferred to your bank/UPI</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#1d3840]/12 space-y-1">
            <p className="text-xs font-semibold text-[#c53b2c]">Pending Disbursement</p>
            <p className="font-editorial text-3xl font-semibold text-[#c53b2c] tabular-nums">
              {formatINR(stats?.pendingPayout)}
            </p>
            <p className="text-xs text-[#536c72] pt-0.5">Under processing by accounts</p>
          </div>
        </div>

        {/* Navigation Tabs (Horizontally scrollable on small mobile) */}
        <div
          role="group"
          aria-label="Partner dashboard sections"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-[#1d3840]/12 pb-3"
        >
          <button
            type="button"
            aria-pressed={activeTab === "donors"}
            onClick={() => setActiveTab("donors")}
            className={`focus-ring min-h-[44px] shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 ${
              activeTab === "donors"
                ? "bg-[#1d3840] text-white"
                : "bg-white border border-[#1d3840]/12 text-[#41595f] hover:bg-[#edf5f2] hover:text-[#162d34]"
            }`}
          >
            <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Referred Egg Donors ({stats?.totalEggDonors ?? 0})</span>
          </button>

          <button
            type="button"
            aria-pressed={activeTab === "payouts"}
            onClick={() => setActiveTab("payouts")}
            className={`focus-ring min-h-[44px] shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 ${
              activeTab === "payouts"
                ? "bg-[#1d3840] text-white"
                : "bg-white border border-[#1d3840]/12 text-[#41595f] hover:bg-[#edf5f2] hover:text-[#162d34]"
            }`}
          >
            <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Payments &amp; Payouts</span>
          </button>

          <button
            type="button"
            aria-pressed={activeTab === "bank"}
            onClick={() => setActiveTab("bank")}
            className={`focus-ring min-h-[44px] shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 ${
              activeTab === "bank"
                ? "bg-[#1d3840] text-white"
                : "bg-white border border-[#1d3840]/12 text-[#41595f] hover:bg-[#edf5f2] hover:text-[#162d34]"
            }`}
          >
            <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Payout Bank &amp; UPI</span>
          </button>
        </div>

        {/* TAB 1: REFERRED EGG DONORS */}
        {activeTab === "donors" && (
          <div className="bg-white rounded-2xl border border-[#1d3840]/12 overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-[#1d3840]/10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search
                  className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#536c72] pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  aria-label="Search referred donors by ID, name, or city"
                  placeholder="Search by ID, name, or city…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`${INPUT_CLS} pl-10`}
                />
              </div>

              <div className="flex items-center gap-2.5">
                <label htmlFor="partner-donor-filter" className="text-xs font-semibold text-[#536c72]">
                  Filter:
                </label>
                <select
                  id="partner-donor-filter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="min-h-[44px] px-3.5 rounded-xl border border-[#1d3840]/20 bg-white text-xs sm:text-sm font-medium text-[#162d34] focus:outline-none focus:border-[#285b63] focus:ring-2 focus:ring-[#285b63]/20"
                >
                  <option value="all">All Registrations</option>
                  <option value="APPROVED">Approved Profiles</option>
                  <option value="SUBMITTED">Under Screening</option>
                  <option value="PAID">Paid</option>
                  <option value="PENDING">Payment Pending</option>
                </select>
              </div>
            </div>

            {filteredDonors.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <Users className="w-8 h-8 text-[#536c72]/60 mx-auto" aria-hidden="true" />
                <p className="text-sm font-semibold text-[#162d34]">No egg donor referrals found</p>
                <p className="text-xs text-[#536c72] max-w-md mx-auto">
                  Share your Refer Name or direct referral link with prospective donors to track their screening milestones here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <caption className="sr-only">Referred Egg Donor Applications</caption>
                  <thead className="bg-[#edf5f2]/70 text-[#162d34] font-semibold border-b border-[#1d3840]/12 text-xs">
                    <tr>
                      <th scope="col" className="py-3.5 px-4">Registration ID</th>
                      <th scope="col" className="py-3.5 px-4">Candidate</th>
                      <th scope="col" className="py-3.5 px-4">Location &amp; Blood</th>
                      <th scope="col" className="py-3.5 px-4">Date Referred</th>
                      <th scope="col" className="py-3.5 px-4">Clinical Status</th>
                      <th scope="col" className="py-3.5 px-4">Allowance</th>
                      <th scope="col" className="py-3.5 px-4">Payment Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1d3840]/10">
                    {filteredDonors.map((donor) => (
                      <tr key={donor.registrationId} className="hover:bg-[#faf7f0]/60 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-semibold text-[#1d3840] tabular-nums">
                          {donor.registrationId}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#162d34]">
                          {donor.maskedName}
                        </td>
                        <td className="py-3.5 px-4 text-[#41595f]">
                          {donor.city || "—"} &middot;{" "}
                          <span className="font-semibold text-[#162d34]">{donor.bloodGroup || "—"}</span>
                        </td>
                        <td className="py-3.5 px-4 text-[#536c72] tabular-nums">
                          {donor.createdAt ? new Date(donor.createdAt).toLocaleDateString("en-IN") : "—"}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              donor.registrationStatus === "APPROVED"
                                ? "bg-[#edf5f2] text-[#285b63] border border-[#285b63]/20"
                                : donor.registrationStatus === "UNDER_REVIEW"
                                ? "bg-[#faf7f0] text-[#1d3840] border border-[#1d3840]/20"
                                : "bg-[#faf7f0] text-[#536c72] border border-[#1d3840]/12"
                            }`}
                          >
                            {donor.registrationStatus}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#162d34] tabular-nums">
                          {formatINR(donor.payoutAmount)}
                        </td>
                        <td className="py-3.5 px-4">
                          {donor.payoutStatus === "PAID" ? (
                            <div>
                              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#edf5f2] text-[#285b63] inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Paid</span>
                              </span>
                              {donor.paymentReference && (
                                <p className="text-xs text-[#536c72] font-mono mt-1">
                                  Ref: {donor.paymentReference}
                                </p>
                              )}
                            </div>
                          ) : (
                            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#faf7f0] text-[#c53b2c] border border-[#c53b2c]/20 inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Pending</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PAYMENTS & PAYOUTS */}
        {activeTab === "payouts" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#1d3840]/12 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#1d3840]/10 pb-5">
                <div>
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    Disbursement Summary
                  </h2>
                  <p className="text-xs sm:text-sm text-[#41595f] mt-1">
                    All facilitation allowances are verified and disbursed directly by Mediyaz ART Bank.
                  </p>
                </div>
                <div className="px-4 py-2.5 rounded-xl bg-[#edf5f2] border border-[#285b63]/20 text-[#162d34] text-xs sm:text-sm font-semibold tabular-nums">
                  Fixed Allowance: {formatINR(stats?.eggDonorCommission)} / Approved Donor
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl border border-[#1d3840]/12 bg-[#faf7f0]/60 space-y-1">
                  <p className="text-xs font-semibold text-[#536c72]">Total Value Generated</p>
                  <p className="font-editorial text-2xl font-semibold text-[#162d34] tabular-nums">
                    {formatINR(stats?.totalEarnings)}
                  </p>
                  <p className="text-xs text-[#536c72]">
                    Across {stats?.totalEggDonors ?? 0} referred applications
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-[#285b63]/20 bg-[#edf5f2]/70 space-y-1">
                  <p className="text-xs font-semibold text-[#285b63]">Total Received (Paid)</p>
                  <p className="font-editorial text-2xl font-semibold text-[#162d34] tabular-nums">
                    {formatINR(stats?.paidPayout)}
                  </p>
                  <p className="text-xs text-[#41595f]">Transferred directly to bank/UPI</p>
                </div>

                <div className="p-5 rounded-xl border border-[#c53b2c]/20 bg-[#c53b2c]/5 space-y-1">
                  <p className="text-xs font-semibold text-[#c53b2c]">Balance Pending</p>
                  <p className="font-editorial text-2xl font-semibold text-[#162d34] tabular-nums">
                    {formatINR(stats?.pendingPayout)}
                  </p>
                  <p className="text-xs text-[#41595f]">Scheduled upon screening clearance</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#1d3840]/12 overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-[#1d3840]/10">
                <h3 className="font-editorial text-lg font-semibold text-[#162d34]">
                  Payment Breakdown by Referral
                </h3>
              </div>

              {donors.length === 0 ? (
                <div className="p-12 text-center space-y-2">
                  <CreditCard className="w-8 h-8 text-[#536c72]/60 mx-auto" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[#162d34]">No disbursement records yet</p>
                  <p className="text-xs text-[#536c72] max-w-md mx-auto">
                    Disbursement entries will appear here automatically once your referred candidates complete screening.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <caption className="sr-only">Payment Breakdown by Referral</caption>
                    <thead className="bg-[#edf5f2]/70 text-[#162d34] font-semibold border-b border-[#1d3840]/12 text-xs">
                      <tr>
                        <th scope="col" className="py-3.5 px-4">Registration ID</th>
                        <th scope="col" className="py-3.5 px-4">Candidate</th>
                        <th scope="col" className="py-3.5 px-4">Amount</th>
                        <th scope="col" className="py-3.5 px-4">Status</th>
                        <th scope="col" className="py-3.5 px-4">Payment Date / Ref</th>
                        <th scope="col" className="py-3.5 px-4">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1d3840]/10">
                      {donors.map((d) => (
                        <tr key={d.registrationId} className="hover:bg-[#faf7f0]/60">
                          <td className="py-3.5 px-4 font-mono font-semibold text-[#1d3840] tabular-nums">
                            {d.registrationId}
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-[#162d34]">{d.maskedName}</td>
                          <td className="py-3.5 px-4 font-semibold text-[#162d34] tabular-nums">
                            {formatINR(d.payoutAmount)}
                          </td>
                          <td className="py-3.5 px-4">
                            {d.payoutStatus === "PAID" ? (
                              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#edf5f2] text-[#285b63]">
                                Paid
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#faf7f0] text-[#c53b2c] border border-[#c53b2c]/20">
                                Pending
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-[#41595f] tabular-nums">
                            {d.paidAt ? (
                              <div>
                                <span>{new Date(d.paidAt).toLocaleDateString("en-IN")}</span>
                                {d.paymentReference && (
                                  <p className="text-xs text-[#536c72] font-mono">
                                    {d.paymentReference}
                                  </p>
                                )}
                              </div>
                            ) : (
                              <span className="text-[#536c72]">Awaiting clearance</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-[#41595f]">{d.paymentNotes || "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PAYOUT BANK & UPI DETAILS */}
        {activeTab === "bank" && (
          <div className="bg-white rounded-2xl border border-[#1d3840]/12 p-6 sm:p-8 max-w-2xl mx-auto space-y-6">
            <div>
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                Payout Bank &amp; UPI Settings
              </h2>
              <p className="text-xs sm:text-sm text-[#41595f] mt-1">
                Our accounts team disburses verified facilitation allowances directly to this account.
              </p>
            </div>

            {bankFeedback && (
              <div
                role="alert"
                className={`rounded-xl px-4 py-3 text-sm flex items-start gap-2.5 ${
                  bankFeedback.type === "success"
                    ? "bg-[#edf5f2] border border-[#285b63]/25 text-[#162d34]"
                    : "bg-[#c53b2c]/8 border border-[#c53b2c]/25 text-[#162d34]"
                }`}
              >
                {bankFeedback.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-[#c53b2c] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{bankFeedback.message}</span>
              </div>
            )}

            <form onSubmit={handleSaveBankDetails} className="space-y-4">
              <div>
                <label htmlFor="dash-acc-holder" className={LABEL_CLS}>
                  Account Holder Name
                </label>
                <input
                  id="dash-acc-holder"
                  type="text"
                  placeholder="Full name as per bank records"
                  value={bankForm.accountHolderName}
                  onChange={(e) => setBankForm({ ...bankForm, accountHolderName: e.target.value })}
                  className={INPUT_CLS}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="dash-bank-name" className={LABEL_CLS}>
                    Bank Name
                  </label>
                  <input
                    id="dash-bank-name"
                    type="text"
                    placeholder="e.g. HDFC Bank, SBI"
                    value={bankForm.bankName}
                    onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
                    className={INPUT_CLS}
                  />
                </div>

                <div>
                  <label htmlFor="dash-acc-number" className={LABEL_CLS}>
                    Account Number
                  </label>
                  <input
                    id="dash-acc-number"
                    type="text"
                    placeholder="Account number"
                    value={bankForm.accountNumber}
                    onChange={(e) => setBankForm({ ...bankForm, accountNumber: e.target.value })}
                    className={`${INPUT_CLS} font-mono tabular-nums`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="dash-ifsc" className={LABEL_CLS}>
                    IFSC Code
                  </label>
                  <input
                    id="dash-ifsc"
                    type="text"
                    placeholder="e.g. HDFC0001234"
                    value={bankForm.ifscCode}
                    onChange={(e) =>
                      setBankForm({ ...bankForm, ifscCode: e.target.value.toUpperCase() })
                    }
                    className={`${INPUT_CLS} font-mono uppercase`}
                  />
                </div>

                <div>
                  <label htmlFor="dash-upi" className={LABEL_CLS}>
                    UPI ID (Instant Payout)
                  </label>
                  <input
                    id="dash-upi"
                    type="text"
                    placeholder="e.g. yourname@okaxis"
                    value={bankForm.upiId}
                    onChange={(e) => setBankForm({ ...bankForm, upiId: e.target.value })}
                    className={`${INPUT_CLS} font-mono`}
                  />
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={savingBank}
                  className="focus-ring w-full min-h-[46px] rounded-xl bg-[#1d3840] hover:bg-[#162d34] disabled:opacity-60 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {savingBank ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Saving Payout Details…</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" aria-hidden="true" />
                      <span>Update Payout Details</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ReferPartnerDashboardPage() {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="min-h-screen flex items-center justify-center bg-[#faf7f0]"
        >
          <Loader2 className="w-7 h-7 text-[#285b63] animate-spin" aria-hidden="true" />
        </div>
      }
    >
      <ReferPartnerDashboardContent />
    </Suspense>
  );
}
