import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Agent } from "@/models/Agent";
import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { checkRateLimit, getClientIp } from "@/lib/rate-limiter";
import { signPartnerToken } from "@/lib/partner-auth";

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Helper to generate unique Refer Name based on partner's name
async function generateUniqueReferName(fullName: string, customReferName?: string): Promise<string> {
  if (customReferName && customReferName.trim()) {
    const sanitized = customReferName.trim().replace(/[^a-zA-Z0-9_-]/g, "").toUpperCase();
    if (sanitized.length >= 2) {
      const existing = await Agent.findOne({
        $or: [{ referName: sanitized }, { agentCode: sanitized }]
      }).lean();
      if (!existing) return sanitized;
    }
  }

  // Generate clean name based on fullName, e.g. "Priya Sharma" -> "PRIYASHARMA"
  const cleanBase = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .join("")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toUpperCase();

  const baseName = cleanBase.length >= 3 ? cleanBase : `REF${cleanBase || "PARTNER"}`;

  // Check if baseName is available
  const existing = await Agent.findOne({
    $or: [{ referName: baseName }, { agentCode: baseName }]
  }).lean();

  if (!existing) return baseName;

  // Try appending a number: PRIYASHARMA1, PRIYASHARMA2, ...
  for (let i = 1; i <= 99; i++) {
    const candidate = `${baseName}${i}`;
    const found = await Agent.findOne({
      $or: [{ referName: candidate }, { agentCode: candidate }]
    }).lean();
    if (!found) return candidate;
  }

  return `${baseName}${Date.now().toString().slice(-4)}`;
}

// GET: Lookup or verify an agent by Refer Name, code, or phone
export async function GET(req: Request) {
  try {
    const reqHeaders = await headers();
    const clientIp = getClientIp(reqHeaders);
    const rateCheck = await checkRateLimit(`agents_lookup_${clientIp}`, 30, 10 * 60 * 1000);
    if (!rateCheck.success) {
      return NextResponse.json({ success: false, error: "Too many lookup requests. Please wait a moment." }, { status: 429 });
    }

    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code")?.trim().toUpperCase();
    const phone = searchParams.get("phone")?.trim();

    if (code) {
      const safeCode = escapeRegex(code);
      const agent = await Agent.findOne({
        $or: [
          { referName: code },
          { agentCode: code },
          { referName: new RegExp(`^${safeCode}$`, "i") },
          { agentCode: new RegExp(`^${safeCode}$`, "i") },
          { fullName: new RegExp(`^${safeCode}$`, "i") }
        ],
        status: "ACTIVE"
      })
        .select("agentCode referName fullName agencyName city status")
        .lean();

      if (!agent) {
        return NextResponse.json({ success: false, error: "Refer Name not found or inactive." }, { status: 404 });
      }
      return NextResponse.json({ success: true, agent });
    }

    if (phone) {
      const cleanPhone = phone.replace(/[^0-9]/g, "").slice(-10);
      if (cleanPhone.length < 10) {
        return NextResponse.json({ success: false, error: "Valid 10-digit mobile number required." }, { status: 400 });
      }

      const agent = await Agent.findOne({
        $or: [
          { mobileNumber: cleanPhone },
          { mobileNumber: `+91${cleanPhone}` },
          { mobileNumber: cleanPhone.slice(-10) }
        ],
        status: "ACTIVE"
      })
        .select("agentCode referName fullName agencyName city status")
        .lean();

      if (!agent) {
        return NextResponse.json({ success: false, error: "No partner account found with this mobile number." }, { status: 404 });
      }
      return NextResponse.json({ success: true, agent });
    }

    return NextResponse.json({ success: false, error: "Refer Name or phone is required." }, { status: 400 });
  } catch (error: any) {
    console.error("[AGENTS API GET ERROR]", error);
    return NextResponse.json({ success: false, error: "Failed to lookup partner." }, { status: 500 });
  }
}

