"use client";

import React, { Suspense } from "react";
import { DonorCatalogView } from "./DonorCatalogView";
import type { GameteFilter } from "../types";

export function DonorCatalogPageShell(props: { initialGameteType?: GameteFilter }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#edf3f1]/30 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-t-[#285b63] border-slate-200 rounded-full animate-spin" />
        </div>
      }
    >
      <DonorCatalogView {...props} />
    </Suspense>
  );
}
