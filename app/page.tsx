import Link from "next/link";
import { Blocks } from "lucide-react";
import { SearchBar } from "@/components/search-bar";
import { HOME_TOPICS } from "@/lib/data";

export default function Home() {
  return (
    <main>
      {/* ── Thanh tìm kiếm – bên dưới Navbar, trên Hero ── */}
      <SearchBar />

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(16,185,129,0.22),transparent_36%),linear-gradient(135deg,rgba(15,23,42,1),rgba(2,6,23,1))]" />
        <div className="relative mx-auto flex min-h-[460px] max-w-5xl flex-col items-center justify-center px-4 py-20 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emeraldBrand/30 bg-emeraldBrand/10 px-4 py-2 text-sm font-medium text-emerald-200">
            <Blocks size={16} />
            DSA Connect
          </div>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
            Khám phá thế giới Cấu trúc dữ liệu & Giải thuật
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Nền tảng học tập, luyện code và chia sẻ kiến thức dành cho cộng đồng
          </p>
        </div>
      </section>

      <section id="start" className="mx-auto max-w-7xl px-4 py-16 lg:px-6">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emeraldBrand">Start</p>
          <h2 className="mt-2 text-3xl font-bold text-white">Danh mục kiến thức</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_TOPICS.map((topic) => {
            const Icon = topic.icon;

            return (
              <Link
                key={topic.title}
                href={topic.href}
                className="group rounded-lg border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 transition duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:border-emeraldBrand/70 hover:bg-emeraldBrand/[0.08]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-emeraldBrand/15 text-emeraldBrand ring-1 ring-emeraldBrand/30 transition group-hover:bg-emeraldBrand group-hover:text-slate-950">
                  <Icon size={26} />
                </div>
                <h3 className="text-xl font-semibold text-white">{topic.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{topic.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {topic.lessons.map((lesson) => (
                    <span key={lesson} className="rounded-md bg-slate-950/70 px-2.5 py-1 text-xs text-emerald-100">
                      {lesson}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
