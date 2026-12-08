import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { connectToDatabase } from "@/lib/mongodb";
import { Recipient } from "@/models/Recipient";
import { User } from "@/models/User";
import { EggDonorRegistration } from "@/models/EggDonorRegistration";
import { SpermDonorRegistration } from "@/models/SpermDonorRegistration";
import { Employee } from "@/models/Employee";
import { checkRateLimit, getClientIp } from "@/lib/rate-limiter";
import { escapeRegex } from "@/lib/sanitize";

function maskName(name?: string): string {
  if (!name || typeof name !== "string") return "Verified Referrer";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "Verified Referrer";
  const first = parts[0];
  return first.length > 2 ? `${first[0]}***${first[first.length - 1]}` : `${first[0]}***`;
}

export async function GET(req: Request) {
  try {
    const reqHeaders = await headers();
    const clientIp = getClientIp(reqHeaders);
    const rateCheck = await checkRateLimit(`referrals_search_${clientIp}`, 15, 10 * 60 * 1000);
    if (!rateCheck.success) {
      return NextResponse.json(
        { success: false, error: "Too many lookup requests. Please wait a few minutes." },
        { status: 429 }
      );
    }

    await connectToDatabase();
    const { searchParams } = new URL(req.url);

    const type = (searchParams.get("type") || "").trim().toLowerCase();
    const rawQuery = (searchParams.get("query") || "").trim();

    // Require exact referral codes (minimum 5 characters) — no broad substring enumeration
    if (!type || rawQuery.length < 5) {
      return NextResponse.json({ success: true, results: [] });
    }

    const exactRegex = new RegExp(`^${escapeRegex(rawQuery)}$`, "i");
    let results: any[] = [];

    if (type === "patient") {
      // Exact lookup by 10-digit mobile number or exact ObjectId — avoids Recipient.find().limit(10) bug
      const digits = rawQuery.replace(/\D/g, "");
      if (digits.length === 10) {
        const matchedUsers = await User.find({
          $or: [{ phone: digits }, { phone: `+91${digits}` }],
        })
          .select("_id name")
          .limit(3)
          .lean();

        if (matchedUsers.length > 0) {
          const userIds = matchedUsers.map((u: any) => u._id);
          const recipient = await Recipient.findOne({ user: { $in: userIds } })
            .select("_id user")
            .lean();
          if (recipient) {
            const matchedUser = matchedUsers.find(
              (u: any) => String(u._id) === String(recipient.user)
            );
            const masked = maskName(matchedUser?.name);
            results = [
              {
                id: String(recipient._id),
                name: masked,
                label: `Verified Patient (${masked})`,
              },
            ];
          }
        }
      }
    } else if (type === "donor") {
      // ART Act anonymity: exact registrationId match only, never return donor real name or phone
      const [eggDonor, spermDonor] = await Promise.all([
        EggDonorRegistration.findOne({
          registrationId: exactRegex,
          status: { $ne: "DRAFT" },
        })
          .select("registrationId")
          .lean(),
        SpermDonorRegistration.findOne({
          registrationId: exactRegex,
          status: { $ne: "DRAFT" },
        })
          .select("registrationId")
          .lean(),
      ]);

      const match = eggDonor || spermDonor;
      if (match) {
        results = [
          {
            id: match.registrationId,
            name: "Verified Donor",
            label: `Verified Donor (ID: ${match.registrationId})`,
          },
        ];
      }
    } else if (type === "doctor") {
      const doctor = await Employee.findOne({
        designation: "Doctor",
        employeeId: exactRegex,
      })
        .select("employeeId name department")
        .lean();

      if (doctor) {
        results = [
          {
            id: doctor.employeeId,
            name: `Dr. ${doctor.name}`,
            clinicName: doctor.department || "Fertility Clinic",
            label: `Dr. ${doctor.name} (${doctor.department || "Fertility Clinic"})`,
          },
        ];
      }
    } else if (type === "staff") {
      const staff = await Employee.findOne({
        designation: { $ne: "Doctor" },
        employeeId: exactRegex,
      })
        .select("employeeId name department")
        .lean();

      if (staff) {
        results = [
          {
            id: staff.employeeId,
            name: maskName(staff.name),
            department: staff.department,
            label: `Verified Staff (${staff.employeeId})`,
          },
        ];
      }
    }

    return NextResponse.json({ success: true, results });
  } catch (error: any) {
    console.error("Referral search error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to verify referral code." },
      { status: 500 }
    );
  }
}
