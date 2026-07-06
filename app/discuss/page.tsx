import { CommentThread } from "@/components/comment-thread";
import {
  MessageSquare,
  Users,
  Zap,
  BookOpen,
  TrendingUp,
} from "lucide-react";

/* ── static topic pins for visual richness ── */
const pinnedTopics = [
  {
    icon: TrendingUp,
    label: "Hot",
    title: "So sánh Dijkstra vs Bellman-Ford: Khi nào nên dùng cái nào?",
    replies: 24,
    color: "text-orange-400",
    bg: "bg-orange-400/10",
  },
  {
    icon: BookOpen,
    label: "Hỏi đáp",
    title: "Tại sao Segment Tree hiệu quả hơn Fenwick Tree trong một số trường hợp?",
    replies: 18,
    color: "text-sky-400",
    bg: "bg-sky-400/10",
  },
  {
    icon: Zap,
    label: "Mẹo hay",
    title: "Template BFS/DFS chuẩn để giải bài trên LeetCode / Codeforces",
    replies: 31,
    color: "text-emeraldBrand",
    bg: "bg-emeraldBrand/10",
  },
];

export default function DiscussPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 lg:px-6">
      {/* ── Page header ── */}
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emeraldBrand">
          Discuss
        </p>
        <h1 className="mt-2 text-4xl font-bold text-white">
          Diễn đàn thảo luận
        </h1>
        <p className="mt-3 max-w-2xl text-slate-400 leading-relaxed">
          Nơi sinh viên đặt câu hỏi, chia sẻ lời giải và trao đổi kinh nghiệm
          về Cấu trúc dữ liệu &amp; Giải thuật.
        </p>

        {/* stats bar */}
        <div className="mt-6 flex flex-wrap gap-4">
          {[
            { icon: MessageSquare, label: "Bài viết", value: "128" },
            { icon: Users, label: "Thành viên", value: "54" },
            { icon: Zap, label: "Hoạt động hôm nay", value: "12" },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2"
            >
              <Icon size={15} className="text-emeraldBrand" />
              <span className="text-sm text-slate-400">{label}</span>
              <span className="text-sm font-bold text-white">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Pinned / trending threads ── */}
      <section className="mb-10">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-slate-500">
          Chủ đề nổi bật
        </h2>
        <div className="flex flex-col gap-3">
          {pinnedTopics.map((t) => {
            const Icon = t.icon;
            return (
              <div
                key={t.title}
                className="group flex items-start gap-3 rounded-xl border border-white/08 bg-white/[0.03] px-4 py-3 transition hover:border-emeraldBrand/30 hover:bg-emeraldBrand/[0.04] cursor-pointer"
              >
                <span
                  className={`mt-0.5 inline-flex items-center gap-1 rounded-md ${t.bg} px-2 py-0.5 text-[11px] font-semibold ${t.color} shrink-0`}
                >
                  <Icon size={11} />
                  {t.label}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-200 group-hover:text-white transition">
                    {t.title}
                  </p>
                </div>
                <span className="shrink-0 text-xs text-slate-600">
                  {t.replies} phản hồi
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex-1 border-t border-white/08" />
        <span className="text-xs text-slate-600 tracking-widest uppercase">
          Thảo luận chung
        </span>
        <div className="flex-1 border-t border-white/08" />
      </div>

      {/* ── Threaded comment system ── */}
      <CommentThread storageKey="dsa_discuss_comments" />
    </main>
  );
}
