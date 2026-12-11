"use client";

import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Phone, Loader2, Copy, CreditCard, LogOut, X } from "lucide-react";
import { toast } from "sonner";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface EggExitModalProps {
  open: boolean;
  isExiting: boolean;
  registrationId: string | null;
  currentStep: number;
  phoneInput: string;
  aadhaarInput: string;
  onClose: () => void;
  onConfirmExit: () => void;
}

export function EggExitModal({
  open,
  isExiting,
  registrationId,
  currentStep,
  phoneInput,
  aadhaarInput,
  onClose,
  onConfirmExit,
}: EggExitModalProps) {
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="egg-exit-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => !isExiting && onClose()}
              className="fixed inset-0 bg-[#162d34]/55 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="font-body relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#1d3840]/12 overflow-hidden z-10 my-auto"
            >
              <button
                type="button"
                onClick={() => !isExiting && onClose()}
                disabled={isExiting}
                className="absolute top-4 right-4 h-9 w-9 rounded-xl inline-flex items-center justify-center text-[#536c72] hover:text-[#162d34] hover:bg-[#edf5f2] transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="p-6 sm:p-7 space-y-5">
                <div className="flex items-start gap-3.5 pr-6">
                  <div className="w-11 h-11 rounded-xl bg-[#edf5f2] text-[#285b63] flex items-center justify-center shrink-0">
                    <LogOut className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2
                      id="egg-exit-modal-title"
                      className="font-editorial text-xl font-semibold text-[#162d34] leading-tight"
                    >
                      Exit Registration Session?
                    </h2>
                    <p className="text-xs text-[#536c72] mt-1">
                      Your entered information is saved safely in your draft.
                    </p>
                  </div>
                </div>

                {registrationId && (
                  <div className="bg-[#faf7f0] border border-[#1d3840]/12 rounded-xl p-4 text-xs text-[#41595f] space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#536c72]">Active Draft</span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#1d3840] text-[#e3c582] tabular-nums">
                        Step {currentStep} of 5
                      </span>
                    </div>

                    <div className="flex items-center justify-between bg-white px-3 py-2 rounded-lg border border-[#1d3840]/12 font-mono text-xs font-bold text-[#162d34]">
                      <span>{registrationId}</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(registrationId);
                          toast.success("Draft ID copied to clipboard!");
                        }}
                        className="p-1 text-[#285b63] hover:text-[#c53b2c] transition-colors cursor-pointer"
                        aria-label="Copy Registration ID"
                        title="Copy Registration ID"
                      >
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    {(phoneInput || aadhaarInput) && (
                      <div className="flex flex-wrap items-center gap-3 pt-0.5 text-[11px] text-[#536c72]">
                        {phoneInput && (
                          <span className="inline-flex items-center gap-1 font-mono">
                            <Phone className="w-3 h-3 text-[#285b63]" aria-hidden="true" />
                            +91 {phoneInput}
                          </span>
                        )}
                        {aadhaarInput && (
                          <span className="inline-flex items-center gap-1 font-mono">
                            <CreditCard className="w-3 h-3 text-[#285b63]" aria-hidden="true" />
                            XXXX-{aadhaarInput.slice(-4)}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div className="rounded-xl bg-[#edf5f2] border border-[#285b63]/18 p-3.5 text-xs text-[#162d34] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-0.5 leading-relaxed">
                    <p className="font-semibold">All progress is preserved.</p>
                    <p className="text-[#41595f]">
                      Resume anytime using your Registration ID, Mobile Number, or Aadhaar.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    disabled={isExiting}
                    className="min-h-[42px] px-4 text-xs sm:text-sm font-semibold rounded-xl border-[#1d3840]/20 text-[#162d34] hover:bg-[#faf7f0] cursor-pointer"
                  >
                    Stay on Form
                  </Button>

                  <Button
                    type="button"
                    onClick={onConfirmExit}
                    disabled={isExiting}
                    className="min-h-[42px] px-5 text-xs sm:text-sm font-semibold rounded-xl bg-[#1d3840] hover:bg-[#162d34] text-white gap-2 cursor-pointer"
                  >
                    {isExiting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Saving &amp; Exiting…</span>
                      </>
                    ) : (
                      <>
                        <LogOut className="w-4 h-4" aria-hidden="true" />
                        <span>Save Draft &amp; Exit</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
