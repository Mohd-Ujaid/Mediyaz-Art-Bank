"use client";

import React, { Suspense } from "react";
import { DonorCatalogView } from "./DonorCatalogView";
import type { GameteFilter } from "../types";

export function DonorCatalogPageShell(props: { initialGameteType?: GameteFilter }) {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="font-body min-h-screen bg-[#faf7f0] flex flex-col items-center justify-center gap-3"
        >
          <div className="w-9 h-9 border-[3px] border-[#1d3840]/12 border-t-[#285b63] rounded-full animate-spin" />
          <span className="text-sm text-[#536c72]">Loading verified donor catalog…</span>
        </div>
      }
    >
      <DonorCatalogView {...props} />
    </Suspense>
  );
}
