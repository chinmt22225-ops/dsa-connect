"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  ExternalLink,
  BookOpen,
  Star,
  Flame,
  ChevronRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { DOC_TOPICS, type Source, type Difficulty, type DocItem, type DocTopic } from "@/lib/data";

/* ══════════════════════════════════════════════
   SOURCE BADGE CONFIG
══════════════════════════════════════════════ */
const SOURCE_META: Record<Source, { label: string; bg: string; text: string; dot: string }> = {
  VNOI:    { label: "VNOI WIKI",      bg: "rgba(16,185,129,0.12)",  text: "#34d399", dot: "#10b981" },
  "CP-ALGO": { label: "CP-ALGORITHMS", bg: "rgba(96,165,250,0.12)", text: "#93c5fd", dot: "#3b82f6" },
  GFG:     { label: "GEEKSFORGEEKS",  bg: "rgba(251,191,36,0.12)",  text: "#fbbf24", dot: "#f59e0b" },
  CSES:    { label: "CSES PROBLEM SET", bg: "rgba(168,85,247,0.12)", text: "#c084fc", dot: "#a855f7" },
};

const DIFFICULTY_META: Record<Difficulty, { color: string; icon: LucideIcon }> = {
  "Cơ bản":   { color: "#34d399", icon: BookOpen },
  "Trung bình": { color: "#fb923c", icon: Star    },
  "Nâng cao": { color: "#f87171", icon: Flame    },
  "Easy":     { color: "#34d399", icon: BookOpen },
  "Medium":   { color: "#fb923c", icon: Star    },
  "Hard":     { color: "#f87171", icon: Flame    },
};

/* ══════════════════════════════════════════════
   SUB-COMPONENTS
══════════════════════════════════════════════ */

function SourceBadge({ source }: { source: Source }) {
  const m = SOURCE_META[source];
  return (
    <span
      className="docs-source-badge"
      style={{ background: m.bg, color: m.text }}
    >
      <span
        className="docs-source-dot"
        style={{ background: m.dot }}
        aria-hidden="true"
      />
      {m.label}
    </span>
  );
}

function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const m = DIFFICULTY_META[difficulty];
  const Icon = m.icon;
  return (
    <span className="docs-diff-badge" style={{ color: m.color }}>
      <Icon size={11} />
      {difficulty}
    </span>
  );
}

function DocCard({ item, accentRgb }: { item: DocItem; accentRgb: string }) {
  return (
    <div
      className="docs-card"
      style={{ "--accent": accentRgb } as React.CSSProperties}
    >
      <div className="docs-card-badges">
        <SourceBadge source={item.source} />
        <DifficultyBadge difficulty={item.difficulty} />
      </div>

      <h3 className="docs-card-title">{item.title}</h3>
      <p className="docs-card-desc">{item.description}</p>

      <div className="docs-card-tags">
        {item.tags.map(tag => (
          <span key={tag} className="docs-tag">
            {tag}
          </span>
        ))}
      </div>

      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="docs-card-link"
      >
        <BookOpen size={14} />
        Đọc tài liệu
        <ExternalLink size={12} className="docs-link-ext" />
      </a>
    </div>
  );
}

function TabBar({
  topics,
  activeId,
  onSelect,
}: {
  topics: DocTopic[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="docs-tabbar-wrap">
      <div className="docs-tabbar" role="tablist">
        {topics.map(t => {
          const Icon = t.icon;
          const isActive = t.id === activeId;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(t.id)}
              className={"docs-tab" + (isActive ? " docs-tab-active" : "")}
            >
              <Icon size={15} aria-hidden="true" />
              <span className="docs-tab-label">{t.label}</span>
              <span className="docs-tab-en">{t.labelEn}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DocumentsContent() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  
  const [activeId, setActiveId] = useState<string>(DOC_TOPICS[0].id);

  // Sync tab state with URL on mount or URL change
  useEffect(() => {
    if (tabParam && DOC_TOPICS.some(t => t.id === tabParam)) {
      setActiveId(tabParam);
    }
  }, [tabParam]);

  const activeTopic = DOC_TOPICS.find(t => t.id === activeId)!;
  const Icon = activeTopic.icon;

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 lg:px-6">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emeraldBrand">
          Documents
        </p>
        <h1 className="mt-2 text-4xl font-bold text-white">
          Thư viện tài liệu DSA
        </h1>
        <p className="mt-3 max-w-2xl text-slate-400 leading-relaxed">
          Tổng hợp các bài viết chất lượng cao từ{" "}
          <span className="font-semibold text-emerald-400">VNOI Wiki</span>,{" "}
          <span className="font-semibold text-sky-400">CP-Algorithms</span> và{" "}
          <span className="font-semibold text-amber-400">GeeksForGeeks</span>{" "}
          — phân loại theo chủ đề, có đánh giá độ khó.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          {(["VNOI", "CP-ALGO", "GFG"] as Source[]).map(
            (key) => {
              const m = SOURCE_META[key];
              return (
                <span
                  key={key}
                  className="docs-legend-item"
                  style={{ background: m.bg, color: m.text }}
                >
                  <span
                    className="docs-source-dot"
                    style={{ background: m.dot }}
                    aria-hidden="true"
                  />
                  {m.label}
                </span>
              );
            }
          )}
        </div>
      </div>

      <TabBar topics={DOC_TOPICS} activeId={activeId} onSelect={setActiveId} />

      <div className="docs-topic-header">
        <div className="docs-topic-icon-wrap">
          <Icon size={22} className={activeTopic.color} aria-hidden="true" />
        </div>
        <div>
          <h2 className="docs-topic-title">
            {activeTopic.label}
            <span className="docs-topic-title-en">/ {activeTopic.labelEn}</span>
          </h2>
          <p className="docs-topic-count">
            {activeTopic.items.length} tài liệu
            <ChevronRight size={12} className="inline ml-1 opacity-40" />
          </p>
        </div>
      </div>

      <div className="docs-grid">
        {activeTopic.items.map(item => (
          <DocCard
            key={item.id}
            item={item}
            accentRgb={activeTopic.accentRgb}
          />
        ))}
      </div>
    </main>
  );
}

export default function DocumentsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-400">Đang tải...</div>}>
      <DocumentsContent />
    </Suspense>
  );
}
