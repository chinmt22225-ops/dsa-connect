"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import { EX_TOPICS, type Source, type Difficulty } from "@/lib/data";

/* ══════════════════════════════════════════════
   COMPONENTS
══════════════════════════════════════════════ */

function BadgeSource({ source }: { source: Source }) {
  const className = source === "VNOI" ? "ex-badge-vnoi" : "ex-badge-cses";
  return <span className={"ex-badge " + className}>{source}</span>;
}

function BadgeDifficulty({ difficulty }: { difficulty: Difficulty }) {
  let className = "";
  let label = "";
  if (difficulty === "Easy" || difficulty === "Cơ bản") {
    className = "ex-diff-easy";
    label = "Dễ";
  } else if (difficulty === "Medium" || difficulty === "Trung bình") {
    className = "ex-diff-medium";
    label = "Trung bình";
  } else {
    className = "ex-diff-hard";
    label = "Khó";
  }
  return <span className={"ex-badge " + className}>{label}</span>;
}

function ExercisesContent() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");

  const [openTopicId, setOpenTopicId] = useState<string>(EX_TOPICS[0].id);

  useEffect(() => {
    if (tabParam && EX_TOPICS.some(t => t.id === tabParam)) {
      setOpenTopicId(tabParam);
    }
  }, [tabParam]);

  const toggleTopic = (id: string) => {
    setOpenTopicId((prev) => (prev === id ? "" : id));
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 lg:px-6">
      {/* ── Page header ── */}
      <div className="mb-10 text-center sm:text-left">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emeraldBrand">
          Exercises
        </p>
        <h1 className="mt-2 text-4xl font-bold text-white">Bài tập thực hành</h1>
        <p className="mt-3 text-slate-400 max-w-2xl text-base leading-relaxed sm:mx-0 mx-auto">
          Danh sách các bài toán được tuyển chọn cẩn thận từ hệ thống{" "}
          <span className="font-semibold text-blue-400">VNOI</span> và{" "}
          <span className="font-semibold text-purple-400">CSES</span>. Mỗi chủ đề
          đều được phân bổ từ mức độ Cơ bản đến Nâng cao, giúp bạn rèn luyện tư
          duy thuật toán từng bước một.
        </p>
      </div>

      {/* ── Accordion List ── */}
      <div className="exercises-accordion">
        {EX_TOPICS.map((topic) => {
          const isOpen = openTopicId === topic.id;
          const Icon = topic.icon;

          return (
            <div
              key={topic.id}
              className={"ex-topic-card " + (isOpen ? "is-open" : "")}
            >
              {/* Accordion Header */}
              <button
                className="ex-topic-header"
                onClick={() => toggleTopic(topic.id)}
                aria-expanded={isOpen}
              >
                <div className="ex-topic-title-wrap">
                  <div className="ex-topic-icon">
                    <Icon size={20} className={topic.iconColor} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="ex-topic-title">
                      {topic.title}
                      <span className="ex-topic-count">
                        ({topic.exercises.length} bài)
                      </span>
                    </h2>
                  </div>
                </div>
                <ChevronDown size={20} className="ex-topic-toggle" />
              </button>

              {/* Accordion Content (Table) */}
              {isOpen && (
                <div className="ex-topic-content">
                  <div className="ex-table-wrap">
                    <table className="ex-table">
                      <thead>
                        <tr>
                          <th className="w-1/2">Tên bài toán</th>
                          <th className="w-1/6">Nền tảng</th>
                          <th className="w-1/6">Độ khó</th>
                          <th className="w-1/6 text-right">Thực hành</th>
                        </tr>
                      </thead>
                      <tbody>
                        {topic.exercises.map((ex) => (
                          <tr key={ex.id}>
                            <td>
                              <span className="ex-name">{ex.name}</span>
                            </td>
                            <td>
                              <BadgeSource source={ex.source} />
                            </td>
                            <td>
                              <BadgeDifficulty difficulty={ex.difficulty} />
                            </td>
                            <td className="text-right">
                              <a
                                href={ex.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ex-action-btn"
                              >
                                Giải bài
                                <ExternalLink size={12} className="ex-action-icon" />
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}

export default function ExercisesPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-400">Đang tải...</div>}>
      <ExercisesContent />
    </Suspense>
  );
}
