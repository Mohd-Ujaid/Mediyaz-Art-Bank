"use client";

import React, { useState } from "react";
import Link from "next/link";
import { submitClinicPartnershipAction } from "./actions";
import { ArrowRight, CheckCircle2, Loader2, Phone } from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

const benefits = [
  {
    title: "Registered ART Clinic Supply (Section 21)",
    text: "Seamlessly requisition cryopreserved donor sperm and oocytes upon written clinical requisition by a registered medical practitioner, in full compliance with the ART Act 2021.",
  },
  {
    title: "NABL-Accredited Diagnostic Reports",
    text: "Access complete non-identifying donor profiles including Hb HPLC Thalassemia screening, chromosomal karyotypes (46,XX / 46,XY), G6PD assays, and dual serology.",
  },
  {
    title: "Dedicated Embryology & Clinic Liaisons",
    text: "Our clinical coordination team works directly with your IVF lab directors to manage requisition paperwork, National Registry compliance, and scheduled cryo-transit.",
  },
  {
    title: "Cold-Chain Integrity & Quality Protocol",
    text: "Certified liquid nitrogen dry vapor shippers maintaining -150°C to -196°C with continuous temperature logging and dual tamper-evident custody seals.",
  },
];

const sidebarResources = [
  { href: "/clinics", label: "For Clinics Overview" },
  { href: "/aspiring-parents/donors", label: "Donor Screening Standards" },
  {
    href: "/aspiring-parents/genetic-screening",
    label: "Genetic & Diagnostic Panels",
  },
  {
    href: "/aspiring-parents/assurance-programs",
    label: "Cryo-Viability Protocols",
  },
];

