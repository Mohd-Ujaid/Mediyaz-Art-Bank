import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Agent } from "@/models/Agent";
import { EggDonorRegistration } from "@/models/EggDonorRegistration";
import { SpermDonorRegistration } from "@/models/SpermDonorRegistration";
import { getVerifiedPartner } from "@/lib/partner-auth";

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function GET(req: Request) {
  try {
    // 1. Enforce partner authentication session
    const verifiedAgentCode = await getVerifiedPartner(req);
    if (!verifiedAgentCode) {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Please sign in to your Refer Partner account." },
        { status: 401 }
      );
    }

    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code")?.trim().toUpperCase() || verifiedAgentCode;

    // Verify authorized access to requested account
    if (code && code !== verifiedAgentCode) {
      // Check if code matches referName of the authenticated agent
      const authAgent = await Agent.findOne({ agentCode: verifiedAgentCode }).lean();
      if (!authAgent || (authAgent.referName?.toUpperCase() !== code && authAgent.agentCode !== code)) {
        return NextResponse.json(
          { success: false, error: "Forbidden: You cannot access another partner's dashboard." },
          { status: 403 }
        );
      }
    }

    const agent = await Agent.findOne({ agentCode: verifiedAgentCode }).lean();
    if (!agent) {
      return NextResponse.json({ success: false, error: "Refer Partner account not found." }, { status: 404 });
    }
    if (agent.status !== "ACTIVE") {
      return NextResponse.json(
        { success: false, error: "This Refer Partner account is inactive or suspended. Please contact clinic support." },
        { status: 403 }
      );
    }

    const safeCode = escapeRegex(agent.agentCode);
    const safeReferName = agent.referName ? escapeRegex(agent.referName) : null;
    const safeFullName = agent.fullName ? escapeRegex(agent.fullName) : null;

    const agentFilter = {
      $or: [
        { agentCode: new RegExp(`^${safeCode}$`, "i") },
        ...(safeReferName ? [{ agentCode: new RegExp(`^${safeReferName}$`, "i") }] : []),
        { agentId: agent._id },
        { "referral.patientOrDonorId": new RegExp(`^${safeCode}$`, "i") },
        ...(safeReferName ? [{ "referral.patientOrDonorId": new RegExp(`^${safeReferName}$`, "i") }] : []),
        { "referral.otherSourceDetails": new RegExp(`^${safeCode}$`, "i") },
        ...(safeReferName ? [{ "referral.otherSourceDetails": new RegExp(`^${safeReferName}$`, "i") }] : []),
        ...(safeFullName ? [{ "referral.patientOrDonorId": new RegExp(`^${safeFullName}$`, "i") }] : []),
      ]
    };

    const selectFields = "registrationId donorType status personalInfo.fullName personalInfo.bloodGroup contactInfo.city createdAt updatedAt agentPayout";

    // Query both EggDonorRegistration and SpermDonorRegistration
    const [eggDonors, spermDonors] = await Promise.all([
      EggDonorRegistration.find(agentFilter).sort({ createdAt: -1 }).select(selectFields).lean(),
      SpermDonorRegistration.find(agentFilter).sort({ createdAt: -1 }).select(selectFields).lean(),
    ]);

    // Deduplicate by registrationId while preserving accurate donorType
    const donorMap = new Map<string, any>();
    [
      ...eggDonors.map((d: any) => ({ ...d, _resolvedType: "egg" as const })),
      ...spermDonors.map((d: any) => ({ ...d, _resolvedType: "sperm" as const })),
    ].forEach((d: any) => {
      const key = d.registrationId || String(d._id);
      if (!donorMap.has(key)) {
        donorMap.set(key, d);
      } else {
        const existing = donorMap.get(key);
        const existingSt = (existing.agentPayout?.status || "PENDING").toUpperCase();
        const newSt = (d.agentPayout?.status || "PENDING").toUpperCase();
        if (newSt === "PAID" && existingSt !== "PAID") {
          donorMap.set(key, { ...existing, ...d });
        }
      }
    });

    const allDonors = Array.from(donorMap.values());
    allDonors.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    // Calculate real-time clinic statistics
    let approvedCount = 0;
    let submittedCount = 0;
    let inReviewCount = 0;
    let draftCount = 0;
    let eggDonorCount = 0;
    let spermDonorCount = 0;
    let totalEarnings = 0;
    let paidPayout = 0;
    let pendingPayout = 0;

    const commissionPerEgg = agent.commissionRates?.eggDonorCommission ?? 5000;
    const commissionPerSperm = agent.commissionRates?.spermDonorCommission ?? 0;

    const formattedDonors = allDonors.map((d: any) => {
      const resolvedDonorType: "egg" | "sperm" =
        d._resolvedType === "sperm" || d.donorType === "sperm" ? "sperm" : "egg";

      if (resolvedDonorType === "egg") {
        eggDonorCount++;
      } else {
        spermDonorCount++;
      }

      const statusUpper = (d.status || "SUBMITTED").toUpperCase();
      if (statusUpper === "APPROVED") {
        approvedCount++;
      } else if (statusUpper === "UNDER_REVIEW") {
        inReviewCount++;
      } else if (statusUpper === "DRAFT") {
        draftCount++;
      } else if (statusUpper !== "REJECTED") {
        submittedCount++;
      }

      const payout = d.agentPayout || {};
      const defaultCommission = resolvedDonorType === "egg" ? commissionPerEgg : commissionPerSperm;
      const amount =
        payout.amount !== undefined && payout.amount !== null
          ? Number(payout.amount)
          : defaultCommission;
      const payoutStatus = (payout.status || "PENDING").toUpperCase();

      if (statusUpper !== "REJECTED" && payoutStatus !== "CANCELLED") {
        totalEarnings += amount;
        if (payoutStatus === "PAID") {
          paidPayout += amount;
        } else {
          pendingPayout += amount;
        }
      }

      // Privacy-safe masking for candidate donor name (e.g. "Priya S.")
      const rawName = d.personalInfo?.fullName || "Candidate Donor";
      const parts = rawName.trim().split(" ");
      const maskedName = parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : parts[0];

      return {
        registrationId: d.registrationId,
        donorType: resolvedDonorType,
        maskedName,
        bloodGroup: d.personalInfo?.bloodGroup || "—",
        city: d.contactInfo?.city || "—",
        registrationStatus: statusUpper,
        createdAt: d.createdAt,
        payoutAmount: amount,
        payoutStatus,
        paidAt: payout.paidAt || null,
        paymentReference: payout.paymentReference || "",
        paymentNotes: payout.notes || ""
      };
    });

    const stats = {
      totalDonors: allDonors.length,
      totalEggDonors: eggDonorCount,
      totalSpermDonors: spermDonorCount,
      approvedDonors: approvedCount,
      underReviewDonors: inReviewCount,
      submittedDonors: submittedCount,
      draftDonors: draftCount,
      totalEarnings,
      paidPayout,
      pendingPayout,
      eggDonorCommission: commissionPerEgg,
      spermDonorCommission: commissionPerSperm,
    };

    const sanitizedAgent = {
      agentCode: agent.agentCode,
      fullName: agent.fullName,
      agencyName: agent.agencyName,
      mobileNumber: agent.mobileNumber,
      email: agent.email,
      city: agent.city,
      state: agent.state,
      status: agent.status,
      commissionRates: {
        eggDonorCommission: commissionPerEgg,
        spermDonorCommission: commissionPerSperm,
      },
      bankDetails: agent.bankDetails || {},
    };

    return NextResponse.json({
      success: true,
      agent: sanitizedAgent,
      stats,
      donors: formattedDonors
    });
  } catch (error: any) {
    console.error("[PARTNER DASHBOARD API ERROR]", error);
    return NextResponse.json({ success: false, error: "Failed to load partner dashboard." }, { status: 500 });
  }
}
