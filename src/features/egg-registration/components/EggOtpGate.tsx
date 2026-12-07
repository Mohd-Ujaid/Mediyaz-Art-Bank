"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  ShieldCheck,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Lock,
  AlertCircle,
  Users,
  Pencil,
  MessageSquare,
} from "lucide-react";
import type { ActiveEggSession } from "../utils/session";

interface EggOtpGateProps {
  aadhaarInput: string;
  setAadhaarInput: (val: string) => void;
  phoneInput: string;
  setPhoneInput: (val: string) => void;
  otpInput: string;
  setOtpInput: (val: string) => void;
  otpSent: boolean;
  setOtpSent: (val: boolean) => void;
  otpLoading: boolean;
  otpError: string;
  setOtpError: (val: string) => void;
  resendCountdown: number;
  agentCode: string | null;
  detectedDraftSession: ActiveEggSession | null;
  onResumeDraft: (session: ActiveEggSession) => void;
  onDiscardDraft: () => void;
  onSendOtp: () => void;
  onVerifyOtp: () => void;
}

export function EggOtpGate({
  aadhaarInput,
  setAadhaarInput,
  phoneInput,
  setPhoneInput,
  otpInput,
  setOtpInput,
  otpSent,
  setOtpSent,
  otpLoading,
  otpError,
  setOtpError,
  resendCountdown,
  agentCode,
  detectedDraftSession,
  onResumeDraft,
  onDiscardDraft,
  onSendOtp,
  onVerifyOtp,
}: EggOtpGateProps) {
  return (
    <div className="max-w-lg mx-auto px-4 py-8 sm:py-12 animate-in fade-in duration-300">
      <Card className="border-slate-200/80 shadow-xl shadow-slate-200/60 rounded-3xl overflow-hidden bg-white">
        <CardHeader className="text-center pt-8 pb-4 px-6 sm:px-8">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#285b63]/10 to-teal-50 border border-[#285b63]/20 flex items-center justify-center mb-3.5 shadow-xs">
            <ShieldCheck className="w-7 h-7 text-[#285b63]" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-[#285b63] bg-[#285b63]/10 border border-[#285b63]/20 mx-auto mb-2">
            <Lock className="w-3 h-3 text-[#285b63]" />
            ART Act 2021 Verified Portal
          </div>

          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1d3840] tracking-tight">
            Egg Donor Registration
          </h1>
          <CardDescription className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto mt-2 leading-relaxed">
            Under ART Act 2021 regulations, female oocyte donors must verify their identity via Aadhaar, Mobile, and Email OTP before initiating the official registry.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4 px-6 sm:px-8 pb-8 pt-2">
          {detectedDraftSession && (
            <div className="p-3.5 rounded-2xl border border-teal-200 bg-teal-50/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-teal-950 shadow-xs mb-3">
              <div>
                <div className="font-bold text-xs flex items-center gap-1.5 text-teal-900">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" />
                  Unfinished Registration Detected
                </div>
                <p className="text-[11px] text-teal-700 mt-0.5">
                  ID: <span className="font-mono font-bold">{detectedDraftSession.registrationId}</span> (Step{" "}
                  {detectedDraftSession.currentStep || 1})
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => onResumeDraft(detectedDraftSession)}
                  className="bg-[#285b63] hover:bg-[#1d464d] text-white rounded-lg text-xs h-8 px-3"
                >
                  Resume Step {detectedDraftSession.currentStep || 1}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={onDiscardDraft}
                  className="text-xs h-8 px-2.5 rounded-lg border-teal-300 text-teal-800 hover:bg-teal-100"
                >
                  Start Fresh
                </Button>
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">
              Aadhaar Number (12 Digits) <span className="text-rose-500">*</span>
            </label>
            <Input
              placeholder="12-digit Aadhaar Number"
              maxLength={12}
              value={aadhaarInput}
              disabled={otpSent}
              onChange={(e) => setAadhaarInput(e.target.value.replace(/\D/g, ""))}
              className="font-mono text-sm pl-3 h-11 border-slate-300 focus:border-[#285b63] focus:ring-2 focus:ring-[#285b63]/20 rounded-xl"
            />
            <p className="text-[11px] text-slate-400">Enter your 12-digit UIDAI Aadhaar number without spaces.</p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700">
                WhatsApp Mobile Number <span className="text-rose-500">*</span>
              </label>
              <div className="flex items-center gap-2">
                {otpSent && (
                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setOtpInput("");
                      setOtpError("");
                    }}
                    className="text-[11px] font-bold text-[#285b63] hover:underline cursor-pointer flex items-center gap-1 bg-white border border-[#285b63]/30 px-2 py-0.5 rounded-lg shadow-2xs hover:bg-[#edf3f1] transition"
                  >
                    <Pencil className="w-3 h-3" /> Change
                  </button>
                )}
                <span className="text-[10px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200 font-semibold flex items-center gap-1">
                  <MessageSquare className="w-3 h-3 text-[#285b63]" /> OTP via WhatsApp
                </span>
              </div>
            </div>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-xs font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                +91
              </span>
              <Input
                placeholder="10-digit Mobile Number"
                maxLength={10}
                value={phoneInput}
                disabled={otpSent}
                onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ""))}
                className="font-mono text-sm pl-14 h-11 border-slate-300 focus:border-[#285b63] focus:ring-2 focus:ring-[#285b63]/20 rounded-xl"
              />
            </div>
            <p className="text-[11px] text-slate-400">A 6-digit verification code will be sent to your WhatsApp number.</p>
          </div>

          {agentCode && (
            <div className="p-3 rounded-xl bg-teal-50/80 border border-teal-200 text-xs text-teal-800 flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
                <Users className="w-3.5 h-3.5 text-teal-700" />
              </div>
              <span>
                Referral Partner Applied: <strong className="font-mono font-bold text-teal-900">{agentCode}</strong>
              </span>
            </div>
          )}

          {otpSent && (
            <div className="space-y-2 p-4 rounded-2xl bg-slate-50 border border-slate-200 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#285b63]" />
                  Enter 6-Digit WhatsApp OTP <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-teal-700 font-semibold truncate max-w-[140px]" title={phoneInput}>
                    Sent to +91 {phoneInput}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setOtpInput("");
                      setOtpError("");
                    }}
                    className="text-[10px] font-bold text-[#285b63] underline cursor-pointer hover:text-[#1d464d]"
                  >
                    Edit
                  </button>
                </div>
              </div>
              <Input
                placeholder="• • • • • •"
                maxLength={6}
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ""))}
                className="font-mono text-center tracking-[0.4em] text-lg font-bold h-12 bg-white border-slate-300 focus:border-[#285b63] focus:ring-2 focus:ring-[#285b63]/20 rounded-xl"
                autoFocus
              />
            </div>
          )}

          {otpError && (
            <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 p-3.5 rounded-xl flex items-start gap-2.5 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
              <span className="leading-relaxed">{otpError}</span>
            </div>
          )}

          <div className="pt-2">
            {!otpSent ? (
              <Button
                onClick={onSendOtp}
                disabled={otpLoading || aadhaarInput.length !== 12 || phoneInput.length < 10}
                className="w-full bg-[#285b63] hover:bg-[#1d464d] text-white font-bold h-12 rounded-xl shadow-md shadow-[#285b63]/20 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {otpLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <MessageSquare className="w-4 h-4 mr-1" />}
                Send Verification OTP via WhatsApp
              </Button>
            ) : (
              <div className="space-y-2.5">
                <Button
                  onClick={onVerifyOtp}
                  disabled={otpLoading || otpInput.length < 4}
                  className="w-full bg-[#285b63] hover:bg-[#1d464d] text-white font-bold h-12 rounded-xl shadow-md shadow-[#285b63]/20 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {otpLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <CheckCircle2 className="w-4 h-4 mr-1" />}
                  Verify OTP & Proceed
                </Button>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setOtpInput("");
                      setOtpError("");
                    }}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 hover:underline flex items-center gap-1 cursor-pointer py-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Change Phone Number
                  </button>
                  <button
                    type="button"
                    onClick={onSendOtp}
                    disabled={resendCountdown > 0 || otpLoading}
                    className="text-xs font-semibold text-[#285b63] hover:underline disabled:text-slate-400 disabled:no-underline cursor-pointer py-1.5"
                  >
                    {resendCountdown > 0 ? `Resend in ${resendCountdown}s` : "Resend OTP"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