export default function BecomePartnersPage() {
  const [formData, setFormData] = useState({
    clinicName: "",
    contactName: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    artRegistrationNumber: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.clinicName.trim()) {
      errors.clinicName = "Clinic or hospital name is required";
    }
    if (!formData.contactName.trim()) {
      errors.contactName = "Contact person / director name is required";
    }
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = "Please provide a valid clinical email address";
    }
    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      errors.phone = "Please enter a valid 10-digit contact number";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setServerError(null);

    try {
      const res = await submitClinicPartnershipAction(formData);
      if (res.success) {
        setSubmitted(true);
      } else {
        setServerError(
          res.error ||
            "Failed to submit partnership request. Please try again."
        );
      }
    } catch (err: unknown) {
      console.error("Clinic partnership submission error:", err);
      setServerError("A network error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      {/* ================= HERO ================= */}
      <EditorialHero
        title="ART Clinic Partnerships"
        subtitle="Establish compliant clinical affiliation agreements for donor gamete requisitioning, NABL diagnostic reports, and temperature-logged cryo-transit."
        badgeText="Assisted Reproductive Technology (Regulation) Act, 2021"
        imageSrc="/img/about_1.png"
        imageAlt="Clinic Partnerships - Mediyaz ART Bank India"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Clinics", href: "/clinics" },
          { label: "Become Partners" },
        ]}
        anchors={[
          { label: "Partnership Benefits", href: "#benefits" },
          { label: "Registration Form", href: "#partnership-form" },
        ]}
      />

      {/* ================= MAIN CONTENT ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          {/* LEFT CONTENT */}
          <div className="min-w-0">
            <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight text-[#162d34]">
              Partnering Under the Assisted Reproductive Technology Act, 2021
            </h2>

            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#41595f]">
              As a registered ART Bank, Mediyaz ART Bank is dedicated to
              supporting registered fertility clinics, Level 1 and Level 2 ART
              centers, and embryology teams across India with compliant donor
              gamete banking, verified genetic screening, and tamper-sealed
              cryogenic logistics.
            </p>

            {/* Partnership Benefits Grid */}
            <div
              id="benefits"
              className="scroll-mt-32 mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {benefits.map((b) => (
                <SubtleReveal key={b.title}>
                  <div className="h-full rounded-2xl border border-[#285b63]/15 bg-[#edf5f2] p-6">
                    <h3 className="font-editorial text-lg font-semibold text-[#162d34] mb-2">
                      {b.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#41595f]">
                      {b.text}
                    </p>
                  </div>
                </SubtleReveal>
              ))}
            </div>

            {/* Partnership Application Form */}
            <div
              id="partnership-form"
              className="scroll-mt-32 mt-12 sm:mt-14 rounded-2xl border border-[#1d3840]/15 bg-[#faf7f0]/60 p-6 sm:p-10"
            >
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162d34] mb-2">
                Register Your ART Clinic Partnership
              </h3>
              <p className="text-sm text-[#41595f] leading-relaxed max-w-[62ch] mb-6">
                Fill out the form below and our clinical relations team will
                connect with your center to verify ART Act registration details
                and provide formal affiliate onboarding documentation.
              </p>

              {submitted ? (
                <div className="rounded-2xl bg-[#edf5f2] border border-[#285b63]/25 p-8 text-center animate-fade-in">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#285b63] text-white">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="font-editorial text-xl sm:text-2xl font-semibold text-[#162d34]">
                    Thank You for Your Partnership Request
                  </h4>
                  <p className="mt-2 text-sm text-[#41595f] max-w-[52ch] mx-auto leading-relaxed">
                    Your clinic inquiry has been received. Our medical
                    directorate will contact your clinic coordinator promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#c53b2c]/10 border border-[#c53b2c]/30 p-4 text-xs sm:text-sm font-medium text-[#a82f22]"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="clinicName"
                        className="mb-1.5 block text-xs font-semibold text-[#162d34]"
                      >
                        Registered Clinic / Hospital Name{" "}
                        <span className="text-[#c53b2c]">*</span>
                      </label>
                      <input
                        id="clinicName"
                        required
                        aria-required="true"
                        aria-invalid={!!formErrors.clinicName}
                        aria-describedby={
                          formErrors.clinicName ? "clinicName-error" : undefined
                        }
                        type="text"
                        placeholder="e.g. Apex Fertility & IVF Centre"
                        value={formData.clinicName}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            clinicName: e.target.value,
                          });
                          if (formErrors.clinicName) {
                            setFormErrors({ ...formErrors, clinicName: "" });
                          }
                        }}
                        className={`focus-ring min-h-[44px] w-full rounded-xl border bg-white px-4 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors ${
                          formErrors.clinicName
                            ? "border-[#c53b2c] bg-[#c53b2c]/5"
                            : "border-[#1d3840]/20 focus:border-[#285b63]"
                        }`}
                      />
                      {formErrors.clinicName && (
                        <p
                          id="clinicName-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                        >
                          {formErrors.clinicName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contactName"
                        className="mb-1.5 block text-xs font-semibold text-[#162d34]"
                      >
                        Medical Director / Senior Embryologist{" "}
                        <span className="text-[#c53b2c]">*</span>
                      </label>
                      <input
                        id="contactName"
                        required
                        aria-required="true"
                        aria-invalid={!!formErrors.contactName}
                        aria-describedby={
                          formErrors.contactName
                            ? "contactName-error"
                            : undefined
                        }
                        type="text"
                        placeholder="e.g. Dr. R. K. Sharma, Medical Director"
                        value={formData.contactName}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            contactName: e.target.value,
                          });
                          if (formErrors.contactName) {
                            setFormErrors({ ...formErrors, contactName: "" });
                          }
                        }}
                        className={`focus-ring min-h-[44px] w-full rounded-xl border bg-white px-4 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors ${
                          formErrors.contactName
                            ? "border-[#c53b2c] bg-[#c53b2c]/5"
                            : "border-[#1d3840]/20 focus:border-[#285b63]"
                        }`}
                      />
                      {formErrors.contactName && (
                        <p
                          id="contactName-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                        >
                          {formErrors.contactName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-xs font-semibold text-[#162d34]"
                      >
                        Clinical Email Address{" "}
                        <span className="text-[#c53b2c]">*</span>
                      </label>
                      <input
                        id="email"
                        required
                        aria-required="true"
                        aria-invalid={!!formErrors.email}
                        aria-describedby={
                          formErrors.email ? "clinicEmail-error" : undefined
                        }
                        type="email"
                        placeholder="doctor@ivfclinic.in"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (formErrors.email) {
                            setFormErrors({ ...formErrors, email: "" });
                          }
                        }}
                        className={`focus-ring min-h-[44px] w-full rounded-xl border bg-white px-4 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors ${
                          formErrors.email
                            ? "border-[#c53b2c] bg-[#c53b2c]/5"
                            : "border-[#1d3840]/20 focus:border-[#285b63]"
                        }`}
                      />
                      {formErrors.email && (
                        <p
                          id="clinicEmail-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                        >
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-xs font-semibold text-[#162d34]"
                      >
                        Contact Number (India){" "}
                        <span className="text-[#c53b2c]">*</span>
                      </label>
                      <div className="relative">
                        <span
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#536c72]"
                          aria-hidden="true"
                        >
                          +91
                        </span>
                        <input
                          id="phone"
                          required
                          aria-required="true"
                          aria-invalid={!!formErrors.phone}
                          aria-describedby={
                            formErrors.phone ? "clinicPhone-error" : undefined
                          }
                          type="tel"
                          placeholder="96677 80807"
                          value={formData.phone}
                          onChange={(e) => {
                            setFormData({ ...formData, phone: e.target.value });
                            if (formErrors.phone) {
                              setFormErrors({ ...formErrors, phone: "" });
                            }
                          }}
                          className={`focus-ring min-h-[44px] w-full rounded-xl border bg-white pl-12 pr-4 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors ${
                            formErrors.phone
                              ? "border-[#c53b2c] bg-[#c53b2c]/5"
                              : "border-[#1d3840]/20 focus:border-[#285b63]"
                          }`}
                        />
                      </div>
                      {formErrors.phone && (
                        <p
                          id="clinicPhone-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                        >
                          {formErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="city"
                        className="mb-1.5 block text-xs font-semibold text-[#162d34]"
                      >
                        City
                      </label>
                      <input
                        id="city"
                        type="text"
                        placeholder="e.g. New Delhi"
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        className="focus-ring min-h-[44px] w-full rounded-xl border border-[#1d3840]/20 bg-white px-4 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors focus:border-[#285b63]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="state"
                        className="mb-1.5 block text-xs font-semibold text-[#162d34]"
                      >
                        State
                      </label>
                      <input
                        id="state"
                        type="text"
                        placeholder="e.g. Delhi NCR"
                        value={formData.state}
                        onChange={(e) =>
                          setFormData({ ...formData, state: e.target.value })
                        }
                        className="focus-ring min-h-[44px] w-full rounded-xl border border-[#1d3840]/20 bg-white px-4 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors focus:border-[#285b63]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="regNum"
                        className="mb-1.5 block text-xs font-semibold text-[#162d34]"
                      >
                        ART Clinic Reg. No.{" "}
                        <span className="text-[#536c72] font-normal">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="regNum"
                        type="text"
                        placeholder="National Registry ID"
                        value={formData.artRegistrationNumber}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            artRegistrationNumber: e.target.value,
                          })
                        }
                        className="focus-ring min-h-[44px] w-full rounded-xl border border-[#1d3840]/20 bg-white px-4 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors focus:border-[#285b63]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-xs font-semibold text-[#162d34]"
                    >
                      Requisition Inquiries / Cryo-Logistics Requirements
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Specify your clinic's donor gamete requirements, dry shipper scheduling, or compliance questions..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="focus-ring w-full rounded-xl border border-[#1d3840]/20 bg-white p-3.5 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors focus:border-[#285b63]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="focus-ring inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-8 text-sm font-semibold text-white transition-colors active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin text-white"
                          aria-hidden="true"
                        />
                        <span>Submitting Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Clinic Partnership Request</span>
                        <ArrowRight
                          className="w-4 h-4 shrink-0"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-6 lg:sticky lg:top-[128px] self-start">
            <div className="rounded-2xl border border-[#1d3840]/12 bg-white p-6">
              <h3 className="font-editorial text-lg font-semibold text-[#162d34] mb-4">
                Clinic Resources
              </h3>
              <ul className="space-y-1 text-sm">
                {sidebarResources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="focus-ring min-h-[44px] flex items-center gap-2.5 py-2 px-2 -mx-2 rounded-lg text-[#285b63] hover:text-[#c53b2c] hover:bg-[#faf7f0] font-medium transition-colors"
                    >
                      <ArrowRight
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#faf7f0] p-6 text-center border border-[#1d3840]/12">
              <h4 className="font-editorial text-lg font-semibold text-[#162d34]">
                Clinical Desk
              </h4>
              <p className="mt-2 text-xs sm:text-sm text-[#41595f] leading-relaxed">
                Connect with our lab operations specialists directly.
              </p>
              <a
                href="tel:+919667780807"
                className="focus-ring mt-4 min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d3840] hover:bg-[#162d34] px-4 py-2.5 font-semibold text-sm text-white tabular-nums transition-colors"
              >
                <Phone
                  className="w-4 h-4 text-[#e3c582] shrink-0"
                  aria-hidden="true"
                />
                <span>+91 96677 80807</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <MobileStickyCta
        primaryLabel="Register Clinic"
        primaryHref="#partnership-form"
      />
    </div>
  );
}
