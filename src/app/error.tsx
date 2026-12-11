"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log exception safely to client telemetry or console without revealing secrets
    console.error("[Application Boundary Error]:", error?.message || "Unexpected error");
  }, [error]);

  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-[#faf7f0] px-6 py-20 font-body">
      <div className="max-w-xl w-full text-center bg-white rounded-2xl p-8 sm:p-12 border border-[#1d3840]/12 space-y-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#c53b2c]/10 flex items-center justify-center text-[#c53b2c]">
          <AlertTriangle className="w-8 h-8" aria-hidden="true" />
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#c53b2c]">
            Notice — An Error Occurred
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#162d34] font-semibold leading-tight">
            We encountered an unexpected issue
          </h1>
          <p className="text-sm text-[#41595f] leading-relaxed max-w-md mx-auto">
            Our technical team has been notified. You can try refreshing this action or return to the homepage.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d3840] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#162d34] cursor-pointer focus-ring"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Try Again
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#1d3840]/20 bg-white px-6 py-3 text-sm font-semibold text-[#162d34] transition-colors hover:bg-[#edf5f2] focus-ring"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Return to Homepage
          </Link>
        </div>

        <div className="pt-4 border-t border-[#1d3840]/10">
          <p className="text-xs text-[#536c72]">
            For clinical assistance or urgent inquiries, contact Mediyaz Desk at{" "}
            <a
              href="tel:+919667780807"
              className="font-semibold text-[#1d3840] underline underline-offset-2 hover:text-[#c53b2c] tabular-nums"
            >
              +91 96677 80807
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
