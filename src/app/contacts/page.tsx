"use client";

import React, { useState } from "react";
import { submitContactAction } from "./actions";
import {
  Loader2,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  EditorialHero,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    userType: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.firstName.trim()) errors.firstName = "First name is required";
    if (!formData.lastName.trim()) errors.lastName = "Last name is required";
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = "Please provide a valid email address";
    }
    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      errors.phone = "Please enter a valid 10-digit Indian mobile number";
    }
    if (!formData.userType) errors.userType = "Please select your category";
    if (!formData.message.trim() || formData.message.length < 10) {
      errors.message = "Message must be at least 10 characters";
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
      const res = await submitContactAction(formData);
      if (res.success) {
        setSubmitted(true);
      } else {
        if (res.fieldErrors) {
          setFormErrors(res.fieldErrors);
        }
        setServerError(
          res.error || "Failed to submit. Please check your information."
        );
      }
    } catch (err: unknown) {
      console.error("Contact submission error:", err);
      setServerError(
        "A network error occurred. Please verify your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "focus-ring min-h-[44px] h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors";

  return (
    <div className="font-body w-full bg-white text-[#162d34]">
      {/* ================= HERO ================= */}
      <EditorialHero
        title="Contact Us"
        subtitle="Speak with our medical coordination desk for donor sample requisitions, voluntary donor eligibility, or registered ART clinic partnerships."
        badgeText="Assisted Reproductive Technology (Regulation) Act, 2021"
        imageSrc="/img/home.webp"
        imageAlt="Contact Mediyaz ART Bank India"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      {/* ================= MAIN CONTENT ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
          {/* LEFT FORM SECTION */}
          <div className="min-w-0">
            <SubtleReveal>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight text-[#162d34]">
                Connect with Mediyaz ART Bank
              </h2>

              <p className="mt-4 max-w-[65ch] text-sm sm:text-base leading-relaxed text-[#41595f]">
                Mediyaz ART Bank operates under the Assisted Reproductive
                Technology (Regulation) Act, 2021. Whether you are an intending
                parent seeking donor sample requisition through your registered
                clinic, a prospective voluntary donor checking eligibility, or an
                ART clinic specialist coordinating clinical delivery, our
                medical coordination team is here to assist you with
                confidentiality and precision.
              </p>
            </SubtleReveal>

            {/* FORM CONTAINER */}
            <SubtleReveal delay={0.05}>
              <div className="mt-10 rounded-2xl border border-[#1d3840]/12 bg-[#faf7f0]/55 p-6 sm:p-10">
                <h3 className="font-editorial text-2xl font-semibold text-[#162d34]">
                  Send Us a Message
                </h3>
                <p className="mt-1.5 text-xs text-[#536c72]">
                  All fields marked with an asterisk (*) are required.
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-xl bg-[#edf5f2] border border-[#285b63]/20 p-8 text-center animate-fade-in">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#1d3840] text-white">
                      <CheckCircle2 className="w-7 h-7 text-[#e3c582]" aria-hidden="true" />
                    </div>
                    <h4 className="font-editorial text-2xl font-semibold text-[#162d34]">
                      Inquiry Sent Successfully
                    </h4>
                    <p className="mt-2.5 text-sm text-[#41595f] max-w-[52ch] mx-auto leading-relaxed">
                      Thank you for reaching out, {formData.firstName}. A
                      clinical coordinator will review your message and contact
                      you within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          firstName: "",
                          lastName: "",
                          email: "",
                          phone: "",
                          userType: "",
                          message: "",
                        });
                      }}
                      className="focus-ring mt-6 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="mt-6 w-full space-y-5"
                    noValidate
                  >
                    {serverError && (
                      <div
                        role="alert"
                        className="rounded-xl bg-[#fdf4f3] border border-[#c53b2c]/30 p-4 text-xs sm:text-sm text-[#9f2619] flex items-start gap-2.5"
                      >
                        <AlertCircle
                          className="w-4 h-4 text-[#c53b2c] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="firstName"
                          className="mb-1.5 block text-xs font-semibold text-[#162d34]"
                        >
                          First Name <span className="text-[#c53b2c]">*</span>
                        </label>
                        <input
                          id="firstName"
                          name="firstName"
                          required
                          aria-required="true"
                          aria-invalid={!!formErrors.firstName}
                          aria-describedby={
                            formErrors.firstName ? "firstName-error" : undefined
                          }
                          type="text"
                          placeholder="Your first name"
                          value={formData.firstName}
                          onChange={(e) => {
                            setFormData({
                              ...formData,
                              firstName: e.target.value,
                            });
                            if (formErrors.firstName)
                              setFormErrors({ ...formErrors, firstName: "" });
                          }}
                          className={`${inputBase} ${
                            formErrors.firstName
                              ? "border-[#c53b2c] bg-[#fdf4f3]"
                              : "border-[#1d3840]/20 focus:border-[#285b63]"
                          }`}
                        />
                        {formErrors.firstName && (
                          <p
                            id="firstName-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                          >
                            {formErrors.firstName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="lastName"
                          className="mb-1.5 block text-xs font-semibold text-[#162d34]"
                        >
                          Last Name <span className="text-[#c53b2c]">*</span>
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          required
                          aria-required="true"
                          aria-invalid={!!formErrors.lastName}
                          aria-describedby={
                            formErrors.lastName ? "lastName-error" : undefined
                          }
                          type="text"
                          placeholder="Your last name"
                          value={formData.lastName}
                          onChange={(e) => {
                            setFormData({
                              ...formData,
                              lastName: e.target.value,
                            });
                            if (formErrors.lastName)
                              setFormErrors({ ...formErrors, lastName: "" });
                          }}
                          className={`${inputBase} ${
                            formErrors.lastName
                              ? "border-[#c53b2c] bg-[#fdf4f3]"
                              : "border-[#1d3840]/20 focus:border-[#285b63]"
                          }`}
                        />
                        {formErrors.lastName && (
                          <p
                            id="lastName-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                          >
                            {formErrors.lastName}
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
                          Email Address <span className="text-[#c53b2c]">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          required
                          aria-required="true"
                          aria-invalid={!!formErrors.email}
                          aria-describedby={
                            formErrors.email ? "email-error" : undefined
                          }
                          type="email"
                          placeholder="name@domain.com"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (formErrors.email)
                              setFormErrors({ ...formErrors, email: "" });
                          }}
                          className={`${inputBase} ${
                            formErrors.email
                              ? "border-[#c53b2c] bg-[#fdf4f3]"
                              : "border-[#1d3840]/20 focus:border-[#285b63]"
                          }`}
                        />
                        {formErrors.email && (
                          <p
                            id="email-error"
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
                          Phone Number (India){" "}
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
                            id="phone"
                            name="phone"
                            required
                            aria-required="true"
                            aria-invalid={!!formErrors.phone}
                            aria-describedby={
                              formErrors.phone ? "phone-error" : undefined
                            }
                            type="tel"
                            placeholder="96677 80807"
                            value={formData.phone}
                            onChange={(e) => {
                              setFormData({
                                ...formData,
                                phone: e.target.value,
                              });
                              if (formErrors.phone)
                                setFormErrors({ ...formErrors, phone: "" });
                            }}
                            className={`focus-ring min-h-[44px] h-11 w-full rounded-xl border bg-white pl-12 pr-4 text-sm text-[#162d34] placeholder:text-[#536c72]/70 transition-colors ${
                              formErrors.phone
                                ? "border-[#c53b2c] bg-[#fdf4f3]"
                                : "border-[#1d3840]/20 focus:border-[#285b63]"
                            }`}
                          />
                        </div>
                        {formErrors.phone && (
                          <p
                            id="phone-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                          >
                            {formErrors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="userType"
                        className="mb-1.5 block text-xs font-semibold text-[#162d34]"
                      >
                        I am an <span className="text-[#c53b2c]">*</span>
                      </label>
                      <select
                        id="userType"
                        name="userType"
                        required
                        aria-required="true"
                        aria-invalid={!!formErrors.userType}
                        aria-describedby={
                          formErrors.userType ? "userType-error" : undefined
                        }
                        value={formData.userType}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            userType: e.target.value,
                          });
                          if (formErrors.userType)
                            setFormErrors({ ...formErrors, userType: "" });
                        }}
                        className={`${inputBase} ${
                          formErrors.userType
                            ? "border-[#c53b2c] bg-[#fdf4f3]"
                            : "border-[#1d3840]/20 focus:border-[#285b63]"
                        }`}
                      >
                        <option value="" disabled>
                          Please select your inquiry category
                        </option>
                        <option value="parent">
                          Intending Parent / Commissioning Couple
                        </option>
                        <option value="egg-donor">
                          Prospective Egg (Oocyte) Donor
                        </option>
                        <option value="sperm-donor">
                          Prospective Sperm Donor
                        </option>
                        <option value="clinic">
                          Registered ART Clinic / Embryologist
                        </option>
                        <option value="other">
                          Regulatory / General ART Inquiry
                        </option>
                      </select>
                      {formErrors.userType && (
                        <p
                          id="userType-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                        >
                          {formErrors.userType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-xs font-semibold text-[#162d34]"
                      >
                        Your Message <span className="text-[#c53b2c]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        aria-required="true"
                        aria-invalid={!!formErrors.message}
                        aria-describedby={
                          formErrors.message ? "message-error" : undefined
                        }
                        rows={4}
                        placeholder="How can our clinical care team assist you today?"
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (formErrors.message)
                            setFormErrors({ ...formErrors, message: "" });
                        }}
                        className={`focus-ring w-full resize-none rounded-xl border bg-white p-3.5 text-sm leading-relaxed text-[#162d34] placeholder:text-[#536c72]/70 transition-colors ${
                          formErrors.message
                            ? "border-[#c53b2c] bg-[#fdf4f3]"
                            : "border-[#1d3840]/20 focus:border-[#285b63]"
                        }`}
                      />
                      {formErrors.message && (
                        <p
                          id="message-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#c53b2c]"
                        >
                          {formErrors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className="focus-ring inline-flex min-w-[180px] min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-8 py-3 text-sm font-semibold text-white transition-colors active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            className="w-4 h-4 animate-spin text-white"
                            aria-hidden="true"
                          />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </SubtleReveal>

            {/* DIRECT PHONE SECTION */}
            <div className="mt-10 border-t border-[#1d3840]/12 pt-8">
              <p className="text-sm text-[#41595f]">
                Prefer to speak with a clinical care coordinator directly?
              </p>
              <a
                href="tel:+919667780807"
                className="focus-ring mt-1.5 inline-flex items-center gap-2.5 min-h-[44px] font-editorial text-2xl sm:text-3xl font-semibold text-[#162d34] hover:text-[#c53b2c] transition-colors rounded-lg tabular-nums"
              >
                <Phone
                  className="w-6 h-6 text-[#285b63] shrink-0"
                  aria-hidden="true"
                />
                <span>Call +91 96677 80807</span>
              </a>
              <p className="text-xs text-[#536c72] mt-1">
                Available Monday – Saturday, 9:00 AM – 7:00 PM IST
              </p>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-6">
            {/* Story Card */}
            <SubtleReveal delay={0.08}>
              <div className="overflow-hidden rounded-2xl border border-[#1d3840]/12 bg-white">
                <div className="bg-[#edf5f2] px-6 py-5 border-b border-[#1d3840]/10">
                  <h3 className="font-editorial text-xl font-semibold text-[#162d34]">
                    Clinical Trust
                  </h3>
                </div>

                <div className="p-6">
                  <blockquote className="text-sm leading-relaxed text-[#41595f] italic">
                    &ldquo;Reaching out to Mediyaz ART Bank gave us absolute
                    clarity on legal parentage under Section 31 of the ART Act
                    and donor genetic screening. Their team coordinated directly
                    with our fertility doctor with utmost
                    professionalism.&rdquo;
                  </blockquote>
                  <p className="mt-4 text-xs font-semibold text-[#162d34]">
                    — Intended Parent Feedback (New Delhi)
                  </p>
                </div>
              </div>
            </SubtleReveal>

            {/* Help Card */}
            <SubtleReveal delay={0.12}>
              <div className="rounded-2xl bg-[#162d34] p-6 sm:p-7 text-white">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-[#e3c582] mb-4">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-editorial text-xl font-semibold text-white">
                  Registered ART Bank
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  Compliant with the Assisted Reproductive Technology
                  (Regulation) Act, 2021. Serving intended parents and
                  registered clinics nationwide.
                </p>
                <a
                  href="tel:+919667780807"
                  className="focus-ring mt-5 min-h-[44px] inline-flex items-center justify-center gap-2 w-full rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] py-3 px-4 text-sm font-semibold text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call +91 96677 80807</span>
                </a>
              </div>
            </SubtleReveal>
          </aside>
        </div>
      </section>
    </div>
  );
}
