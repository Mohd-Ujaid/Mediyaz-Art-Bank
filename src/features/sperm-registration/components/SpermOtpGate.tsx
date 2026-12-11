"use client";

import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Lock,
  AlertCircle,
  Users,
  MessageSquare,
  Pencil,
  ArrowRight,
} from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SpermOtpGateProps {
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
  onSendOtp: () => void;
  onVerifyOtp: () => void;
}

export function SpermOtpGate({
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
  onSendOtp,
  onVerifyOtp,
}: SpermOtpGateProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="font-body max-w-lg mx-auto px-4 py-6 sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
          className="rounded-2xl border border-[#1d3840]/12 bg-white overflow-hidden shadow-[0_16px_40px_-16px_rgba(22,45,52,0.14)]"
        >
          <div className="p-5 sm:p-8 space-y-5">
            {/* Aadhaar Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="sperm-aadhaar-input"
                className="text-xs font-semibold text-[#162d34] block"
              >
                Aadhaar Number (12 Digits) <span className="text-[#c53b2c]">*</span>
              </label>
              <Input
                id="sperm-aadhaar-input"
                inputMode="numeric"
                placeholder="12-digit Aadhaar Number"
                maxLength={12}
                value={aadhaarInput}
                disabled={otpSent}
                onChange={(e) => setAadhaarInput(e.target.value.replace(/\D/g, ""))}
                className="font-mono text-sm pl-3.5 min-h-[46px] bg-[#faf7f0]/40 border-[#1d3840]/18 text-[#162d34] focus:bg-white focus:border-[#285b63] focus:ring-2 focus:ring-[#285b63]/20 rounded-xl"
              />
              <p className="text-[11px] text-[#536c72]">
                Enter your 12-digit UIDAI Aadhaar number without spaces.
              </p>
            </div>

            {/* Mobile Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="sperm-phone-input"
                  className="text-xs font-semibold text-[#162d34]"
                >
                  WhatsApp Mobile Number <span className="text-[#c53b2c]">*</span>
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
                      className="text-[11px] font-semibold text-[#c53b2c] hover:underline cursor-pointer inline-flex items-center gap-1"
                    >
                      <Pencil className="w-3 h-3" aria-hidden="true" /> Change
                    </button>
                  )}
                  <span className="text-[11px] text-[#1d3840] bg-[#edf5f2] px-2.5 py-0.5 rounded-full font-medium inline-flex items-center gap-1">
                    <MessageSquare className="w-3 h-3 text-[#285b63]" aria-hidden="true" />
                    OTP via WhatsApp
                  </span>
                </div>
              </div>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-xs font-semibold text-[#41595f] bg-[#edf5f2] px-2 py-1 rounded-lg">
                  +91
                </span>
                <Input
                  id="sperm-phone-input"
                  inputMode="tel"
                  placeholder="10-digit Mobile Number"
                  maxLength={10}
                  value={phoneInput}
                  disabled={otpSent}
                  onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ""))}
                  className="font-mono text-sm pl-14 min-h-[46px] bg-[#faf7f0]/40 border-[#1d3840]/18 text-[#162d34] focus:bg-white focus:border-[#285b63] focus:ring-2 focus:ring-[#285b63]/20 rounded-xl"
                />
              </div>
              <p className="text-[11px] text-[#536c72]">
                A 6-digit verification code will be sent to your WhatsApp number.
              </p>
            </div>

            {agentCode && (
              <div className="p-3 rounded-xl bg-[#edf5f2] border border-[#285b63]/15 text-xs text-[#162d34] flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#1d3840] text-[#e3c582] flex items-center justify-center shrink-0">
                  <Users className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>
                  Referral Partner Applied:{" "}
                  <strong className="font-mono font-bold text-[#162d34]">{agentCode}</strong>
                </span>
              </div>
            )}

            {/* Animated OTP Box */}
            <AnimatePresence>
              {otpSent && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden"
                >
                  <div className="space-y-2.5 p-4 rounded-xl bg-[#faf7f0] border border-[#1d3840]/12">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="sperm-otp-input"
                        className="text-xs font-semibold text-[#162d34] flex items-center gap-1.5"
                      >
                        <Lock className="w-3.5 h-3.5 text-[#285b63]" aria-hidden="true" />
                        <span>
                          Enter 6-Digit WhatsApp OTP <span className="text-[#c53b2c]">*</span>
                        </span>
                      </label>
                      <span
                        className="text-[11px] text-[#285b63] font-medium truncate max-w-[140px]"
                        title={phoneInput}
                      >
                        Sent to +91 {phoneInput}
                      </span>
                    </div>
                    <Input
                      id="sperm-otp-input"
                      inputMode="numeric"
                      placeholder="• • • • • •"
                      maxLength={6}
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ""))}
                      className="font-mono text-center tracking-[0.4em] text-lg font-bold min-h-[48px] bg-white border-[#1d3840]/20 text-[#162d34] focus:border-[#285b63] focus:ring-2 focus:ring-[#285b63]/20 rounded-xl"
                      autoFocus
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {otpError && (
              <div
                role="alert"
                className="text-xs text-rose-900 bg-rose-50 border border-rose-200 p-3.5 rounded-xl flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-700 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">{otpError}</span>
              </div>
            )}

            <div className="pt-1">
              {!otpSent ? (
                <Button
                  type="button"
                  onClick={onSendOtp}
                  disabled={otpLoading || aadhaarInput.length !== 12 || phoneInput.length < 10}
                  className="w-full min-h-[48px] bg-[#c53b2c] hover:bg-[#a82f22] text-white font-semibold rounded-xl transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {otpLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Send Verification OTP via WhatsApp</span>
                </Button>
              ) : (
                <div className="space-y-3">
                  <Button
                    type="button"
                    onClick={onVerifyOtp}
                    disabled={otpLoading || otpInput.length < 4}
                    className="w-full min-h-[48px] bg-[#1d3840] hover:bg-[#162d34] text-white font-semibold rounded-xl transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {otpLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-[#e3c582]" aria-hidden="true" />
                    )}
                    <span>Verify OTP &amp; Proceed</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setOtpSent(false);
                        setOtpInput("");
                        setOtpError("");
                      }}
                      className="text-xs font-semibold text-[#41595f] hover:text-[#162d34] hover:underline inline-flex items-center gap-1 cursor-pointer py-1.5"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Change Phone Number</span>
                    </button>
                    <button
                      type="button"
                      onClick={onSendOtp}
                      disabled={resendCountdown > 0 || otpLoading}
                      className="text-xs font-semibold text-[#c53b2c] hover:underline disabled:text-[#536c72] disabled:no-underline cursor-pointer py-1.5 tabular-nums"
                    >
                      {resendCountdown > 0 ? `Resend in ${resendCountdown}s` : "Resend OTP"}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#1d3840]/10 flex items-center justify-center gap-2 text-xs text-[#536c72]">
              <Lock className="w-3.5 h-3.5 text-[#285b63] shrink-0" aria-hidden="true" />
              <span>Encrypted · Confidential UIDAI &amp; ART Act compliance</span>
            </div>
          </div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
