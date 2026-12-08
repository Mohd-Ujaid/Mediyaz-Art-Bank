import crypto from "crypto";
import { cookies } from "next/headers";

export const DONOR_SESSION_COOKIE = "mediyaz_donor_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 4; // 4 hours

export interface DonorSessionPayload {
  phone: string;
  aadhaar: string;
  registrationId?: string;
  exp: number;
}

function getDonorSessionSecret(): string {
  const envSecret =
    process.env.DONOR_SESSION_SECRET ||
    process.env.PARTNER_AUTH_SECRET ||
    process.env.NEXTAUTH_SECRET;
  if (envSecret) return envSecret;
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SECURITY ERROR: DONOR_SESSION_SECRET (or PARTNER_AUTH_SECRET / NEXTAUTH_SECRET) must be configured in production."
    );
  }
  return "dev_only_donor_session_secret_do_not_use_in_prod";
}

export function normalizeDigits(value: string | undefined | null): string {
  if (!value || typeof value !== "string") return "";
  return value.replace(/\D/g, "");
}

export function normalizePhone10(value: string | undefined | null): string {
  const digits = normalizeDigits(value);
  return digits.length > 10 ? digits.slice(-10) : digits;
}

export function signDonorSession(input: {
  phone: string;
  aadhaar?: string;
  registrationId?: string;
}): string {
  const secret = getDonorSessionSecret();
  const payload: DonorSessionPayload = {
    phone: normalizePhone10(input.phone),
    aadhaar: normalizeDigits(input.aadhaar),
    ...(input.registrationId ? { registrationId: input.registrationId.trim() } : {}),
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf-8").toString("base64url");
  const signature = crypto.createHmac("sha256", secret).update(encoded).digest("hex");
  return `${encoded}.${signature}`;
}

export function verifyDonorSession(token: string): DonorSessionPayload | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, signature] = parts;
  try {
    const secret = getDonorSessionSecret();
    const expectedSignature = crypto.createHmac("sha256", secret).update(encoded).digest("hex");

    if (
      signature.length !== expectedSignature.length ||
      !/^[0-9a-f]+$/i.test(signature) ||
      !crypto.timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(expectedSignature, "hex"))
    ) {
      return null;
    }

    const decoded = JSON.parse(Buffer.from(encoded, "base64url").toString("utf-8")) as Partial<DonorSessionPayload>;
    if (
      typeof decoded !== "object" ||
      decoded === null ||
      typeof decoded.phone !== "string" ||
      typeof decoded.exp !== "number" ||
      Number.isNaN(decoded.exp)
    ) {
      return null;
    }

    if (Date.now() > decoded.exp) {
      return null;
    }

    return {
      phone: normalizePhone10(decoded.phone),
      aadhaar: typeof decoded.aadhaar === "string" ? normalizeDigits(decoded.aadhaar) : "",
      ...(typeof decoded.registrationId === "string" && decoded.registrationId
        ? { registrationId: decoded.registrationId }
        : {}),
      exp: decoded.exp,
    };
  } catch {
    return null;
  }
}

export function getDonorSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export async function setDonorSessionCookie(input: {
  phone: string;
  aadhaar?: string;
  registrationId?: string;
}): Promise<string> {
  const token = signDonorSession(input);
  try {
    const cookieStore = await cookies();
    cookieStore.set(DONOR_SESSION_COOKIE, token, getDonorSessionCookieOptions());
  } catch {
    // Ignored if called outside a mutable cookie context
  }
  return token;
}

export async function getDonorSession(req?: Request): Promise<DonorSessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(DONOR_SESSION_COOKIE)?.value;
    if (token) {
      const verified = verifyDonorSession(token);
      if (verified) return verified;
    }
  } catch {
    // Fallback to raw Request cookie header below
  }

  if (req) {
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${DONOR_SESSION_COOKIE}=([^;]+)`));
    if (match && match[1]) {
      return verifyDonorSession(decodeURIComponent(match[1]));
    }
  }

  return null;
}

export function isDonorSessionOwner(
  session: DonorSessionPayload | null,
  doc: {
    registrationId?: string | null;
    mobileNumber?: string | null;
    aadhaarNumber?: string | null;
    phone?: string | null;
    aadhaar?: string | null;
    personalDetails?: {
      mobileNumber?: string | null;
      aadhaarNumber?: string | null;
    } | null;
    personalInfo?: {
      mobileNumber?: string | null;
      aadhaarNumber?: string | null;
    } | null;
    identity?: {
      mobileNumber?: string | null;
      aadhaarNumber?: string | null;
    } | null;
  }
): boolean {
  if (!session) return false;

  if (
    session.registrationId &&
    doc.registrationId &&
    session.registrationId.toUpperCase() === doc.registrationId.toUpperCase()
  ) {
    return true;
  }

  const docPhones = [
    doc.mobileNumber,
    doc.phone,
    doc.personalDetails?.mobileNumber,
    doc.personalInfo?.mobileNumber,
    doc.identity?.mobileNumber,
  ]
    .map(normalizePhone10)
    .filter((p) => p.length === 10);

  if (session.phone && session.phone.length === 10 && docPhones.includes(session.phone)) {
    return true;
  }

  const docAadhaars = [
    doc.aadhaarNumber,
    doc.aadhaar,
    doc.personalDetails?.aadhaarNumber,
    doc.personalInfo?.aadhaarNumber,
    doc.identity?.aadhaarNumber,
  ]
    .map(normalizeDigits)
    .filter((a) => a.length === 12);

  if (session.aadhaar && session.aadhaar.length === 12 && docAadhaars.includes(session.aadhaar)) {
    return true;
  }

  return false;
}
