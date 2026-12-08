import { NextResponse } from "next/server";
import { createDraftSpermRegistrationAction } from "@/features/sperm-registration/actions/sperm-registration.actions";

function statusForError(error?: string): number {
  if (!error) return 400;
  if (error.startsWith("Unauthorized")) return 401;
  if (error.startsWith("Forbidden")) return 403;
  return 400;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = await createDraftSpermRegistrationAction(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: statusForError(result.error) }
      );
    }
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("[SPERM REGISTRATION POST ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to create sperm donor registration." },
      { status: 500 }
    );
  }
}
