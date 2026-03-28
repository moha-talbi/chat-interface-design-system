"use client";

import React, { useState } from "react";
import { Heart, MessageSquare, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useToast } from "@/components/ui/ToastContext";
import Avatar from "@/components/ui/Avatar";
import CommentSection from "./CommentSection";

interface Post {
  id: string;
  content: string;
  authorId: string;
  author: {
    id: string;
    username: string;
    displayName: string;
    avatar: string;
    avatarUrl?: string;
  };
  likesCount: number;
  isLikedByMe: boolean;
  commentsCount: number;
  createdAt: string;
  imageUrl?: string;
}

function formatTimeAgo(dateStr: string): string {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

interface PostCardProps {
  post: Post;
  currentUserId: string;
  onDelete: (id: string) => void;
  onLikeToggle: (id: string, liked: boolean, newCount: number) => void;
}

export default function PostCard({ post, currentUserId, onDelete, onLikeToggle }: PostCardProps) {
  const t = useTranslations("Feed");
  const { showToast } = useToast();
  const [liked, setLiked] = useState(post.isLikedByMe);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [liking, setLiking] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleLike = () => {
    if (liking) return;
    setLiking(true);
    const newLiked = !liked;
    const newCount = newLiked ? likesCount + 1 : Math.max(0, likesCount - 1);
    setLiked(newLiked);
    setLikesCount(newCount);
    onLikeToggle(post.id, newLiked, newCount);
    setLiking(false);
  };

  const handleDelete = () => {
    if (deleting) return;
    setDeleting(true);
    onDelete(post.id);
  };

  const isOwner = currentUserId === post.author.id;

  return (
    <article className="rounded-2xl bg-black/30 backdrop-blur-xl border border-white/10 p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <Avatar
            src={post.author.avatarUrl ?? undefined}
            alt={post.author.username}
            size="md"
          />
          <div className="min-w-0">
            <p className="text-white/90 text-sm font-medium truncate">
              {post.author.displayName ?? post.author.username}
            </p>
            <p className="text-white/30 text-xs">
              @{post.author.username} · {formatTimeAgo(post.createdAt)}
            </p>
          </div>
        </div>
        {isOwner && (
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="text-white/20 hover:text-red-400 transition-colors disabled:opacity-30 flex-shrink-0 mt-0.5"
            title={t("deletePost")}
          >
            <Trash2 size={15} />
          </button>
        )}
      </div>

      <p className="text-white/80 text-sm leading-relaxed whitespace-pre-wrap break-words">
        {post.content}
      </p>

      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt=""
          className="rounded-xl w-full max-h-80 object-cover border border-white/10"
          loading="lazy"
        />
      )}

      <div className="flex items-center gap-4 pt-1">
        <button
          onClick={handleLike}
          disabled={liking}
          className={`flex items-center gap-1.5 text-sm transition-colors ${
            liked ? "text-red-400" : "text-white/40 hover:text-red-400"
          }`}
        >
          <Heart
            size={16}
            className={liked ? "fill-red-400" : ""}
          />
          <span>{likesCount}</span>
        </button>

        <button
          onClick={() => setShowComments((v) => !v)}
          className={`flex items-center gap-1.5 text-sm transition-colors ${
            showComments ? "text-emerald-400" : "text-white/40 hover:text-emerald-400"
          }`}
        >
          <MessageSquare size={16} />
          <span>{post.commentsCount}</span>
        </button>
      </div>

      {showComments && <CommentSection postId={post.id} />}
    </article>
  );
}
