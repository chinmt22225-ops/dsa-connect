import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookMarked } from "lucide-react";
import { MarkdownView } from "@/components/markdown-view";
import { getKnowledgeDoc, knowledgeDocs } from "@/lib/knowledge";

type LessonPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return knowledgeDocs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: LessonPageProps) {
  const { slug } = await params;
  const doc = getKnowledgeDoc(slug);

  return {
    title: doc ? `${doc.title} | DSA Connect` : "Lesson | DSA Connect"
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug } = await params;
  const doc = getKnowledgeDoc(slug);

  if (!doc) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-16">
      <Link
        href={`/start#${doc.category.id}`}
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-emerald-200 hover:text-emeraldBrand"
      >
        <ArrowLeft size={16} />
        Quay lại {doc.category.title}
      </Link>

      <article className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/25">
        <div className="border-b border-white/10 bg-slate-950/55 p-6 md:p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-emeraldBrand/15 text-emeraldBrand ring-1 ring-emeraldBrand/30">
            <BookMarked size={24} />
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emeraldBrand">{doc.category.title}</p>
          <h1 className="mt-3 text-4xl font-bold text-white">{doc.title}</h1>
          <p className="mt-3 text-sm text-slate-400">{doc.filename}</p>
        </div>
        <div className="p-6 md:p-8">
          <MarkdownView content={doc.content} />
        </div>
      </article>
    </main>
  );
}
