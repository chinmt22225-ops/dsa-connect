import Link from "next/link";
import { AuthPanel } from "@/components/auth-panel";

const navItems = [
  { href: "/start", label: "Start", detail: "Học kiến thức" },
  { href: "/documents", label: "Documents", detail: "Tài liệu & Đề thi" },
  { href: "/exercises", label: "Exercises", detail: "Bài tập" },
  { href: "/discuss", label: "Discuss", detail: "Thảo luận" },
  { href: "/feedback", label: "Feedback", detail: "Góp ý" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 lg:px-6">
        <Link href="/" className="text-xl font-bold tracking-wide text-white">
          DSA <span className="text-emeraldBrand">Connect</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-300">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 transition hover:bg-white/10 hover:text-white"
              title={item.detail}
            >
              <span className="font-medium">{item.label}</span>
              <span className="hidden text-slate-500 xl:inline"> ({item.detail})</span>
            </Link>
          ))}
          <AuthPanel />
        </nav>
      </div>
    </header>
  );
}
