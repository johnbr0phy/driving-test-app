import { NextResponse } from "next/server";

// Older open tabs may still report a John vs Classic impression after the test ended.
export function POST() {
  return NextResponse.json({ ok: true });
}
