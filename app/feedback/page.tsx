import { CommentThread } from "@/components/comment-thread";
import {
  Lightbulb,
  Bug,
  Star,
  HelpCircle,
  MessageSquarePlus,
} from "lucide-react";

/* ── Category chips ── */
const categories = [
  { icon: Bug,               label: "Báo lỗi",        color: "text-rose-400",    bg: "bg-rose-400/10" },
  { icon: Lightbulb,         label: "Đề xuất tính năng", color: "text-amber-400",  bg: "bg-amber-400/10" },
  { icon: Star,              label: "Đánh giá",        color: "text-yellow-400",  bg: "bg-yellow-400/10" },
  { icon: HelpCircle,        label: "Câu hỏi",         color: "text-sky-400",     bg: "bg-sky-400/10" },
  { icon: MessageSquarePlus, label: "Khác",             color: "text-slate-400",   bg: "bg-slate-400/10" },
];

/* ── FAQ items ── */
const faqs = [
  {
    q: "Làm thế nào để báo cáo lỗi?",
    a: "Nhấn \"Phản hồi\" bên dưới và mô tả chi tiết lỗi bạn gặp phải, bao gồm các bước tái hiện.",
  },
  {
    q: "Bao lâu thì nhóm phát triển phản hồi?",
    a: "Chúng tôi cố gắng phản hồi trong vòng 24–48 giờ làm việc.",
  },
  {
    q: "Tôi có thể đề xuất bài tập mới không?",
    a: "Có! Hãy để lại góp ý chi tiết và chúng tôi sẽ xem xét đưa vào lộ trình phát triển.",
  },
];

export default function FeedbackPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 lg:px-6">
      {/* ── Page header ── */}
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emeraldBrand">
          Feedback
        </p>
        <h1 className="mt-2 text-4xl font-bold text-white">
          Góp ý &amp; Hỗ trợ
        </h1>
        <p className="mt-3 max-w-2xl text-slate-400 leading-relaxed">
          Chia sẻ ý kiến, báo lỗi hoặc đề xuất tính năng mới để giúp DSA Connect
          ngày càng hoàn thiện hơn.
        </p>
      </div>

      {/* ── Category chips ── */}
      <section className="mb-10">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-slate-500">
          Loại góp ý
        </h2>
        <div className="flex flex-wrap gap-2">
          {categories.map(({ icon: Icon, label, color, bg }) => (
            <span
              key={label}
              className={`inline-flex items-center gap-1.5 rounded-full ${bg} px-3 py-1.5 text-sm font-medium ${color} border border-white/[0.06] cursor-default select-none`}
            >
              <Icon size={13} />
              {label}
            </span>
          ))}
        </div>
      </section>

      {/* ── FAQ accordion-style ── */}
      <section className="mb-10">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-slate-500">
          Câu hỏi thường gặp
        </h2>
        <div className="flex flex-col gap-3">
          {faqs.map(({ q, a }) => (
            <details
              key={q}
              className="group rounded-xl border border-white/08 bg-white/[0.03] px-5 py-4 transition open:border-emeraldBrand/25 open:bg-emeraldBrand/[0.03]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-slate-200 group-open:text-white">
                {q}
                <span className="text-slate-600 group-open:text-emeraldBrand transition-transform group-open:rotate-180 shrink-0">
                  ▾
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 border-t border-white/06 pt-3">
                {a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex-1 border-t border-white/08" />
        <span className="text-xs text-slate-600 tracking-widest uppercase">
          Gửi góp ý
        </span>
        <div className="flex-1 border-t border-white/08" />
      </div>

      {/* ── Threaded comment system ── */}
      <CommentThread storageKey="dsa_feedback_comments" />
    </main>
  );
}
