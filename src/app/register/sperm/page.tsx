"use client";

import { useSearchParams } from "next/navigation";
import { SpermRegistrationForm } from "@/features/sperm-registration/components/SpermRegistrationForm";
import { Suspense, useState } from "react";
import { ShieldCheck } from "lucide-react";

function SpermRegisterContent() {
  const searchParams = useSearchParams();
  const draftId = searchParams.get("draftId") || searchParams.get("id") || undefined;
  const [submitted, setSubmitted] = useState(false);
  const hideIntroBanner = Boolean(draftId || searchParams.get("step") || submitted);

  return (
    <div className={hideIntroBanner ? "pb-14" : "py-10 sm:py-14"}>
      {/* Top Header Banner */}
      {!hideIntroBanner && (
        <div className="text-center mb-8 max-w-3xl mx-auto px-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#1d3840] bg-white border border-[#285b63]/20 rounded-full mb-4">
            <ShieldCheck className="w-4 h-4 text-[#285b63]" aria-hidden="true" /> ART Act 2021 Compliant Semen Bank
          </span>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.1] tracking-[-0.02em] text-[#162d34] text-balance">
            Sperm Donor Registration
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#41595f] max-w-[60ch] mx-auto leading-relaxed">
            Official clinical registration form for voluntary male semen donors. Certified ART bank semen cryopreservation with statutory 180-day cryogenic quarantine.
          </p>
        </div>
      )}

      <SpermRegistrationForm draftId={draftId} onSubmitted={() => setSubmitted(true)} />
    </div>
  );
}

export default function SpermDonorRegisterPage() {
  return (
    <div className="font-body bg-[#faf7f0] min-h-screen">
      <Suspense fallback={
        <div role="status" className="flex flex-col items-center justify-center gap-3 min-h-[50vh]">
          <div className="w-9 h-9 border-[3px] border-[#1d3840]/12 border-t-[#285b63] rounded-full animate-spin" />
          <span className="text-sm text-[#536c72]">Loading registration form…</span>
        </div>
      }>
        <SpermRegisterContent />
      </Suspense>
    </div>
  );
}
