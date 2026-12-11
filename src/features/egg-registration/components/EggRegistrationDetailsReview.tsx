"use client";

import React, { useState } from "react";
import {
  Edit3,
  UserCheck,
  Phone,
  HeartPulse,
  Eye,
  Users,
  CheckCircle2,
  FileText,
  ExternalLink,
  X,
  AlertCircle,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type {
  EggPersonalInfo,
  EggContactInfo,
  EggDonorInfo,
  EggMedicalInfo,
  EggEmergencyContact,
  EggReferral,
  EggDocuments,
} from "../validations/egg-registration.schema";

interface EggRegistrationDetailsReviewProps {
  registrationId?: string | null;
  personalInfo: EggPersonalInfo;
  contactInfo: EggContactInfo;
  donorInfo: EggDonorInfo;
  medicalInfo: EggMedicalInfo;
  emergencyContact?: EggEmergencyContact;
  referral?: EggReferral;
  documents: EggDocuments;
  onEditStep: (step: number) => void;
}

const formatAddress = (addr = "", city = "", state = "", country = "India", pin = "") => {
  const parts = [addr, city, state, country, pin].filter((p) => Boolean(p?.trim()));
  return parts.length > 0 ? parts.join(", ") : "";
};

function ReviewField({
  label,
  value,
  mono = false,
  accent = false,
  spanClass = "",
}: {
  label: string;
  value?: string | number | null;
  mono?: boolean;
  accent?: boolean;
  spanClass?: string;
}) {
  const displayValue =
    value !== undefined && value !== null && String(value).trim() !== ""
      ? String(value).trim()
      : null;

  return (
    <div className={spanClass}>
      <dt className="text-[11px] font-medium text-[#536c72] leading-tight mb-1">{label}</dt>
      <dd
        className={`text-[13px] leading-snug break-words ${
          !displayValue
            ? "text-[#536c72]/60 font-normal"
            : accent
            ? "text-[#285b63] font-bold"
            : "text-[#162d34] font-semibold"
        } ${mono ? "font-mono tabular-nums" : "tabular-nums"}`}
      >
        {displayValue ?? "Not provided"}
      </dd>
    </div>
  );
}

function ReviewSection({
  icon: Icon,
  title,
  editLabel = "Edit",
  onEdit,
  children,
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  editLabel?: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#1d3840]/12 bg-white overflow-hidden">
      <div className="bg-[#faf7f0]/80 border-b border-[#1d3840]/10 px-4 sm:px-5 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[#edf5f2] text-[#285b63] flex items-center justify-center shrink-0">
            <Icon className="w-3.5 h-3.5" aria-hidden={true} />
          </div>
          <h3 className="font-editorial text-base font-semibold text-[#162d34] truncate">
            {title}
          </h3>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onEdit}
          className="h-8 px-3 rounded-lg text-xs font-semibold text-[#1d3840] border-[#1d3840]/18 bg-white hover:bg-[#edf5f2] hover:border-[#285b63]/40 gap-1.5 shrink-0 cursor-pointer"
        >
          <Edit3 className="w-3 h-3 text-[#285b63]" aria-hidden="true" />
          <span>{editLabel}</span>
        </Button>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

export function EggRegistrationDetailsReview({
  personalInfo,
  contactInfo,
  donorInfo,
  medicalInfo,
  emergencyContact,
  referral,
  documents,
  onEditStep,
}: EggRegistrationDetailsReviewProps) {
  const [previewDoc, setPreviewDoc] = useState<{ url: string; title: string } | null>(null);

  const fullAddress = formatAddress(
    contactInfo.currentAddress,
    contactInfo.city,
    contactInfo.state,
    contactInfo.country,
    contactInfo.pincode
  );

  const permAddress = formatAddress(
    contactInfo.permanentAddress || contactInfo.currentAddress,
    contactInfo.city,
    contactInfo.state,
    contactInfo.country,
    contactInfo.pincode
  );

  const docList = [
    { label: "Donor Photograph", doc: documents.passportPhoto, required: true },
    { label: "Aadhaar Card (Front)", doc: documents.aadhaarFront, required: true },
    { label: "Aadhaar Card (Back)", doc: documents.aadhaarBack, required: true },
    { label: "Digital Signature", doc: documents.signature, required: true },
    { label: "Husband's Aadhaar (Front)", doc: documents.husbandAadhaar, required: false },
    { label: "Husband's Aadhaar (Back)", doc: documents.husbandAadhaarBack, required: false },
    { label: "Husband's PAN Card", doc: documents.husbandPan, required: false },
  ];

  const requiredDocs = docList.filter((d) => d.required);
  const uploadedRequiredCount = requiredDocs.filter((d) => Boolean(d.doc?.url)).length;
  const allRequiredDocsReady = uploadedRequiredCount === requiredDocs.length;

  const referralSummary = referral?.sourceReferralType
    ? [
        referral.sourceReferralType,
        referral.sourceReferralType === "Our Staff" && (referral.referrerName || referral.patientOrDonorId)
          ? `Staff: ${referral.referrerName || referral.patientOrDonorId}`
          : null,
        referral.sourceReferralType === "Refer" && (referral.referrerName || referral.patientOrDonorId)
          ? `Refer: ${referral.referrerName || referral.patientOrDonorId}`
          : null,
        referral.sourceReferralType === "Refer" && referral.mobileNumber
          ? `Phone: ${referral.mobileNumber}`
          : null,
      ]
        .filter(Boolean)
        .join(" · ")
    : null;

  return (
    <div className="space-y-5 animate-in fade-in">
      {/* ──────────────── DOSSIER READINESS SUMMARY STRIP ──────────────── */}
      <div
        className={`rounded-xl border px-4 py-3 flex flex-wrap items-center justify-between gap-3 ${
          allRequiredDocsReady
            ? "border-[#285b63]/20 bg-[#edf5f2] text-[#162d34]"
            : "border-[#c53b2c]/25 bg-[#fdf1ef] text-[#162d34]"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {allRequiredDocsReady ? (
            <CheckCircle2 className="w-4 h-4 text-[#285b63] shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-4 h-4 text-[#c53b2c] shrink-0" aria-hidden="true" />
          )}
          <div className="text-xs leading-snug">
            <span className="font-semibold text-[#162d34]">
              {personalInfo.fullName || "Applicant Dossier"}
            </span>
            <span className="text-[#41595f]">
              {personalInfo.age ? ` · ${personalInfo.age} yrs` : ""}
              {personalInfo.bloodGroup ? ` · Blood Group ${personalInfo.bloodGroup}` : ""}
              {" · "}
              {allRequiredDocsReady
                ? `${uploadedRequiredCount}/${requiredDocs.length} required documents verified`
                : `${requiredDocs.length - uploadedRequiredCount} required document(s) still missing`}
            </span>
          </div>
        </div>

        {!allRequiredDocsReady && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onEditStep(3)}
            className="h-8 px-3 rounded-lg text-xs font-semibold text-[#c53b2c] border-[#c53b2c]/30 bg-white hover:bg-[#fdf1ef] cursor-pointer"
          >
            Upload Missing Docs
          </Button>
        )}
      </div>

      {/* ──────────────── PERSONAL DETAILS & PHYSICAL TRAITS ──────────────── */}
      <ReviewSection
        icon={UserCheck}
        title="Personal Details & Physical Profile"
        onEdit={() => onEditStep(1)}
      >
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
          <ReviewField label="Full Legal Name" value={personalInfo.fullName} />
          <ReviewField
            label="Date of Birth & Age"
            value={
              personalInfo.dateOfBirth
                ? `${personalInfo.dateOfBirth}${personalInfo.age ? ` (${personalInfo.age} yrs)` : ""}`
                : null
            }
          />
          <ReviewField label="Blood Group" value={personalInfo.bloodGroup} accent />
          <ReviewField label="Gender" value="Female" />
          <ReviewField label="Marital Status" value={personalInfo.maritalStatus} />
          <ReviewField label="Religion" value={personalInfo.religion} />
          <ReviewField label="Education" value={personalInfo.education} />
          <ReviewField label="Occupation" value={personalInfo.occupation} />
          <ReviewField label="Monthly Income" value={personalInfo.monthlyIncome} />
          <ReviewField
            label="Aadhaar Number"
            value={
              personalInfo.aadhaarNumber
                ? `XXXX-XXXX-${personalInfo.aadhaarNumber.slice(-4)}`
                : null
            }
            mono
          />
          <ReviewField label="PAN Number" value={personalInfo.panNumber} mono />
          <ReviewField
            label="Height & Weight"
            value={
              personalInfo.height || personalInfo.weight
                ? [personalInfo.height, personalInfo.weight].filter(Boolean).join(" · ")
                : null
            }
          />
          <ReviewField label="Skin Complexion" value={personalInfo.complexion} />
          <ReviewField
            label="Hair & Eye Color"
            value={
              personalInfo.hairColor || personalInfo.eyeColor
                ? [personalInfo.hairColor || "—", personalInfo.eyeColor || "—"].join(" / ")
                : null
            }
          />
          {personalInfo.hobby && (
            <ReviewField label="Hobbies & Interests" value={personalInfo.hobby} />
          )}
        </dl>
      </ReviewSection>

      {/* ──────────────── SPOUSE & FAMILY DETAILS ──────────────── */}
      <ReviewSection
        icon={Users}
        title="Husband & Family Details (ART Act 2021)"
        onEdit={() => onEditStep(1)}
      >
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
          <ReviewField
            label="Husband / Spouse Legal Name"
            value={personalInfo.husbandName || personalInfo.spouseName}
          />
          <ReviewField
            label="Husband Education"
            value={personalInfo.husbandEducation || personalInfo.spouseEducation}
          />
          <ReviewField
            label="Husband Occupation"
            value={personalInfo.husbandOccupation || personalInfo.spouseOccupation}
          />
          {personalInfo.fatherName && (
            <ReviewField label="Father's Name" value={personalInfo.fatherName} />
          )}
          {personalInfo.motherName && (
            <ReviewField label="Mother's Name" value={personalInfo.motherName} />
          )}
        </dl>
      </ReviewSection>

      {/* ──────────────── CONTACT & RESIDENTIAL DETAILS ──────────────── */}
      <ReviewSection
        icon={Phone}
        title="Contact & Residential Address"
        onEdit={() => onEditStep(1)}
      >
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
          <ReviewField
            label="Verified Mobile Number"
            value={contactInfo.mobileNumber ? `+91 ${contactInfo.mobileNumber}` : null}
            mono
          />
          <ReviewField
            label="Alternate Mobile Number"
            value={contactInfo.alternateMobile ? `+91 ${contactInfo.alternateMobile}` : null}
            mono
          />
          <ReviewField label="Email Address" value={contactInfo.emailAddress} />
          <ReviewField
            label="Current Residential Address"
            value={fullAddress}
            spanClass="sm:col-span-2 lg:col-span-2"
          />
          <ReviewField
            label="City, State & Pincode"
            value={[contactInfo.city, contactInfo.state, contactInfo.pincode]
              .filter(Boolean)
              .join(", ")}
          />
          <ReviewField
            label="Permanent Address (as on Aadhaar)"
            value={permAddress}
            spanClass="sm:col-span-2 lg:col-span-3"
          />
          {emergencyContact?.contactPersonName && (
            <ReviewField
              label="Emergency Contact"
              value={`${emergencyContact.contactPersonName} (${
                emergencyContact.relationship || "Contact"
              })${emergencyContact.phoneNumber ? ` · ${emergencyContact.phoneNumber}` : ""}`}
              spanClass="sm:col-span-2"
            />
          )}
          {referralSummary && (
            <ReviewField label="Referral / Source" value={referralSummary} />
          )}
        </dl>
      </ReviewSection>

      {/* ──────────────── OBSTETRIC & CLINICAL PROFILE ──────────────── */}
      <ReviewSection
        icon={HeartPulse}
        title="Obstetric History & Clinical Profile"
        onEdit={() => onEditStep(2)}
      >
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
          <ReviewField
            label="Total Deliveries"
            value={
              donorInfo.numberOfDeliveries
                ? `${donorInfo.numberOfDeliveries} child(ren)`
                : null
            }
          />
          <ReviewField
            label="Age of Youngest Living Child"
            value={
              donorInfo.pregnancyHistory
                ? `${donorInfo.pregnancyHistory} years`
                : null
            }
          />
          <ReviewField
            label="Previous Egg Donation"
            value={
              donorInfo.previousEggDonation === "Yes"
                ? "Yes (Ineligible)"
                : "No (First lifetime donation)"
            }
            accent={donorInfo.previousEggDonation !== "Yes"}
          />
          <ReviewField
            label="Blood Transfusion History"
            value={donorInfo.bloodTransfusionHistory || "No"}
          />
          <ReviewField
            label="Substance Abuse History"
            value={donorInfo.substanceAbuseHistory || "No"}
          />
          <ReviewField label="Diabetes" value={medicalInfo.diabetes || "No"} />
          <ReviewField label="Hypertension" value={medicalInfo.hypertension || "No"} />
        </dl>
      </ReviewSection>

      {/* ──────────────── UPLOADED IDENTITY DOCUMENTS & SIGNATURE ──────────────── */}
      <ReviewSection
        icon={FileText}
        title="Identity Documents & Digital Signature"
        editLabel="Manage Docs"
        onEdit={() => onEditStep(3)}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {docList.map((item) => {
            const isUploaded = Boolean(item.doc?.url);
            return (
              <div
                key={item.label}
                className={`rounded-xl border p-3 flex items-center gap-3 transition-colors ${
                  isUploaded
                    ? "border-[#285b63]/20 bg-[#faf7f0]/50 hover:border-[#285b63]/40"
                    : item.required
                    ? "border-[#c53b2c]/25 bg-[#fdf1ef]/50"
                    : "border-[#1d3840]/12 bg-[#faf7f0]/40"
                }`}
              >
                {isUploaded ? (
                  <button
                    type="button"
                    onClick={() => setPreviewDoc({ url: item.doc!.url, title: item.label })}
                    className="w-16 h-16 rounded-lg border border-[#1d3840]/12 bg-white overflow-hidden flex items-center justify-center p-1 shrink-0 cursor-pointer hover:border-[#285b63] transition-colors"
                    aria-label={`Preview ${item.label}`}
                  >
                    <img
                      src={item.doc!.url}
                      alt={item.label}
                      className="max-h-full max-w-full object-contain"
                    />
                  </button>
                ) : (
                  <div className="w-16 h-16 rounded-lg border border-dashed border-[#1d3840]/20 bg-white flex flex-col items-center justify-center text-[#536c72] shrink-0">
                    <FileText className="w-4 h-4" aria-hidden="true" />
                  </div>
                )}

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold text-[#162d34] leading-snug truncate">
                      {item.label}
                      {item.required && <span className="text-[#c53b2c] ml-0.5">*</span>}
                    </p>
                  </div>

                  <div>
                    {isUploaded ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#285b63] bg-[#edf5f2] px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        Uploaded
                      </span>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full ${
                          item.required
                            ? "text-[#c53b2c] bg-[#fdf1ef]"
                            : "text-[#536c72] bg-white border border-[#1d3840]/12"
                        }`}
                      >
                        {item.required ? "Required" : "Optional"}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 pt-0.5">
                    {isUploaded ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setPreviewDoc({ url: item.doc!.url, title: item.label })}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#285b63] hover:text-[#162d34] hover:underline cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Preview</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditStep(3)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#536c72] hover:text-[#162d34] hover:underline cursor-pointer"
                        >
                          <span>Replace</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onEditStep(3)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#c53b2c] hover:text-[#a82f22] hover:underline cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{item.required ? "Upload Now" : "Add Document"}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ReviewSection>

      {/* ──────────────── IMAGE PREVIEW LIGHTBOX MODAL ──────────────── */}
      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewDoc.title}
          className="fixed inset-0 z-50 bg-[#162d34]/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full p-5 space-y-3 shadow-2xl relative border border-[#1d3840]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#1d3840]/10 pb-2.5">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
                <h3 className="font-editorial font-semibold text-base text-[#162d34]">
                  {previewDoc.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close document preview"
                onClick={() => setPreviewDoc(null)}
                className="w-9 h-9 rounded-xl bg-[#edf5f2] hover:bg-[#dcebe6] flex items-center justify-center text-[#162d34] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-auto flex items-center justify-center bg-[#faf7f0] rounded-xl p-2 border border-[#1d3840]/10">
              <img
                src={previewDoc.url}
                alt={previewDoc.title}
                className="max-h-[65vh] w-auto object-contain rounded"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <a
                href={previewDoc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#285b63] font-semibold hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open in New Tab</span>
              </a>
              <Button
                type="button"
                size="sm"
                onClick={() => setPreviewDoc(null)}
                className="bg-[#1d3840] hover:bg-[#162d34] text-white text-xs px-4 rounded-xl cursor-pointer"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
