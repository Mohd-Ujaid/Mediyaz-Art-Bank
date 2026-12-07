"use client";

import { ShieldCheck } from "lucide-react";
import { FileUploadField } from "@/features/file-upload/components/FileUploadField";
import { SPERM_DOCUMENTS } from "../constants";
import type { SpermDocuments } from "../validations/sperm-registration.schema";

interface SpermStepDocumentsProps {
  documents: SpermDocuments;
  errors: Record<string, string>;
  updateDocuments: (data: Partial<SpermDocuments>) => void;
}

export function SpermStepDocuments({
  documents,
  errors,
  updateDocuments,
}: SpermStepDocumentsProps) {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div className="text-xs text-emerald-900">
          <p className="font-bold">Secure Identity &amp; Consent Verification</p>
          <p className="mt-0.5">
            Please upload clear scanned photos of your identity proofs and donor signature. All files are securely encrypted.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SPERM_DOCUMENTS.map((doc) => (
          <div key={doc.key} className="space-y-1">
            <FileUploadField
              label={doc.label}
              value={(documents as any)[doc.key]}
              onChange={(file) => updateDocuments({ [doc.key]: file })}
              required={doc.required}
              accept=".png,.jpg,.jpeg,.webp"
              folder={doc.folder}
              enableCrop={true}
              cropMode={doc.cropMode}
              error={errors[doc.key]}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
