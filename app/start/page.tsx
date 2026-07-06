import Link from "next/link";
import { ArrowRight, BookOpen, Layers3 } from "lucide-react";
import { getKnowledgeSummary, knowledgeCategories } from "@/lib/knowledge";

export default function StartPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 lg:px-6">
      <section className="rounded-lg border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emeraldBrand">Start</p>
            <h1 className="mt-2 text-4xl font-bold text-white">DSA Knowledge Base</h1>
            <p className="mt-4 max-w-3xl leading-8 text-slate-300">
              Các bài học được nhóm theo chủ đề và đọc trực tiếp từ file Markdown trong thư mục
              tri thức cá nhân của bạn.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-emeraldBrand/25 bg-emeraldBrand/10 px-4 py-3 text-emerald-100">
            <BookOpen size={20} />
            <span className="text-sm font-medium">9 bài học đang sẵn sàng</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {knowledgeCategories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="rounded-lg border border-white/10 bg-slate-950/45 px-3 py-2 text-sm text-slate-300 transition hover:border-emeraldBrand/60 hover:text-white"
            >
              {category.title}
            </a>
          ))}
        </div>
      </section>

      <div className="mt-10 space-y-10">
        {knowledgeCategories.map((category) => (
          <section key={category.id} id={category.id} className="scroll-mt-24">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emeraldBrand/15 text-emeraldBrand ring-1 ring-emeraldBrand/25">
                    <Layers3 size={20} />
                  </span>
                  <h2 className="text-2xl font-semibold text-white">{category.title}</h2>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-400">{category.description}</p>
              </div>
              <span className="text-sm text-emerald-200">{category.docs.length} bài học</span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {category.docs.map((doc) => (
                <Link
                  key={doc.slug}
                  href={`/start/${doc.slug}`}
                  className="group rounded-lg border border-white/10 bg-white/[0.04] p-5 shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:border-emeraldBrand/70 hover:bg-emeraldBrand/[0.08]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
                        {doc.filename}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-white">{doc.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">
                        {getKnowledgeSummary(doc.slug)}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 text-emeraldBrand transition group-hover:translate-x-1" size={20} />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
