"use client";

import { FormEvent, useEffect, useState } from "react";
import { LogIn, LogOut, UserPlus, X } from "lucide-react";

type User = {
  id: string;
  name: string;
  email: string;
};

export function AuthPanel() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [user, setUser] = useState<User | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data: { user: User | null }) => setUser(data.user))
      .catch(() => setUser(null));
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      password: String(formData.get("password") || "")
    };

    const response = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();

    setLoading(false);

    if (!response.ok) {
      setMessage(data.message || "Không thể xử lý yêu cầu.");
      return;
    }

    setUser(data.user);
    setOpen(false);
    event.currentTarget.reset();
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setMessage("");
  }

  if (user) {
    return (
      <div className="flex items-center gap-2">
        <div className="hidden leading-tight sm:block">
          <p className="text-sm font-semibold text-white">{user.name}</p>
          <p className="text-xs text-slate-400">{user.email}</p>
        </div>
        <button
          onClick={logout}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-slate-200 transition hover:border-emeraldBrand hover:text-emeraldBrand"
          aria-label="Dang xuat"
          title="Đăng xuất"
        >
          <LogOut size={17} />
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex items-center gap-2">
      <button
        type="button"
        onClick={() => {
          setMode("login");
          setOpen(true);
          setMessage("");
        }}
        className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
      >
        <LogIn size={16} />
        Đăng nhập
      </button>
      <button
        type="button"
        onClick={() => {
          setMode("register");
          setOpen(true);
          setMessage("");
        }}
        className="inline-flex items-center gap-2 rounded-md border border-emeraldBrand/50 bg-emeraldBrand/10 px-3 py-2 text-sm font-semibold text-emerald-200 transition hover:bg-emeraldBrand hover:text-slate-950"
      >
        <UserPlus size={16} />
        Đăng ký
      </button>

      {open && (
        <form
          onSubmit={submit}
          className="absolute right-0 top-12 z-50 grid w-[min(360px,calc(100vw-2rem))] gap-2 rounded-lg border border-white/10 bg-slate-950 p-3 shadow-2xl shadow-black/50"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-white">
              {mode === "login" ? "Đăng nhập tài khoản" : "Tạo tài khoản mới"}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Đóng"
              title="Đóng"
            >
              <X size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 rounded-md border border-white/10 p-1">
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`flex items-center justify-center gap-2 rounded px-3 py-2 text-sm transition ${
            mode === "login" ? "bg-emeraldBrand text-slate-950" : "text-slate-300"
          }`}
        >
          <LogIn size={16} />
          Đăng nhập
        </button>
        <button
          type="button"
          onClick={() => setMode("register")}
          className={`flex items-center justify-center gap-2 rounded px-3 py-2 text-sm transition ${
            mode === "register" ? "bg-emeraldBrand text-slate-950" : "text-slate-300"
          }`}
        >
          <UserPlus size={16} />
          Đăng ký
        </button>
      </div>

      {mode === "register" && (
        <input
          name="name"
          required
          placeholder="Họ tên"
          className="h-10 rounded-md border border-white/10 bg-slate-950/70 px-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-emeraldBrand"
        />
      )}
      <input
        name="email"
        type="email"
        required
        placeholder="Email"
        className="h-10 rounded-md border border-white/10 bg-slate-950/70 px-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-emeraldBrand"
      />
      <input
        name="password"
        type="password"
        required
        minLength={6}
        placeholder="Mật khẩu"
        className="h-10 rounded-md border border-white/10 bg-slate-950/70 px-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-emeraldBrand"
      />
      {message && <p className="text-sm text-rose-300">{message}</p>}
      <button
        disabled={loading}
        className="h-10 rounded-md bg-emeraldBrand px-4 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? "Đang xử lý..." : mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}
      </button>
        </form>
      )}
    </div>
  );
}
