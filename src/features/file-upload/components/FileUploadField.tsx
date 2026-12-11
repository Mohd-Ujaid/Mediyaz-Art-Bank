"use client";

import { useRef, useState } from "react";
import { Upload, X, FileText, Loader2, Eye, CheckCircle2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import type { FileRef } from "@/features/donor-registration/validations/donor-registration";
import { SignatureCropperModal } from "./SignatureCropperModal";

interface FileUploadFieldProps {
  label: string;
  value: FileRef;
  onChange: (file: FileRef) => void;
  accept?: string;
  required?: boolean;
  description?: string;
  folder?: string;
  enableCrop?: boolean;
  cropMode?: "signature" | "document" | "photo";
  error?: string;
}

export function FileUploadField({
  label,
  value,
  onChange,
  accept = ".pdf,.png,.jpg,.jpeg",
  required = false,
  description,
  folder = "documents",
  enableCrop = false,
  cropMode = "signature",
  error,
}: FileUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [cropperOpen, setCropperOpen] = useState(false);

  const uploadFile = async (file: File) => {
    setUploading(true);

    // Delete existing file first to avoid orphaned duplicates
    if (value?.fileId) {
      try {
        await fetch(`/api/upload?fileId=${value.fileId}`, { method: "DELETE" });
      } catch (err) {
        console.warn("Failed to delete old file before upload", err);
      }
    }

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();

      if (data.success) {
        onChange({
          fileId: data.media.fileId,
          url: data.media.url,
          name: data.media.fileName || file.name,
          type: data.media.type || file.type,
          fileName: data.media.fileName || file.name,
          folder: data.media.folder || folder,
          size: data.media.size || file.size,
        });
        toast.success(`${label} uploaded successfully`);
      } else {
        const msg = data.error || "Upload failed";
        toast.error(msg.length > 120 ? msg.slice(0, 117) + "..." : msg);
        console.error("[Upload error]", data.error);
      }
    } catch {
      toast.error("Network error during upload. Please check your connection.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    if (enableCrop && file.type.startsWith("image/")) {
      setOriginalFile(file);
      setCropperOpen(true);
    } else {
      await uploadFile(file);
    }
  };

  const handleCropComplete = async (croppedFile: File) => {
    setCropperOpen(false);
    await uploadFile(croppedFile);
  };

  const handleRemove = async () => {
    if (!value?.fileId) return;
    try {
      await fetch(`/api/upload?fileId=${value.fileId}`, { method: "DELETE" });
      onChange(null);
      toast.success(`${label} removed`);
    } catch {
      toast.error("Failed to remove file");
    }
  };

  const handleOpenPreview = () => {
    if (!value?.url) return;
    const url = value.url.startsWith("http")
      ? value.url
      : `${window.location.origin}${value.url}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const isImage = value?.type?.startsWith("image/");

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#162d34]">
          {label}
          {required && <span className="text-[#c53b2c] ml-0.5">*</span>}
        </span>
        {!required && (
          <span className="text-[11px] font-medium text-[#536c72]">Optional</span>
        )}
      </div>

      {description && (
        <p className="text-[11px] text-[#536c72] leading-snug">{description}</p>
      )}

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleUpload}
        accept={accept}
        className="hidden"
      />

      {value?.url ? (
        <div
          className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
            error
              ? "border-[#c53b2c]/40 bg-[#fdf1ef]/60"
              : "border-[#285b63]/22 bg-[#faf7f0]/60 hover:border-[#285b63]/40"
          }`}
        >
          {isImage ? (
            <button
              type="button"
              onClick={handleOpenPreview}
              aria-label={`Preview ${label}`}
              className="w-14 h-14 rounded-lg bg-white border border-[#1d3840]/12 overflow-hidden flex items-center justify-center p-0.5 shrink-0 cursor-pointer hover:border-[#285b63] transition-colors"
            >
              <img
                src={value.url}
                alt={value.name || label}
                className="max-h-full max-w-full object-contain rounded"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </button>
          ) : (
            <div className="w-14 h-14 rounded-lg bg-[#edf5f2] border border-[#285b63]/15 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-[#285b63]" aria-hidden="true" />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-[#162d34] truncate" title={value.name}>
              {value.name}
            </p>
            <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#285b63] bg-[#edf5f2] px-2 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{uploading ? "Updating…" : "Uploaded"}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleOpenPreview}
              aria-label={`View ${label}`}
              title="Preview document"
              className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-[#41595f] hover:text-[#162d34] hover:bg-white border border-transparent hover:border-[#1d3840]/15 transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => !uploading && fileInputRef.current?.click()}
              disabled={uploading}
              aria-label={`Replace ${label}`}
              title="Replace file"
              className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-[#285b63] hover:text-[#162d34] hover:bg-white border border-transparent hover:border-[#1d3840]/15 transition-colors cursor-pointer disabled:opacity-50"
            >
              {uploading ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handleRemove}
              disabled={uploading}
              aria-label={`Remove ${label}`}
              title="Remove file"
              className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-[#c53b2c] hover:text-[#a82f22] hover:bg-[#fdf1ef] transition-colors cursor-pointer disabled:opacity-50"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => !uploading && fileInputRef.current?.click()}
          disabled={uploading}
          className={`focus-ring w-full px-4 py-5 rounded-xl border border-dashed transition-colors flex flex-col items-center justify-center text-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
            error
              ? "border-[#c53b2c]/50 bg-[#fdf1ef]/50 hover:bg-[#fdf1ef]"
              : "border-[#1d3840]/22 bg-[#faf7f0]/50 hover:border-[#285b63] hover:bg-[#edf5f2]/60"
          }`}
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2.5 ${
              error
                ? "bg-[#fdf1ef] text-[#c53b2c]"
                : "bg-[#edf5f2] text-[#285b63]"
            }`}
          >
            {uploading ? (
              <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
            ) : (
              <Upload className="w-5 h-5" aria-hidden="true" />
            )}
          </div>
          <p className="text-xs font-semibold text-[#162d34]">
            {uploading ? "Uploading document…" : `Click to upload ${label}`}
          </p>
          <p className="text-[11px] text-[#536c72] mt-0.5">
            JPG, PNG or WEBP &middot; Max 10 MB
          </p>
        </button>
      )}

      {error && (
        <p className="text-[11px] font-medium text-[#c53b2c] mt-1">{error}</p>
      )}

      {cropperOpen && originalFile && (
        <SignatureCropperModal
          open={cropperOpen}
          onOpenChange={setCropperOpen}
          file={originalFile}
          onCropComplete={handleCropComplete}
          mode={cropMode}
        />
      )}
    </div>
  );
}
