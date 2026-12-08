import crypto from "crypto";
import { cookies } from "next/headers";

function getPartnerSecret(): string {
  const envSecret = process.env.PARTNER_AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  if (envSecret) return envSecret;
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SECURITY ERROR: PARTNER_AUTH_SECRET (or NEXTAUTH_SECRET) must be configured in production."
    );
  }
  return "dev_only_partner_secret_do_not_use_in_prod";
}
const TOKEN_MAX_AGE_DAYS = 30;

export interface PartnerSessionPayload {
  agentCode: string;
  issuedAt: number;
  expiresAt: number;
}

/**
 * Creates an HMAC-SHA256 signed session token for Refer Partners.
 */
export function signPartnerToken(agentCode: string): string {
  const secret = getPartnerSecret();
  const cleanCode = agentCode.trim().toUpperCase();
  const issuedAt = Date.now();
  const expiresAt = issuedAt + TOKEN_MAX_AGE_DAYS * 24 * 60 * 60 * 1000;
  const payload = `${cleanCode}:${issuedAt}:${expiresAt}`;
  const signature = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${Buffer.from(payload).toString("base64url")}.${signature}`;
}

/**
 * Verifies a signed partner session token.
 */
export function verifyPartnerToken(token: string): PartnerSessionPayload | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encodedPayload, signature] = parts;
  try {
    const secret = getPartnerSecret();
    const payload = Buffer.from(encodedPayload, "base64url").toString("utf-8");
    const expectedSignature = crypto.createHmac("sha256", secret).update(payload).digest("hex");

    if (
      signature.length !== expectedSignature.length ||
      !/^[0-9a-f]+$/i.test(signature) ||
      !crypto.timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(expectedSignature, "hex"))
    ) {
      return null;
    }

    const payloadParts = payload.split(":");
    if (payloadParts.length !== 3) return null;
    const [agentCode, issuedAtStr, expiresAtStr] = payloadParts;
    const issuedAt = Number(issuedAtStr);
    const expiresAt = Number(expiresAtStr);

    if (!agentCode || Number.isNaN(issuedAt) || Number.isNaN(expiresAt)) {
      return null;
    }

    if (Date.now() > expiresAt) {
      return null; // Expired token
    }

    return {
      agentCode,
      issuedAt,
      expiresAt,
    };
  } catch {
    return null;
  }
}

/**
 * Helper to get verified partner from request cookies or Authorization header.
 */
export async function getVerifiedPartner(req: Request): Promise<string | null> {
  // 1. Check Authorization header
  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.substring(7).trim();
    const verified = verifyPartnerToken(token);
    if (verified) return verified.agentCode;
  }

  // 2. Check cookies
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("mediyaz_partner_token")?.value;
    if (token) {
      const verified = verifyPartnerToken(token);
      if (verified) return verified.agentCode;
    }
  } catch {
    // Fallback reading directly from request header cookie
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/mediyaz_partner_token=([^;]+)/);
    if (match) {
      const verified = verifyPartnerToken(match[1]);
      if (verified) return verified.agentCode;
    }
  }

  return null;
}
