import Link from "next/link";
import { ShieldAlert, Home, BookOpen, Building2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-[#faf7f0] px-6 py-20 font-body">
      <div className="max-w-xl w-full text-center bg-white rounded-2xl p-8 sm:p-12 border border-[#1d3840]/12 space-y-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#edf5f2] flex items-center justify-center text-[#285b63]">
          <ShieldAlert className="w-8 h-8" aria-hidden="true" />
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#c53b2c]">
            Error 404 — Page Not Found
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#162d34] font-semibold leading-tight">
            We couldn&apos;t find the page you&apos;re looking for
          </h1>
          <p className="text-sm text-[#41595f] leading-relaxed max-w-md mx-auto">
            The page may have moved, or the link may be outdated. Please use the links below to navigate our registered ART Bank services.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <Link
            href="/"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d3840] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#162d34] focus-ring"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Homepage
          </Link>
          <Link
            href="/for-donors"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#285b63]/30 bg-white px-4 py-3 text-sm font-semibold text-[#1d3840] transition-colors hover:bg-[#edf5f2] focus-ring"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            For Donors
          </Link>
          <Link
            href="/clinics"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#1d3840]/20 bg-white px-4 py-3 text-sm font-semibold text-[#162d34] transition-colors hover:bg-[#faf7f0] focus-ring"
          >
            <Building2 className="w-4 h-4" aria-hidden="true" />
            For Clinics
          </Link>
        </div>

        <div className="pt-4 border-t border-[#1d3840]/10">
          <p className="text-xs text-[#536c72]">
            Need immediate clinical support? Call our helpline at{" "}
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
