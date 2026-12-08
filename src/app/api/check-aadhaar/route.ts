import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { EggDonorRegistration } from "@/models/EggDonorRegistration";
import { SpermDonorRegistration } from "@/models/SpermDonorRegistration";
import { PreviousDonor } from "@/models/PreviousDonor";
import { headers } from "next/headers";
import { checkRateLimit, getClientIp } from "@/lib/rate-limiter";
import { getDonorSession } from "@/lib/donor-session";

export async function POST(req: Request) {
  try {
    const reqHeaders = await headers();
    const clientIp = getClientIp(reqHeaders);
    const rateCheck = await checkRateLimit(`aadhaar_check_${clientIp}`, 10, 10 * 60 * 1000);
    if (!rateCheck.success) {
      return NextResponse.json(
        { exists: false, eligible: false, error: "Too many verification attempts. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const donorSession = await getDonorSession(req);
    if (!donorSession) {
      return NextResponse.json(
        { exists: false, eligible: false, error: "Unauthorized: OTP verification is required." },
        { status: 401 }
      );
    }

    await connectToDatabase();
    const body = await req.json();
    const { aadhaar } = body || {};

    const cleanAadhaar = (aadhaar || "").toString().replace(/\D/g, "").trim();
    if (!cleanAadhaar || cleanAadhaar.length !== 12) {
      return NextResponse.json({ isValid: false, message: "Aadhaar must be 12 digits" }, { status: 400 });
    }

    if (!donorSession.aadhaar || donorSession.aadhaar !== cleanAadhaar) {
      return NextResponse.json(
        { exists: false, eligible: false, error: "Forbidden: Queried Aadhaar does not match your verified session." },
        { status: 403 }
      );
    }

    // 1. Check in Previous / Historical Database
    const prevMatch = await PreviousDonor.findOne({
      "personalInfo.aadhaarNumber": cleanAadhaar,
    });
    if (prevMatch) {
      return NextResponse.json({
        exists: true,
        eligible: false,
        message: "An existing donor registration under these statutory credentials already exists in the records. Under the ART (Regulation) Act, 2021, duplicate registrations are not permitted.",
      });
    }

    // 2. Check in Active Registrations
    const eggMatch = await EggDonorRegistration.findOne({
      "personalInfo.aadhaarNumber": cleanAadhaar,
      status: { $nin: ["REJECTED", "DRAFT"] },
    });
    if (eggMatch) {
      return NextResponse.json({
        exists: true,
        eligible: false,
        message: "An existing registration is already active in the ART Registry. Under statutory guidelines, duplicate registrations cannot be initiated.",
      });
    }

    const spermMatch = await SpermDonorRegistration.findOne({
      "personalInfo.aadhaarNumber": cleanAadhaar,
      status: { $nin: ["REJECTED", "DRAFT"] },
    });
    if (spermMatch) {
      return NextResponse.json({
        exists: true,
        eligible: false,
        message: "An existing registration is already active in the ART Registry. Under statutory guidelines, duplicate registrations cannot be initiated.",
      });
    }

    return NextResponse.json({ exists: false, eligible: true });
  } catch (err: any) {
    console.error("[CHECK AADHAAR ERROR]", err);
    return NextResponse.json({ error: "Failed to check Aadhaar" }, { status: 500 });
  }
}
