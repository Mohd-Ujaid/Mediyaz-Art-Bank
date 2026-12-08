import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Media } from "@/models/Media";
import { uploadToImageKit } from "@/features/file-upload/services/imagekit.service";
import { headers } from "next/headers";
import { checkRateLimit, getClientIp } from "@/lib/rate-limiter";
import { getDonorSession } from "@/lib/donor-session";
import { getVerifiedPartner } from "@/lib/partner-auth";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_MIME_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp", "application/pdf"];
const ALLOWED_FOLDERS = new Set([
  "documents",
  "profile-images",
  "signatures",
  "donor-documents",
  "lab-reports",
]);

// POST: Upload file directly to ImageKit Cloud (no local file storage)
export async function POST(req: Request) {
  try {
    // 1. Require a verified donor OTP session or partner session
    const [donorSession, partnerCode] = await Promise.all([
      getDonorSession(req),
      getVerifiedPartner(req),
    ]);
    if (!donorSession && !partnerCode) {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Please complete OTP verification or sign in before uploading files." },
        { status: 401 }
      );
    }

    await connectToDatabase();

    const reqHeaders = await headers();

    // Rate Limit: Max 20 uploads per 10 minutes per IP
    const clientIp = getClientIp(reqHeaders);
    const rateCheck = await checkRateLimit(`upload_${clientIp}`, 20, 10 * 60 * 1000);
    if (!rateCheck.success) {
      return NextResponse.json(
        { success: false, error: "Too many file upload requests. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    const contentType = req.headers.get("content-type") || "";
    let fileMetadata = { name: "", type: "", size: 0, folder: "documents", buffer: Buffer.alloc(0) };

    if (contentType.includes("application/json")) {
      const body = await req.json();
      if (
        !body ||
        typeof body.fileData !== "string" ||
        !body.fileData.trim() ||
        typeof body.fileName !== "string" ||
        !body.fileName.trim() ||
        typeof body.mimeType !== "string"
      ) {
        return NextResponse.json(
          { success: false, error: "Valid fileName, mimeType, and base64 fileData are required." },
          { status: 400 }
        );
      }

      const rawFolder = typeof body.folder === "string" && body.folder.trim() ? body.folder.trim() : "documents";
      if (!ALLOWED_FOLDERS.has(rawFolder)) {
        return NextResponse.json(
          { success: false, error: "Invalid upload folder." },
          { status: 400 }
        );
      }

      fileMetadata.name = body.fileName.trim();
      fileMetadata.type = body.mimeType.trim();
      fileMetadata.folder = rawFolder;
      fileMetadata.buffer = Buffer.from(body.fileData, "base64");
      fileMetadata.size = fileMetadata.buffer.length;
    } else {
      const formData = await req.formData();
      const file = formData.get("file") as File | null;

      if (!file || typeof file.arrayBuffer !== "function") {
        return NextResponse.json({ success: false, error: "No file provided." }, { status: 400 });
      }

      const folderEntry = formData.get("folder");
      const rawFolder =
        typeof folderEntry === "string" && folderEntry.trim() ? folderEntry.trim() : "documents";
      if (!ALLOWED_FOLDERS.has(rawFolder)) {
        return NextResponse.json(
          { success: false, error: "Invalid upload folder." },
          { status: 400 }
        );
      }

      fileMetadata.name = file.name || "upload";
      fileMetadata.type = file.type;
      fileMetadata.size = file.size;
      fileMetadata.folder = rawFolder;
      const bytes = await file.arrayBuffer();
      fileMetadata.buffer = Buffer.from(bytes);
    }

    if (!fileMetadata.buffer.length) {
      return NextResponse.json({ success: false, error: "No file provided." }, { status: 400 });
    }

    // Security: File size check
    if (fileMetadata.size > MAX_FILE_SIZE) {
      return NextResponse.json({ success: false, error: "File size exceeds 10MB limit." }, { status: 400 });
    }

    // Security: MIME type check
    if (!ALLOWED_MIME_TYPES.includes(fileMetadata.type)) {
      return NextResponse.json(
        { success: false, error: "Forbidden file type. Only PDF and JPG/PNG/WEBP images are allowed." },
        { status: 400 }
      );
    }

    // Security: Magic-byte verification to prevent MIME spoofing (e.g. HTML/SVG disguised as PNG/PDF)
    const buf = fileMetadata.buffer;
    const isPdfMagic = buf.length >= 4 && buf.subarray(0, 4).toString("ascii") === "%PDF";
    const isPngMagic =
      buf.length >= 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a;
    const isJpegMagic = buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    const isWebpMagic =
      buf.length >= 12 &&
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP";

    const validMagic =
      (fileMetadata.type === "application/pdf" && isPdfMagic) ||
      (fileMetadata.type === "image/png" && isPngMagic) ||
      ((fileMetadata.type === "image/jpeg" || fileMetadata.type === "image/jpg") && isJpegMagic) ||
      (fileMetadata.type === "image/webp" && isWebpMagic);

    if (!validMagic) {
      return NextResponse.json(
        { success: false, error: "File contents do not match the declared PDF/JPG/PNG/WEBP format." },
        { status: 400 }
      );
    }

    const { randomBytes } = await import("crypto");
    const sanitizedName = fileMetadata.name.replace(/[^a-zA-Z0-9.-]/g, "_").slice(-100);
    const cryptoNonce = randomBytes(8).toString("hex");
    const uniqueFilename = `${Date.now()}-${cryptoNonce}-${sanitizedName}`;

    // Upload directly to ImageKit Cloud
    let uploadResponse;
    try {
      uploadResponse = await uploadToImageKit(fileMetadata.buffer, fileMetadata.folder, uniqueFilename);
    } catch (err: any) {
      console.error("[ImageKit upload error]:", err);
      return NextResponse.json(
        { success: false, error: "Cloud file upload failed. Please try again." },
        { status: 500 }
      );
    }

    const mediaRecord = await Media.create({
      fileId: uploadResponse.fileId,
      url: uploadResponse.url,
      path: uploadResponse.filePath,
      fileName: fileMetadata.name,
      folder: uploadResponse.filePath.substring(0, uploadResponse.filePath.lastIndexOf("/")),
      type: fileMetadata.type,
      size: fileMetadata.size,
    });

    return NextResponse.json({
      success: true,
      message: "File uploaded to ImageKit Cloud!",
      url: uploadResponse.url,
      fileId: uploadResponse.fileId,
      media: mediaRecord,
    });
  } catch (error: any) {
    console.error("File upload error:", error);
    return NextResponse.json({ success: false, error: "File upload failed." }, { status: 500 });
  }
}

// DELETE: Disallowed via public user portal (manage in Admin portal)
export async function DELETE() {
  return NextResponse.json(
    { success: false, error: "Forbidden: Media deletion is not permitted from public portal." },
    { status: 403 }
  );
}
