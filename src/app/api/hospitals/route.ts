import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Hospital } from "@/models/Hospital";
import { escapeRegex } from "@/lib/sanitize";

// GET — List active partner hospitals (strict public directory fields only)
export async function GET(req: Request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(req.url);
    const search = (searchParams.get("search") || "").trim();
    const city = (searchParams.get("city") || "").trim();
    const state = (searchParams.get("state") || "").trim();
    const hospitalType = (searchParams.get("type") || "").trim();
    const organ = (searchParams.get("organ") || "").trim();

    const parsedPage = parseInt(searchParams.get("page") || "1", 10);
    const parsedLimit = parseInt(searchParams.get("limit") || "20", 10);
    const page = Number.isNaN(parsedPage) ? 1 : Math.max(1, parsedPage);
    const limit = Number.isNaN(parsedLimit) ? 20 : Math.min(100, Math.max(1, parsedLimit));

    // Public portal strictly exposes ACTIVE hospitals only
    const query: any = { status: "ACTIVE" };

    if (city) query.city = { $regex: escapeRegex(city), $options: "i" };
    if (state) query.state = { $regex: escapeRegex(state), $options: "i" };
    if (hospitalType) query.hospitalType = hospitalType;
    if (organ) query.organTypesSupported = organ;

    if (search) {
      const safeSearch = escapeRegex(search);
      query.$or = [
        { name: { $regex: safeSearch, $options: "i" } },
        { shortName: { $regex: safeSearch, $options: "i" } },
        { city: { $regex: safeSearch, $options: "i" } },
      ];
    }

    const publicSelect = [
      "name",
      "shortName",
      "address",
      "addressLine1",
      "addressLine2",
      "city",
      "state",
      "country",
      "pincode",
      "hospitalType",
      "specializations",
      "status",
      "branches.branchName",
      "branches.branchCode",
      "branches.addressLine1",
      "branches.addressLine2",
      "branches.city",
      "branches.state",
      "branches.country",
      "branches.pincode",
      "branches.isMainBranch",
      "branches.status",
      "doctors.name",
      "doctors.specialization",
      "doctors.isPrimary",
      "doctors.status",
      "createdAt",
    ].join(" ");

    const [total, rawHospitals] = await Promise.all([
      Hospital.countDocuments(query),
      Hospital.find(query)
        .select(publicSelect)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
    ]);

    const hospitals = rawHospitals.map((h: any) => ({
      _id: h._id,
      name: h.name,
      shortName: h.shortName,
      address: h.address,
      addressLine1: h.addressLine1,
      addressLine2: h.addressLine2,
      city: h.city,
      state: h.state,
      country: h.country,
      pincode: h.pincode,
      hospitalType: h.hospitalType,
      specializations: h.specializations || [],
      status: h.status,
      branches: Array.isArray(h.branches)
        ? h.branches
            .filter((b: any) => b.status !== "INACTIVE")
            .map((b: any) => ({
              branchName: b.branchName,
              branchCode: b.branchCode,
              addressLine1: b.addressLine1,
              addressLine2: b.addressLine2,
              city: b.city,
              state: b.state,
              country: b.country,
              pincode: b.pincode,
              isMainBranch: b.isMainBranch,
              status: b.status,
            }))
        : [],
      doctors: Array.isArray(h.doctors)
        ? h.doctors
            .filter((d: any) => d.status !== "INACTIVE")
            .map((d: any) => ({
              name: d.name,
              specialization: d.specialization,
              isPrimary: d.isPrimary,
            }))
        : [],
      createdAt: h.createdAt,
    }));

    return NextResponse.json({
      success: true,
      hospitals,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        current: page,
        limit,
      },
    });
  } catch (error: any) {
    console.error("Fetch hospitals error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch hospitals." },
      { status: 500 }
    );
  }
}

// POST — Create a new hospital/clinic (Admin Only)
export async function POST() {
  return NextResponse.json(
    { success: false, error: "Unauthorized. Hospital management is in admin portal." },
    { status: 403 }
  );
}
