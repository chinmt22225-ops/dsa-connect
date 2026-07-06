import { NextResponse } from "next/server";
import { createUser } from "@/lib/auth-store";
import { setSession } from "@/lib/session";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    password?: string;
  };

  if (!body.name?.trim() || !body.email?.trim() || !body.password) {
    return NextResponse.json({ message: "Vui lòng nhập đầy đủ thông tin." }, { status: 400 });
  }

  if (body.password.length < 6) {
    return NextResponse.json({ message: "Mật khẩu cần tối thiểu 6 ký tự." }, { status: 400 });
  }

  try {
    const user = await createUser(body.name, body.email, body.password);
    await setSession(user.id);
    return NextResponse.json({ user });
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_EXISTS") {
      return NextResponse.json({ message: "Email này đã được đăng ký." }, { status: 409 });
    }

    return NextResponse.json({ message: "Không thể tạo tài khoản." }, { status: 500 });
  }
}
