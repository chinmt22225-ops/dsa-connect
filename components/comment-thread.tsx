"use client";

import { useEffect, useRef, useState } from "react";
import {
  MessageSquare,
  Send,
  CornerDownRight,
  ChevronDown,
  ChevronUp,
  LogIn,
  Trash2,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { useAuth } from "@/lib/use-auth";

/* ══════════════════════════════════════════════
   TYPES
══════════════════════════════════════════════ */
export type Reply = {
  id: string;
  authorId: string;
  authorName: string;
  body: string;
  createdAt: string;
  likes: number;
  dislikes: number;
  likedBy: string[];    // array of user IDs
  dislikedBy: string[]; // array of user IDs
};

export type Comment = {
  id: string;
  authorId: string;
  authorName: string;
  body: string;
  createdAt: string;
  likes: number;
  dislikes: number;
  likedBy: string[];
  dislikedBy: string[];
  replies: Reply[];
};

/* ══════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════ */
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

function relativeTime(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 10) return "Vừa xong";
  if (diff < 60) return `${diff} giây trước`;
  if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} giờ trước`;
  if (diff < 86400 * 30) return `${Math.floor(diff / 86400)} ngày trước`;
  return new Date(iso).toLocaleDateString("vi-VN");
}

/* Backward-compat: fill in missing fields from older stored data */
function sanitizeReply(r: unknown): Reply {
  const x = r as Record<string, unknown>;
  return {
    id:          String(x.id ?? uid()),
    authorId:    String(x.authorId ?? ""),
    authorName:  String(x.authorName ?? ""),
    body:        String(x.body ?? ""),
    createdAt:   String(x.createdAt ?? new Date().toISOString()),
    likes:       Number(x.likes ?? 0),
    dislikes:    Number(x.dislikes ?? 0),
    likedBy:     Array.isArray(x.likedBy)    ? (x.likedBy as string[])    : [],
    dislikedBy:  Array.isArray(x.dislikedBy) ? (x.dislikedBy as string[]) : [],
  };
}

function sanitizeComment(c: unknown): Comment {
  const x = c as Record<string, unknown>;
  return {
    id:          String(x.id ?? uid()),
    authorId:    String(x.authorId ?? ""),
    authorName:  String(x.authorName ?? ""),
    body:        String(x.body ?? ""),
    createdAt:   String(x.createdAt ?? new Date().toISOString()),
    likes:       Number(x.likes ?? 0),
    dislikes:    Number(x.dislikes ?? 0),
    likedBy:     Array.isArray(x.likedBy)    ? (x.likedBy as string[])    : [],
    dislikedBy:  Array.isArray(x.dislikedBy) ? (x.dislikedBy as string[]) : [],
    replies:     Array.isArray(x.replies)    ? (x.replies as unknown[]).map(sanitizeReply) : [],
  };
}

/* Generic vote toggle — works for Comment and Reply alike */
function applyVote<T extends {
  likes: number; dislikes: number;
  likedBy: string[]; dislikedBy: string[];
}>(item: T, userId: string, vote: "like" | "dislike"): T {
  const liked    = item.likedBy.includes(userId);
  const disliked = item.dislikedBy.includes(userId);

  if (vote === "like") {
    if (liked) {
      // un-like
      return { ...item, likes: item.likes - 1, likedBy: item.likedBy.filter(id => id !== userId) };
    }
    // like (cancel dislike if active)
    return {
      ...item,
      likes:      item.likes + 1,
      likedBy:    [...item.likedBy, userId],
      dislikes:   disliked ? item.dislikes - 1 : item.dislikes,
      dislikedBy: disliked ? item.dislikedBy.filter(id => id !== userId) : item.dislikedBy,
    };
  } else {
    if (disliked) {
      // un-dislike
      return { ...item, dislikes: item.dislikes - 1, dislikedBy: item.dislikedBy.filter(id => id !== userId) };
    }
    // dislike (cancel like if active)
    return {
      ...item,
      dislikes:   item.dislikes + 1,
      dislikedBy: [...item.dislikedBy, userId],
      likes:      liked ? item.likes - 1 : item.likes,
      likedBy:    liked ? item.likedBy.filter(id => id !== userId) : item.likedBy,
    };
  }
}

/* ══════════════════════════════════════════════
   AVATAR
══════════════════════════════════════════════ */
function Avatar({ name }: { name: string }) {
  const initials = name.split(" ").map(w => w[0]).slice(-2).join("").toUpperCase();
  const hue = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;
  return (
    <div
      className="comment-avatar"
      style={{ background: `hsl(${hue},55%,38%)` }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

/* ══════════════════════════════════════════════
   VOTE BAR  (shared by Comment & Reply)
══════════════════════════════════════════════ */
function VoteBar({
  likes,
  dislikes,
  likedBy,
  dislikedBy,
  userId,
  onVote,
}: {
  likes: number;
  dislikes: number;
  likedBy: string[];
  dislikedBy: string[];
  userId: string | null;
  onVote: (vote: "like" | "dislike") => void;
}) {
  const isLiked    = userId ? likedBy.includes(userId)    : false;
  const isDisliked = userId ? dislikedBy.includes(userId) : false;

  return (
    <div className="vote-bar">
      <button
        type="button"
        disabled={!userId}
        onClick={() => onVote("like")}
        className={`vote-btn${isLiked ? " vote-btn-like-active" : ""}`}
        title={userId ? "Thích" : "Đăng nhập để thích"}
      >
        <ThumbsUp size={13} />
        {likes > 0 && <span className="vote-count">{likes}</span>}
      </button>

      <button
        type="button"
        disabled={!userId}
        onClick={() => onVote("dislike")}
        className={`vote-btn${isDisliked ? " vote-btn-dislike-active" : ""}`}
        title={userId ? "Không thích" : "Đăng nhập để phản ứng"}
      >
        <ThumbsDown size={13} />
        {dislikes > 0 && <span className="vote-count">{dislikes}</span>}
      </button>
    </div>
  );
}

/* ══════════════════════════════════════════════
   REPLY ITEM
══════════════════════════════════════════════ */
function ReplyItem({
  reply,
  userId,
  onDelete,
  onVote,
}: {
  reply: Reply;
  userId: string | null;
  onDelete: (replyId: string) => void;
  onVote: (replyId: string, vote: "like" | "dislike") => void;
}) {
  const isOwner = userId === reply.authorId;

  return (
    <div className="reply-item">
      <div className="reply-thread-line" aria-hidden="true" />
      <div className="reply-body-wrap">
        {/* header */}
        <div className="comment-header">
          <Avatar name={reply.authorName} />
          <div className="flex-1">
            <span className="comment-author">{reply.authorName}</span>
            <span className="comment-time">{relativeTime(reply.createdAt)}</span>
          </div>
          {isOwner && (
            <button
              type="button"
              onClick={() => onDelete(reply.id)}
              className="btn-delete"
              title="Xóa phản hồi này"
              aria-label="Xóa phản hồi"
            >
              <Trash2 size={13} />
            </button>
          )}
        </div>

        {/* body */}
        <p className="comment-text">{reply.body}</p>

        {/* vote bar */}
        <div className="reply-action-row">
          <VoteBar
            likes={reply.likes}
            dislikes={reply.dislikes}
            likedBy={reply.likedBy}
            dislikedBy={reply.dislikedBy}
            userId={userId}
            onVote={(v) => onVote(reply.id, v)}
          />
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   REPLY FORM
══════════════════════════════════════════════ */
function ReplyForm({
  onSubmit,
  onCancel,
}: {
  onSubmit: (text: string) => void;
  onCancel: () => void;
}) {
  const [text, setText] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { ref.current?.focus(); }, []);

  function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    setText("");
  }

  return (
    <form className="reply-form" onSubmit={handleSubmit}>
      <div className="reply-form-inner">
        <textarea
          ref={ref}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nhập câu trả lời... (Enter để gửi, Shift+Enter xuống dòng)"
          rows={2}
          maxLength={2000}
          className="comment-textarea reply-textarea"
          onKeyDown={(e) => {
            // Enter alone → submit  |  Shift+Enter → newline (default)
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
        />
        <div className="comment-form-actions">
          <button type="button" onClick={onCancel} className="btn-cancel">
            Huỷ
          </button>
          <button
            type="submit"
            disabled={!text.trim()}
            className="btn-send btn-send-sm"
          >
            <Send size={13} />
            Gửi
          </button>
        </div>
      </div>
    </form>
  );
}

/* ══════════════════════════════════════════════
   COMMENT ITEM
══════════════════════════════════════════════ */
function CommentItem({
  comment,
  user,
  onReply,
  onDeleteComment,
  onDeleteReply,
  onVoteComment,
  onVoteReply,
}: {
  comment: Comment;
  user: { id: string; name: string } | null;
  onReply: (commentId: string, text: string) => void;
  onDeleteComment: (commentId: string) => void;
  onDeleteReply: (commentId: string, replyId: string) => void;
  onVoteComment: (commentId: string, vote: "like" | "dislike") => void;
  onVoteReply: (commentId: string, replyId: string, vote: "like" | "dislike") => void;
}) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [showReplies,   setShowReplies]   = useState(true);
  const replyCount = comment.replies.length;
  const isOwner    = user?.id === comment.authorId;

  function submitReply(text: string) {
    onReply(comment.id, text);
    setShowReplyForm(false);
    setShowReplies(true);
  }

  return (
    <div className="comment-item">
      {/* ── Main card ── */}
      <div className="comment-card">
        {/* header */}
        <div className="comment-header">
          <Avatar name={comment.authorName} />
          <div className="flex-1">
            <span className="comment-author">{comment.authorName}</span>
            <span className="comment-time">{relativeTime(comment.createdAt)}</span>
          </div>
          {/* delete — only shown to owner */}
          {isOwner && (
            <button
              type="button"
              onClick={() => onDeleteComment(comment.id)}
              className="btn-delete"
              title="Xóa bình luận (bao gồm tất cả phản hồi)"
              aria-label="Xóa bình luận"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>

        {/* body */}
        <p className="comment-text">{comment.body}</p>

        {/* action row */}
        <div className="comment-actions">
          {/* vote bar */}
          <VoteBar
            likes={comment.likes}
            dislikes={comment.dislikes}
            likedBy={comment.likedBy}
            dislikedBy={comment.dislikedBy}
            userId={user?.id ?? null}
            onVote={(v) => onVoteComment(comment.id, v)}
          />

          {/* separator */}
          <span className="action-sep" aria-hidden="true" />

          {/* reply button */}
          {user && (
            <button
              type="button"
              onClick={() => setShowReplyForm(v => !v)}
              className={`btn-action${showReplyForm ? " btn-action-active" : ""}`}
            >
              <CornerDownRight size={14} />
              Phản hồi
            </button>
          )}

          {/* toggle replies */}
          {replyCount > 0 && (
            <button
              type="button"
              onClick={() => setShowReplies(v => !v)}
              className="btn-action btn-action-muted"
            >
              {showReplies ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              {replyCount} phản hồi
            </button>
          )}
        </div>
      </div>

      {/* ── Inline reply form ── */}
      {showReplyForm && (
        <div className="reply-form-wrap">
          <ReplyForm
            onSubmit={submitReply}
            onCancel={() => setShowReplyForm(false)}
          />
        </div>
      )}

      {/* ── Replies thread ── */}
      {showReplies && replyCount > 0 && (
        <div className="replies-wrap">
          {comment.replies.map(r => (
            <ReplyItem
              key={r.id}
              reply={r}
              userId={user?.id ?? null}
              onDelete={(rid) => onDeleteReply(comment.id, rid)}
              onVote={(rid, v) => onVoteReply(comment.id, rid, v)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════
   MAIN EXPORT — CommentThread
══════════════════════════════════════════════ */
export function CommentThread({ storageKey }: { storageKey: string }) {
  const { user, isLoading } = useAuth();
  const [comments,  setComments]  = useState<Comment[]>([]);
  const [text,      setText]      = useState("");
  const [hydrated,  setHydrated]  = useState(false);

  /* ── Load & sanitize from localStorage ── */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown[];
        setComments(Array.isArray(parsed) ? parsed.map(sanitizeComment) : []);
      }
    } catch { /* ignore */ }
    setHydrated(true);
  }, [storageKey]);

  /* ── Persist on every change ── */
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(storageKey, JSON.stringify(comments));
  }, [comments, hydrated, storageKey]);

  /* ── Actions ── */
  function addComment(e?: React.FormEvent) {
    e?.preventDefault();
    if (!user || !text.trim()) return;
    const newComment: Comment = {
      id:          uid(),
      authorId:    user.id,
      authorName:  user.name,
      body:        text.trim(),
      createdAt:   new Date().toISOString(),
      likes:       0,
      dislikes:    0,
      likedBy:     [],
      dislikedBy:  [],
      replies:     [],
    };
    setComments(prev => [newComment, ...prev]);
    setText("");
  }

  function addReply(commentId: string, body: string) {
    if (!user) return;
    const reply: Reply = {
      id:          uid(),
      authorId:    user.id,
      authorName:  user.name,
      body,
      createdAt:   new Date().toISOString(),
      likes:       0,
      dislikes:    0,
      likedBy:     [],
      dislikedBy:  [],
    };
    setComments(prev =>
      prev.map(c => c.id === commentId ? { ...c, replies: [...c.replies, reply] } : c)
    );
  }

  function deleteComment(commentId: string) {
    // removes comment AND all its replies
    setComments(prev => prev.filter(c => c.id !== commentId));
  }

  function deleteReply(commentId: string, replyId: string) {
    setComments(prev =>
      prev.map(c =>
        c.id === commentId
          ? { ...c, replies: c.replies.filter(r => r.id !== replyId) }
          : c
      )
    );
  }

  function voteComment(commentId: string, vote: "like" | "dislike") {
    if (!user) return;
    setComments(prev =>
      prev.map(c => c.id === commentId ? applyVote(c, user.id, vote) : c)
    );
  }

  function voteReply(commentId: string, replyId: string, vote: "like" | "dislike") {
    if (!user) return;
    setComments(prev =>
      prev.map(c =>
        c.id === commentId
          ? {
              ...c,
              replies: c.replies.map(r =>
                r.id === replyId ? applyVote(r, user.id, vote) : r
              ),
            }
          : c
      )
    );
  }

  const commentCount = comments.reduce((acc, c) => acc + 1 + c.replies.length, 0);

  return (
    <section className="comment-section">
      {/* ── Section header ── */}
      <div className="comment-section-header">
        <MessageSquare size={20} className="text-emeraldBrand" aria-hidden />
        <h2 className="comment-section-title">
          Bình luận
          {commentCount > 0 && (
            <span className="comment-count-badge">{commentCount}</span>
          )}
        </h2>
      </div>

      {/* ── Compose / login prompt ── */}
      {isLoading ? (
        <div className="comment-skeleton" />
      ) : user ? (
        <form className="compose-form" onSubmit={addComment}>
          <Avatar name={user.name} />
          <div className="compose-inner">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Chia sẻ suy nghĩ của bạn... (Enter để gửi, Shift+Enter xuống dòng)"
              rows={3}
              maxLength={5000}
              className="comment-textarea"
              onKeyDown={(e) => {
                // Enter → submit  |  Shift+Enter → newline
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  addComment();
                }
              }}
            />
            <div className="comment-form-actions">
              <span className="char-count">{text.length}/5000</span>
              <button type="submit" disabled={!text.trim()} className="btn-send">
                <Send size={15} />
                Gửi bình luận
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="login-prompt">
          <LogIn size={18} className="text-emeraldBrand" aria-hidden />
          <p>
            <strong className="text-white">Vui lòng đăng nhập</strong> để bình
            luận và tham gia thảo luận.
          </p>
        </div>
      )}

      {/* ── Comment list ── */}
      {hydrated && (
        <div className="comment-list">
          {comments.length === 0 ? (
            <div className="comment-empty">
              <MessageSquare size={36} className="comment-empty-icon" />
              <p>Chưa có bình luận nào. Hãy là người đầu tiên!</p>
            </div>
          ) : (
            comments.map(c => (
              <CommentItem
                key={c.id}
                comment={c}
                user={user}
                onReply={addReply}
                onDeleteComment={deleteComment}
                onDeleteReply={deleteReply}
                onVoteComment={voteComment}
                onVoteReply={voteReply}
              />
            ))
          )}
        </div>
      )}
    </section>
  );
}
