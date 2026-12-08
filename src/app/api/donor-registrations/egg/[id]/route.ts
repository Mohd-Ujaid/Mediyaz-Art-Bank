import { NextResponse } from "next/server";
import {
  getEggRegistrationAction,
  updateEggRegistrationStepAction,
  submitEggRegistrationAction,
} from "@/features/egg-registration/actions/egg-registration.actions";

function statusForError(error?: string, fallback = 400): number {
  if (!error) return fallback;
  if (error.startsWith("Unauthorized")) return 401;
  if (error.startsWith("Forbidden")) return 403;
  return fallback;
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const result = await getEggRegistrationAction(id);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: statusForError(result.error, 404) }
      );
    }
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("[EGG REGISTRATION GET ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to load egg donor registration." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const result = await updateEggRegistrationStepAction(id, body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: statusForError(result.error, 400) }
      );
    }
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("[EGG REGISTRATION PATCH ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to update egg donor registration." },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const result = await submitEggRegistrationAction(id, body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: statusForError(result.error, 400) }
      );
    }
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("[EGG REGISTRATION PUT ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit egg donor registration." },
      { status: 500 }
    );
  }
}
