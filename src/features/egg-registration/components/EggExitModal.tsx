"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Phone, Loader2, Copy, CreditCard, LogOut, X } from "lucide-react";
import { toast } from "sonner";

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
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => !isExiting && onClose()}
            className="fixed inset-0 bg-[#1d3840]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#285b63]/15 overflow-hidden z-10 my-auto"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#1d3840] via-[#285b63] to-[#3d7984]" />

            <button
              type="button"
              onClick={() => !isExiting && onClose()}
              disabled={isExiting}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-2xl bg-[#edf3f1] text-[#285b63] border border-[#285b63]/20 shrink-0">
                  <LogOut className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-serif text-slate-900 leading-tight">
                    Exit Registration Session?
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Your entered information is safe with Mediyaz
                  </p>
                </div>
              </div>

              {registrationId && (
                <div className="bg-[#edf3f1]/70 border border-[#285b63]/20 rounded-2xl p-3.5 text-xs text-slate-700 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Active Draft
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#285b63] text-white">
                      Step {currentStep} of 5
                    </span>
                  </div>

                  <div className="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-[#285b63]/15 font-mono text-xs font-semibold text-[#1d3840]">
                    <span>{registrationId}</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(registrationId);
                        toast.success("Draft ID copied to clipboard!");
                      }}
                      className="p-1 hover:text-[#285b63] text-slate-400 transition-colors"
                      title="Copy Registration ID"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {(phoneInput || aadhaarInput) && (
                    <div className="flex items-center gap-3 pt-1 text-[11px] text-slate-600">
                      {phoneInput && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="w-3 h-3 text-[#285b63]" /> +91 {phoneInput}
                        </span>
                      )}
                      {aadhaarInput && (
                        <span className="inline-flex items-center gap-1">
                          <CreditCard className="w-3 h-3 text-[#285b63]" /> XXXX-{aadhaarInput.slice(-4)}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="rounded-2xl bg-emerald-50/90 border border-emerald-200/90 p-3.5 text-xs text-emerald-950 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1 leading-relaxed">
                  <p className="font-semibold text-emerald-900">All your data is preserved in your draft.</p>
                  <p className="text-[11px] text-emerald-800">
                    You can resume anytime from any device using your Registration ID, Mobile Number, or Aadhaar.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  disabled={isExiting}
                  className="h-10 px-4 text-xs font-bold rounded-xl border-slate-200 text-slate-700 hover:bg-slate-100 transition-all"
                >
                  Stay on Form
                </Button>

                <Button
                  type="button"
                  onClick={onConfirmExit}
                  disabled={isExiting}
                  className="h-10 px-5 text-xs font-bold rounded-xl bg-[#285b63] hover:bg-[#1d3840] text-white shadow-md transition-all gap-2"
                >
                  {isExiting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving & Exiting...</span>
                    </>
                  ) : (
                    <>
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Save Draft & Exit</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
