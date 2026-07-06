import { NextResponse } from "next/server";
import { findUserById } from "@/lib/auth-store";
import { getSessionUserId } from "@/lib/session";

export async function GET() {
  const userId = await getSessionUserId();

  if (!userId) {
    return NextResponse.json({ user: null });
  }

  const user = await findUserById(userId);
  return NextResponse.json({ user });
}
