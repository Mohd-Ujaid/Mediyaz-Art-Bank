"use client";

import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#faf7f0] font-sans text-[#162d34] antialiased">
        <main className="min-h-screen flex items-center justify-center px-6 py-20">
          <div className="max-w-md w-full text-center bg-white rounded-2xl p-8 border border-[#1d3840]/12 space-y-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#c53b2c]/10 flex items-center justify-center text-[#c53b2c]">
              <AlertTriangle className="w-8 h-8" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-[#162d34]">
                Service Temporarily Unavailable
              </h1>
              <p className="text-sm text-[#41595f]">
                An unexpected system issue occurred. Please click below to reload the application.
              </p>
            </div>

            <button
              type="button"
              onClick={() => reset()}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d3840] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#162d34] cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              Reload Application
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
