import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Agent } from "@/models/Agent";
import { getVerifiedPartner } from "@/lib/partner-auth";

export async function PATCH(req: Request) {
  try {
    // 1. Verify partner session
    const verifiedAgentCode = await getVerifiedPartner(req);
    if (!verifiedAgentCode) {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Please sign in to update payout details." },
        { status: 401 }
      );
    }

    await connectToDatabase();
    const body = await req.json();
    const { agentCode, bankDetails, email, agencyName, city, state } = body || {};

    // 2. Ensure partner can only update their own account
    const targetCode = (typeof agentCode === "string" && agentCode.trim() ? agentCode : verifiedAgentCode).trim().toUpperCase();
    if (targetCode !== verifiedAgentCode) {
      return NextResponse.json(
        { success: false, error: "Forbidden: You cannot modify another partner's banking details." },
        { status: 403 }
      );
    }

    const agent = await Agent.findOne({ agentCode: verifiedAgentCode });
    if (!agent) {
      return NextResponse.json({ success: false, error: "Refer Partner not found." }, { status: 404 });
    }
    if (agent.status !== "ACTIVE") {
      return NextResponse.json(
        { success: false, error: "This Refer Partner account is inactive or suspended. Please contact clinic support." },
        { status: 403 }
      );
    }

    if (bankDetails && typeof bankDetails === "object") {
      // Validate inputs
      const cleanAcc = typeof bankDetails.accountNumber === "string" ? bankDetails.accountNumber.replace(/[^0-9]/g, "") : "";
      const cleanIfsc = typeof bankDetails.ifscCode === "string" ? bankDetails.ifscCode.trim().toUpperCase() : "";
      const cleanHolder = typeof bankDetails.accountHolderName === "string" ? bankDetails.accountHolderName.trim() : "";
      const cleanBankName = typeof bankDetails.bankName === "string" ? bankDetails.bankName.trim() : "";
      const cleanUpi = typeof bankDetails.upiId === "string" ? bankDetails.upiId.trim() : "";

      agent.bankDetails = {
        accountHolderName: cleanHolder || agent.bankDetails?.accountHolderName || agent.fullName,
        bankName: cleanBankName || agent.bankDetails?.bankName || "",
        accountNumber: cleanAcc || agent.bankDetails?.accountNumber || "",
        ifscCode: cleanIfsc || agent.bankDetails?.ifscCode || "",
        upiId: cleanUpi || agent.bankDetails?.upiId || "",
      };
    }

    if (typeof email === "string") agent.email = email.trim().toLowerCase();
    if (typeof agencyName === "string") agent.agencyName = agencyName.trim();
    if (typeof city === "string") agent.city = city.trim();
    if (typeof state === "string") agent.state = state.trim();

    await agent.save();

    const sanitizedAgent = agent.toObject ? agent.toObject() : { ...agent };
    delete sanitizedAgent.password;

    return NextResponse.json({
      success: true,
      message: "Payout and partner details updated successfully.",
      agent: sanitizedAgent
    });
  } catch (error: any) {
    console.error("[PARTNER PROFILE UPDATE ERROR]", error);
    return NextResponse.json({ success: false, error: "Failed to update partner profile." }, { status: 500 });
  }
}