// POST: Register a new refer partner and assign unique Refer Name
export async function POST(req: Request) {
  try {
    const reqHeaders = await headers();
    const clientIp = getClientIp(reqHeaders);
    const rateCheck = await checkRateLimit(`agents_register_${clientIp}`, 5, 15 * 60 * 1000);
    if (!rateCheck.success) {
      return NextResponse.json({ success: false, error: "Too many registration attempts. Please try again later." }, { status: 429 });
    }

    await connectToDatabase();
    const body = await req.json();
    const { fullName, mobileNumber, email, agencyName, city, state, password, bankDetails, referName: customReferName } = body || {};

    if (typeof fullName !== "string" || !fullName.trim()) {
      return NextResponse.json({ success: false, error: "Full Name is required." }, { status: 400 });
    }
    if (typeof mobileNumber !== "string" || !mobileNumber.trim() || mobileNumber.replace(/[^0-9]/g, "").length < 10) {
      return NextResponse.json({ success: false, error: "A valid 10-digit mobile number is required." }, { status: 400 });
    }

    const cleanPhone = mobileNumber.replace(/[^0-9]/g, "").slice(-10);

    if (typeof password !== "string" || password.trim().length < 8) {
      return NextResponse.json(
        { success: false, error: "A password of at least 8 characters is required." },
        { status: 400 }
      );
    }

    // Check if agent already exists
    const existing = await Agent.findOne({
      $or: [
        { mobileNumber: cleanPhone },
        { mobileNumber: `+91${cleanPhone}` }
      ]
    }).select("_id").lean();

    if (existing) {
      return NextResponse.json(
        {
          success: false,
          alreadyRegistered: true,
          error: "An account with this mobile number is already registered. Please sign in to access your partner dashboard.",
        },
        { status: 409 }
      );
    }

    const safeCustomReferName = typeof customReferName === "string" ? customReferName : undefined;
    const assignedReferName = await generateUniqueReferName(fullName, safeCustomReferName);

    const hashedPassword = await bcrypt.hash(password.trim(), 10);

    const safeStr = (val: unknown) => (typeof val === "string" ? val.trim() : "");
    const safeBank = bankDetails && typeof bankDetails === "object" ? bankDetails : {};

    const newAgent = await Agent.create({
      agentCode: assignedReferName,
      referName: assignedReferName,
      fullName: fullName.trim(),
      mobileNumber: cleanPhone,
      email: safeStr(email).toLowerCase(),
      agencyName: safeStr(agencyName),
      city: safeStr(city),
      state: safeStr(state),
      password: hashedPassword,
      status: "ACTIVE",
      commissionRates: {
        eggDonorCommission: 5000,
        spermDonorCommission: 0, // Clinic only rewards for egg donor referrals
      },
      bankDetails: {
        accountHolderName: safeStr(safeBank.accountHolderName) || fullName.trim(),
        bankName: safeStr(safeBank.bankName),
        accountNumber: safeStr(safeBank.accountNumber),
        ifscCode: safeStr(safeBank.ifscCode).toUpperCase(),
        upiId: safeStr(safeBank.upiId),
      },
      stats: {
        totalEggDonors: 0,
        totalSpermDonors: 0,
        approvedDonors: 0,
        totalEarnings: 0,
        pendingPayout: 0,
        paidPayout: 0,
      }
    });

    const sanitizedNewAgent = newAgent.toObject ? newAgent.toObject() : { ...newAgent };
    delete sanitizedNewAgent.password;

    const token = signPartnerToken(assignedReferName);

    const response = NextResponse.json({
      success: true,
      message: `Refer Partner registered successfully. Your Refer Name is ${assignedReferName}`,
      agent: sanitizedNewAgent
    }, { status: 201 });

    response.cookies.set("mediyaz_partner_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    });

    response.cookies.set("mediyaz_partner_code", assignedReferName, {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("[AGENTS API POST ERROR]", error);
    return NextResponse.json({ success: false, error: "Failed to register partner account." }, { status: 500 });
  }
}
