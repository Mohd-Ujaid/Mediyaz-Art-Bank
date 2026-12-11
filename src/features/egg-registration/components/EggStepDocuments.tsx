"use client";

import { CheckCircle2, ShieldCheck } from "lucide-react";
import { FileUploadField } from "@/features/file-upload/components/FileUploadField";
import type { FileRef } from "@/features/donor-registration/validations/donor-registration";
import { EGG_DOCUMENTS } from "../constants";
import type { EggDocuments } from "../validations/egg-registration.schema";

interface EggStepDocumentsProps {
  documents: EggDocuments;
  errors: Record<string, string>;
  updateDocuments: (data: Partial<EggDocuments>) => void;
}

export function EggStepDocuments({
  documents,
  errors,
  updateDocuments,
}: EggStepDocumentsProps) {
  const requiredDocs = EGG_DOCUMENTS.filter((doc) => doc.required);
  const optionalDocs = EGG_DOCUMENTS.filter((doc) => !doc.required);
  const uploadedRequiredCount = requiredDocs.filter(
    (doc) => Boolean((documents as Record<string, { url?: string } | null>)[doc.key]?.url)
  ).length;
  const allRequiredUploaded = uploadedRequiredCount === requiredDocs.length;

  return (
    <div className="space-y-7 animate-in fade-in">
      {/* Calm Clinical Upload Status Strip */}
      <div className="px-4 py-3.5 rounded-xl bg-[#edf5f2] border border-[#285b63]/20 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          {allRequiredUploaded ? (
            <CheckCircle2 className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          ) : (
            <ShieldCheck className="w-4 h-4 text-[#285b63] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          )}
          <div className="text-xs leading-relaxed">
            <p className="font-semibold text-[#162d34]">
              Identity &amp; Consent Documentation
            </p>
            <p className="text-[#41595f]">
              Upload clear, well-lit photos of your identity proof and signature. Files are encrypted for ART Act 2021 verification.
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold tabular-nums px-2.5 py-1 rounded-full bg-white text-[#1d3840] border border-[#285b63]/20 shrink-0">
          {uploadedRequiredCount}/{requiredDocs.length} Required
        </span>
      </div>

      {/* Required Documents */}
      <div className="space-y-3.5">
        <div className="border-b border-[#1d3840]/10 pb-2">
          <h3 className="font-editorial text-base sm:text-lg font-semibold text-[#162d34]">
            Required Identity Proofs
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requiredDocs.map((doc) => (
            <FileUploadField
              key={doc.key}
              label={doc.label}
              value={(documents as Record<string, FileRef>)[doc.key]}
              onChange={(file) => updateDocuments({ [doc.key]: file } as Partial<EggDocuments>)}
              required={doc.required}
              accept=".png,.jpg,.jpeg,.webp"
              folder={doc.folder}
              enableCrop={true}
              cropMode={doc.cropMode}
              error={errors[doc.key]}
            />
          ))}
        </div>
      </div>

      {/* Optional Spouse Documents */}
      {optionalDocs.length > 0 && (
        <div className="space-y-3.5">
          <div className="border-b border-[#1d3840]/10 pb-2 flex items-baseline justify-between gap-2">
            <h3 className="font-editorial text-base sm:text-lg font-semibold text-[#162d34]">
              Spouse Verification Documents
            </h3>
            <span className="text-xs text-[#536c72]">Optional at this stage</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {optionalDocs.map((doc) => (
              <FileUploadField
                key={doc.key}
                label={doc.label.replace(/\s*\(Optional\)\s*/i, "")}
                value={(documents as Record<string, FileRef>)[doc.key]}
                onChange={(file) => updateDocuments({ [doc.key]: file } as Partial<EggDocuments>)}
                required={doc.required}
                accept=".png,.jpg,.jpeg,.webp"
                folder={doc.folder}
                enableCrop={true}
                cropMode={doc.cropMode}
                error={errors[doc.key]}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
