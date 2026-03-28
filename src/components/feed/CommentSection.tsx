"use client";

import React, { useState } from "react";
import { Send, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/components/ui/ToastContext";
import Avatar from "@/components/ui/Avatar";

interface Comment {
  id: string;
  content: string;
  author: {
    id: string;
    username: string;
    displayName?: string | null;
    avatarUrl?: string | null;
  };
  createdAt: string;
}

function formatTimeAgo(dateStr: string): string {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

interface CommentSectionProps {
  postId: string;
}

export default function CommentSection({ postId }: CommentSectionProps) {
  const t = useTranslations("Feed");
  const { user } = useAuth();
  const { showToast } = useToast();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setSubmitting(true);
    
    // Mock comment creation
    setTimeout(() => {
      const comment: Comment = {
        id: `comment-${Date.now()}`,
        content: newComment.trim(),
        author: {
          id: user?.id || 'current-user',
          username: user?.username || 'current_user',
          displayName: user?.displayName || 'Current User',
          avatarUrl: user?.avatar || null,
        },
        createdAt: new Date().toISOString(),
      };
      
      setComments((prev) => [...prev, comment]);
      setNewComment("");
      setSubmitting(false);
    }, 300);
  };

  const handleDelete = (commentId: string) => {
    setComments((prev) => prev.filter((c) => c.id !== commentId));
  };

  return (
    <div className="flex flex-col gap-3 pt-3 border-t border-white/10">
      {comments.length === 0 ? (
        <p className="text-white/20 text-xs text-center py-2">{t("noComments") || "No comments yet"}</p>
      ) : (
        comments.map((c) => (
          <div key={c.id} className="flex items-start gap-2 group">
            <Avatar src={c.author.avatarUrl ?? undefined} alt={c.author.username} size="sm" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-white/80 text-xs font-medium">
                  {c.author.displayName ?? c.author.username}
                </span>
                <span className="text-white/25 text-xs">{formatTimeAgo(c.createdAt)}</span>
              </div>
              <p className="text-white/60 text-sm mt-0.5 break-words">{c.content}</p>
            </div>
            {user?.id === c.author.id && (
              <button
                onClick={() => handleDelete(c.id)}
                className="opacity-0 group-hover:opacity-100 text-white/30 hover:text-red-400 transition-all"
                title={t("deleteComment")}
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>
        ))
      )}

      <form onSubmit={handleSend} className="flex items-center gap-2 mt-1">
        <Avatar src={user?.avatar ?? undefined} alt={user?.username ?? "me"} size="sm" />
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder={t("addComment")}
          maxLength={1000}
          disabled={submitting}
          className="flex-1 bg-white/5 border border-white/10 text-white placeholder:text-white/25 focus:border-emerald-500/50 focus:outline-none rounded-xl px-3 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={submitting}
          className="text-emerald-400 hover:text-emerald-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
