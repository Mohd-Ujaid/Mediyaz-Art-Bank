"use client";

import { useSearchParams } from "next/navigation";
import { SpermRegistrationForm } from "@/features/sperm-registration/components/SpermRegistrationForm";
import { EggRegistrationForm } from "@/features/egg-registration/components/EggRegistrationForm";
import { Suspense } from "react";
import { CheckCircle2, ArrowRight, Dna, Baby } from "lucide-react";
import Link from "next/link";
import {
  EditorialHero,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

function RegisterContent() {
  const searchParams = useSearchParams();
  const rawType = searchParams.get("type");
  const draftId =
    searchParams.get("draftId") || searchParams.get("id") || undefined;

  if (rawType === "egg") {
    return (
      <div>
        <EditorialHero
          title="Egg Donor Registration"
          subtitle="Official clinical registration form for voluntary female egg donors. Includes mandatory statutory husband consent and obstetric records under Section 27 of ART Act 2021."
          badgeText="ART Act 2021 Compliant Oocyte Bank"
          imageSrc="/img/aspiring-parent.webp"
          imageAlt="Egg Donor Registration at Mediyaz ART Bank"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Donor Registry Portal", href: "/register" },
            { label: "Egg Donor Registration" },
          ]}
        />
        <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
          <EggRegistrationForm draftId={draftId} />
        </div>
      </div>
    );
  }

  if (rawType === "sperm") {
    return (
      <div>
        <EditorialHero
          title="Sperm Donor Registration"
          subtitle="Official clinical registration form for voluntary male semen donors. Certified ART bank semen cryopreservation with statutory 180-day cryogenic quarantine."
          badgeText="ART Act 2021 Compliant Semen Bank"
          imageSrc="/img/aspiring-parent.webp"
          imageAlt="Sperm Donor Registration at Mediyaz ART Bank"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Donor Registry Portal", href: "/register" },
            { label: "Sperm Donor Registration" },
          ]}
        />
        <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
          <SpermRegistrationForm draftId={draftId} />
        </div>
      </div>
    );
  }

  // Selection Landing Screen for /register
  return (
    <div>
      <EditorialHero
        title="Donor Registry Portal"
        subtitle="Please select your intended donor program to access the dedicated statutory registration form."
        badgeText="Ministry of Health & Family Welfare — ART Act 2021"
        imageSrc="/img/aspiring-parent.webp"
        imageAlt="Mediyaz ART Bank Donor Registry Portal"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Donor Registry Portal" },
        ]}
      />

      <section className="mx-auto w-full max-w-5xl px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Egg Donor Option */}
          <SubtleReveal>
            <div className="h-full rounded-2xl border border-[#1d3840]/12 bg-[#faf7f0]/65 p-7 sm:p-8 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#fdf4f3] border border-[#c53b2c]/20 text-[#c53b2c] flex items-center justify-center">
                    <Baby className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[#c53b2c] bg-white border border-[#c53b2c]/20 px-3 py-1 rounded-full">
                    Female Donor
                  </span>
                </div>

                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#162d34]">
                    Egg Donor Registration
                  </h2>
                  <p className="text-sm text-[#41595f] mt-2 leading-relaxed max-w-[65ch]">
                    For voluntary female oocyte donors registering under Section
                    27 of the ART Act 2021 with statutory consent records.
                  </p>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-[#1d3840]/10 text-xs sm:text-sm text-[#41595f]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#c53b2c] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      Age eligibility:{" "}
                      <strong className="text-[#162d34]">23 to 35 years</strong>{" "}
                      (Statutory)
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#c53b2c] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      Ever-married with living child (&ge; 3 years old)
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#c53b2c] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>Mandatory husband / spouse consent declaration</span>
                  </div>
                </div>
              </div>

              <div className="pt-7">
                <Link
                  href="/register/egg"
                  className="focus-ring w-full min-h-[48px] flex items-center justify-center gap-2 bg-[#c53b2c] hover:bg-[#a82f22] text-white font-semibold text-sm py-3 px-6 rounded-xl transition-colors"
                >
                  <span>Start Egg Donor Registration</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </SubtleReveal>

          {/* Sperm Donor Option */}
          <SubtleReveal delay={0.06}>
            <div className="h-full rounded-2xl border border-[#1d3840]/12 bg-[#edf5f2]/65 p-7 sm:p-8 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#285b63]/20 text-[#285b63] flex items-center justify-center">
                    <Dna className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[#1d3840] bg-white border border-[#285b63]/20 px-3 py-1 rounded-full">
                    Male Donor
                  </span>
                </div>

                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#162d34]">
                    Sperm Donor Registration
                  </h2>
                  <p className="text-sm text-[#41595f] mt-2 leading-relaxed max-w-[65ch]">
                    For voluntary male semen donors registering for ART bank
                    cryopreservation and statutory 180-day quarantine.
                  </p>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-[#1d3840]/10 text-xs sm:text-sm text-[#41595f]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      Age eligibility:{" "}
                      <strong className="text-[#162d34]">21 to 55 years</strong>
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      Comprehensive semen analysis &amp; viral screening
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>Statutory cryogenic preservation protocol</span>
                  </div>
                </div>
              </div>

              <div className="pt-7">
                <Link
                  href="/register/sperm"
                  className="focus-ring w-full min-h-[48px] flex items-center justify-center gap-2 bg-[#1d3840] hover:bg-[#162d34] text-white font-semibold text-sm py-3 px-6 rounded-xl transition-colors"
                >
                  <span>Start Sperm Donor Registration</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </SubtleReveal>
        </div>
      </section>
    </div>
  );
}

export default function DonorRegisterPage() {
  return (
    <div className="font-body w-full bg-white text-[#162d34] min-h-screen">
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-[50vh]">
            <div className="w-10 h-10 border-4 border-t-[#285b63] border-[#edf5f2] rounded-full animate-spin" />
          </div>
        }
      >
        <RegisterContent />
      </Suspense>
    </div>
  );
}
