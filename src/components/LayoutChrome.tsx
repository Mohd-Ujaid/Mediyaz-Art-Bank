"use client";

import { Suspense, type ReactNode } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const REGISTRATION_FORM_ROUTES = new Set(["/register/egg", "/register/sperm"]);

function RegistrationChromeGuard({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams();
  const isFillingForm = Boolean(
    searchParams.get("draftId") ||
      searchParams.get("id") ||
      searchParams.get("step")
  );

  if (isFillingForm) {
    return null;
  }

  return <>{children}</>;
}

export function LayoutChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (pathname && REGISTRATION_FORM_ROUTES.has(pathname)) {
    return (
      <Suspense fallback={null}>
        <RegistrationChromeGuard>{children}</RegistrationChromeGuard>
      </Suspense>
    );
  }

  return <>{children}</>;
}
