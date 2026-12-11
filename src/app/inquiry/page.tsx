"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  inquirySchema,
  type InquiryFormValues,
} from "@/features/inquiry/inquiry.schema";
import { submitInquiryAction } from "./actions";
import {
  Loader2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  User,
  PhoneCall,
  FileCheck2,
  ArrowRight,
  Lock,
} from "lucide-react";
import Link from "next/link";
import {
  EditorialHero,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

export default function InquiryPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      donationInterest: "sperm" as const,
      country: "India",
      consent: false,
    },
  });

  const onSubmit = async (data: InquiryFormValues) => {
    setIsSubmitting(true);
    setServerError(null);

    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value.toString());
      }
    });

    try {
      const result = await submitInquiryAction(formData);

      if (result.success) {
        setSuccess(true);
      } else {
        setServerError(
          result.error ||
            "Failed to submit inquiry. Please check your information and try again."
        );
      }
    } catch {
      setServerError(
        "A network error occurred. Please verify your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "focus-ring min-h-[44px] h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors";

  if (success) {
    return (
      <div className="font-body w-full min-h-[75vh] flex items-center justify-center bg-[#faf7f0] text-[#162d34] py-16 px-5 sm:px-8">
        <div className="max-w-xl w-full bg-white rounded-2xl border border-[#1d3840]/12 overflow-hidden text-center p-8 sm:p-12 space-y-6">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-[#edf5f2] flex items-center justify-center">
            <CheckCircle2
              className="w-9 h-9 text-[#285b63]"
              aria-hidden="true"
            />
          </div>
          <h2 className="font-editorial text-3xl font-semibold text-[#162d34]">
            Pre-Screening Inquiry Received
          </h2>
          <p className="text-sm sm:text-base text-[#41595f] leading-relaxed max-w-[52ch] mx-auto">
            Thank you for taking the first step. Our clinical coordinator will
            review your confidential details in accordance with the Assisted
            Reproductive Technology (Regulation) Act, 2021 and contact you
            within 1–2 business days.
          </p>

          <div className="bg-[#edf5f2] rounded-xl p-5 border border-[#285b63]/20 text-xs sm:text-sm text-[#162d34] text-left space-y-2">
            <p className="font-semibold flex items-center gap-2 text-[#1d3840]">
              <ShieldCheck
                className="w-4 h-4 text-[#285b63] shrink-0"
                aria-hidden="true"
              />
              <span>Next Steps:</span>
            </p>
            <p className="text-[#41595f]">
              • Initial telephone eligibility confirmation
            </p>
            <p className="text-[#41595f]">
              • Complimentary preliminary health evaluation at our partner
              clinic
            </p>
            <p className="text-[#41595f]">
              • Full explanation of statutory anonymity and donor protections
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="focus-ring min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#1d3840] hover:bg-[#162d34] text-white text-sm font-semibold py-3 px-6 transition-colors"
            >
              Return to Homepage
            </Link>
            <Link
              href="/for-donors"
              className="focus-ring min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#285b63] text-[#1d3840] hover:bg-[#edf5f2] text-sm font-semibold py-3 px-6 transition-colors"
            >
              Read Donor Guide
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="font-body w-full bg-white text-[#162d34]">
      <EditorialHero
        title="Donor Pre-Screening Inquiry"
        subtitle="Begin preliminary confidential screening with Mediyaz ART Bank. All inquiries are strictly protected under Indian statutory confidentiality mandates."
        badgeText="ART Act 2021 Compliant"
        imageSrc="/img/aspiring-parent.webp"
        imageAlt="Mediyaz ART Bank Donor Pre-Screening"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Donor Pre-Screening Inquiry" },
        ]}
      />

      <section className="mx-auto w-full max-w-3xl px-5 sm:px-8 py-12 sm:py-16">
        {/* Statutory Criteria Card */}
        <SubtleReveal>
          <div className="mb-8 rounded-2xl bg-[#edf5f2] border border-[#285b63]/20 p-5 sm:p-6 text-sm text-[#162d34]">
            <p className="font-semibold text-[#1d3840] mb-2">
              Statutory Age &amp; Medical Criteria (ART Act 2021):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#41595f]">
              <div>
                • <strong className="text-[#162d34]">Sperm Donors:</strong>{" "}
                Healthy males aged 21–55 years.
              </div>
              <div>
                • <strong className="text-[#162d34]">Egg Donors:</strong>{" "}
                Ever-married females aged 23–35 with a living child (min 3 yrs).
              </div>
            </div>
          </div>
        </SubtleReveal>

        {serverError && (
          <div
            role="alert"
            className="bg-[#fdf4f3] border border-[#c53b2c]/30 p-4 mb-6 rounded-2xl flex items-start gap-3"
          >
            <AlertCircle
              className="h-5 w-5 text-[#c53b2c] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-sm text-[#9f2619] font-medium leading-relaxed">
              {serverError}
            </p>
          </div>
        )}

        {/* Main Form Container */}
        <SubtleReveal delay={0.05}>
          <div className="bg-white rounded-2xl border border-[#1d3840]/12 overflow-hidden">
            <form
              className="p-6 sm:p-10 space-y-8"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              {/* SECTION 1: Personal Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#1d3840]/10">
                  <User
                    className="w-4 h-4 text-[#285b63] shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-editorial text-lg sm:text-xl font-semibold text-[#162d34]">
                    1. Personal Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-[#162d34] mb-1.5"
                    >
                      Full Legal Name <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Enter your full name as per Aadhaar"
                      {...register("fullName")}
                      className={`${inputBase} ${
                        errors.fullName
                          ? "border-[#c53b2c] bg-[#fdf4f3]"
                          : "border-[#1d3840]/20 focus:border-[#285b63]"
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                      >
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="gender"
                      className="block text-xs font-semibold text-[#162d34] mb-1.5"
                    >
                      Gender <span className="text-[#c53b2c]">*</span>
                    </label>
                    <select
                      id="gender"
                      {...register("gender")}
                      className={`${inputBase} ${
                        errors.gender
                          ? "border-[#c53b2c] bg-[#fdf4f3]"
                          : "border-[#1d3840]/20 focus:border-[#285b63]"
                      }`}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                    {errors.gender && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                      >
                        {errors.gender.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="dateOfBirth"
                      className="block text-xs font-semibold text-[#162d34] mb-1.5"
                    >
                      Date of Birth <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="dateOfBirth"
                      type="date"
                      {...register("dateOfBirth")}
                      className={`${inputBase} ${
                        errors.dateOfBirth
                          ? "border-[#c53b2c] bg-[#fdf4f3]"
                          : "border-[#1d3840]/20 focus:border-[#285b63]"
                      }`}
                    />
                    {errors.dateOfBirth && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                      >
                        {errors.dateOfBirth.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* SECTION 2: Donation Program */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#1d3840]/10">
                  <FileCheck2
                    className="w-4 h-4 text-[#285b63] shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-editorial text-lg sm:text-xl font-semibold text-[#162d34]">
                    2. Donation Program
                  </h2>
                </div>

                <div>
                  <label
                    htmlFor="donationInterest"
                    className="block text-xs font-semibold text-[#162d34] mb-1.5"
                  >
                    Program of Interest{" "}
                    <span className="text-[#c53b2c]">*</span>
                  </label>
                  <select
                    id="donationInterest"
                    {...register("donationInterest")}
                    className={`${inputBase} border-[#1d3840]/20 focus:border-[#285b63]`}
                  >
                    <option value="sperm">
                      Sperm Donor Program (Male, Age 21–55)
                    </option>
                    <option value="egg">
                      Egg Donor Program (Ever-Married Female, Age 23–35 with
                      Living Child)
                    </option>
                  </select>
                  {errors.donationInterest && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                    >
                      {errors.donationInterest.message}
                    </p>
                  )}
                  <p className="mt-2 text-xs text-[#536c72] max-w-[65ch]">
                    Under Indian law, donations are voluntary, confidential, and
                    medically supervised.
                  </p>
                </div>
              </div>

              {/* SECTION 3: Contact & Location */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#1d3840]/10">
                  <PhoneCall
                    className="w-4 h-4 text-[#285b63] shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-editorial text-lg sm:text-xl font-semibold text-[#162d34]">
                    3. Contact &amp; Location
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="mobileNumber"
                      className="block text-xs font-semibold text-[#162d34] mb-1.5"
                    >
                      Mobile Number (India){" "}
                      <span className="text-[#c53b2c]">*</span>
                    </label>
                    <div className="relative">
                      <span
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#536c72] tabular-nums"
                        aria-hidden="true"
                      >
                        +91
                      </span>
                      <input
                        id="mobileNumber"
                        type="tel"
                        placeholder="96677 80807"
                        {...register("mobileNumber")}
                        className={`focus-ring min-h-[44px] h-11 w-full rounded-xl border bg-white pl-12 pr-4 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors ${
                          errors.mobileNumber
                            ? "border-[#c53b2c] bg-[#fdf4f3]"
                            : "border-[#1d3840]/20 focus:border-[#285b63]"
                        }`}
                      />
                    </div>
                    {errors.mobileNumber && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                      >
                        {errors.mobileNumber.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="emailAddress"
                      className="block text-xs font-semibold text-[#162d34] mb-1.5"
                    >
                      Email Address <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="emailAddress"
                      type="email"
                      placeholder="name@domain.com"
                      {...register("emailAddress")}
                      className={`${inputBase} ${
                        errors.emailAddress
                          ? "border-[#c53b2c] bg-[#fdf4f3]"
                          : "border-[#1d3840]/20 focus:border-[#285b63]"
                      }`}
                    />
                    {errors.emailAddress && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                      >
                        {errors.emailAddress.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferredContactTime"
                      className="block text-xs font-semibold text-[#162d34] mb-1.5"
                    >
                      Preferred Contact Time{" "}
                      <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="preferredContactTime"
                      type="text"
                      placeholder="e.g. Morning, 10:00 AM – 1:00 PM"
                      {...register("preferredContactTime")}
                      className={`${inputBase} ${
                        errors.preferredContactTime
                          ? "border-[#c53b2c] bg-[#fdf4f3]"
                          : "border-[#1d3840]/20 focus:border-[#285b63]"
                      }`}
                    />
                    {errors.preferredContactTime && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                      >
                        {errors.preferredContactTime.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="city"
                      className="block text-xs font-semibold text-[#162d34] mb-1.5"
                    >
                      City <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="city"
                      type="text"
                      placeholder="e.g. New Delhi"
                      {...register("city")}
                      className={`${inputBase} ${
                        errors.city
                          ? "border-[#c53b2c] bg-[#fdf4f3]"
                          : "border-[#1d3840]/20 focus:border-[#285b63]"
                      }`}
                    />
                    {errors.city && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                      >
                        {errors.city.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="state"
                      className="block text-xs font-semibold text-[#162d34] mb-1.5"
                    >
                      State <span className="text-[#c53b2c]">*</span>
                    </label>
                    <input
                      id="state"
                      type="text"
                      placeholder="e.g. Delhi NCR"
                      {...register("state")}
                      className={`${inputBase} ${
                        errors.state
                          ? "border-[#c53b2c] bg-[#fdf4f3]"
                          : "border-[#1d3840]/20 focus:border-[#285b63]"
                      }`}
                    />
                    {errors.state && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                      >
                        {errors.state.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="country"
                      className="block text-xs font-semibold text-[#162d34] mb-1.5"
                    >
                      Country
                    </label>
                    <input
                      id="country"
                      type="text"
                      readOnly
                      value="India"
                      className="min-h-[44px] h-11 w-full rounded-xl border border-[#1d3840]/12 bg-[#faf7f0] px-4 text-sm text-[#536c72] cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 4: Notes & Statutory Consent */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#1d3840]/10">
                  <ShieldCheck
                    className="w-4 h-4 text-[#285b63] shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="font-editorial text-lg sm:text-xl font-semibold text-[#162d34]">
                    4. Additional Notes &amp; Statutory Declaration
                  </h2>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-[#162d34] mb-1.5"
                  >
                    Questions or Medical Notes{" "}
                    <span className="text-xs text-[#536c72] font-normal">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="message"
                    {...register("message")}
                    rows={3}
                    placeholder="Share any questions regarding eligibility, medical testing, or scheduling..."
                    className="focus-ring w-full rounded-xl border border-[#1d3840]/20 bg-white p-3.5 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors focus:border-[#285b63]"
                  />
                </div>

                {/* Statutory Consent Box */}
                <div className="rounded-xl bg-[#faf7f0] border border-[#1d3840]/15 p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="consent"
                      {...register("consent")}
                      className="focus-ring mt-0.5 h-5 w-5 rounded border-[#1d3840]/30 text-[#285b63] accent-[#285b63] shrink-0 cursor-pointer"
                    />
                    <label
                      htmlFor="consent"
                      className="text-xs sm:text-sm text-[#41595f] leading-relaxed cursor-pointer select-none max-w-[65ch]"
                    >
                      <strong className="text-[#162d34]">
                        Statutory Declaration:
                      </strong>{" "}
                      I confirm that I meet the preliminary eligibility criteria
                      under the Assisted Reproductive Technology (Regulation)
                      Act, 2021. I understand that gamete donation is voluntary,
                      altruistic, and strictly anonymous. I consent to
                      confidential contact by Mediyaz ART Bank clinical
                      coordinators. <span className="text-[#c53b2c]">*</span>
                    </label>
                  </div>
                  {errors.consent && (
                    <p
                      role="alert"
                      className="mt-2 text-xs text-[#c53b2c] pl-8 font-medium"
                    >
                      {errors.consent.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Action */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="focus-ring w-full min-h-[48px] flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] active:scale-[0.99] text-white py-3.5 px-6 text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="animate-spin h-4 w-4"
                        aria-hidden="true"
                      />
                      <span>Submitting Pre-Screening...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Confidential Pre-Screening</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-[#536c72]">
                  <Lock
                    className="w-3.5 h-3.5 text-[#285b63] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Your privacy is protected under Indian statutory
                    confidentiality mandates (Sections 27 &amp; 28, ART Act
                    2021).
                  </span>
                </p>
              </div>
            </form>
          </div>
        </SubtleReveal>
      </section>
    </div>
  );
}
