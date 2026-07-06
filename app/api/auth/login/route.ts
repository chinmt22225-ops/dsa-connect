import { NextResponse } from "next/server";
import { verifyUser } from "@/lib/auth-store";
import { setSession } from "@/lib/session";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    email?: string;
    password?: string;
  };

  if (!body.email?.trim() || !body.password) {
    return NextResponse.json({ message: "Vui lòng nhập email và mật khẩu." }, { status: 400 });
  }

  const user = await verifyUser(body.email, body.password);

  if (!user) {
    return NextResponse.json({ message: "Email hoặc mật khẩu không đúng." }, { status: 401 });
  }

  await setSession(user.id);
  return NextResponse.json({ user });
}
