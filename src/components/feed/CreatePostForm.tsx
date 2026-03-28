"use client";

import React, { useState, useRef } from "react";
import { ImageIcon, Loader2, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/components/ui/ToastContext";
import Avatar from "@/components/ui/Avatar";

interface Post {
  id: string;
  content: string;
  authorId: string;
  author: {
    id: string;
    username: string;
    displayName: string;
    avatar: string;
  };
  likesCount: number;
  isLikedByMe: boolean;
  commentsCount: number;
  createdAt: string;
  imageUrl?: string;
}

interface CreatePostFormProps {
  onPostCreated: (post: Post) => void;
}

export default function CreatePostForm({ onPostCreated }: CreatePostFormProps) {
  const t = useTranslations("Feed");
  const { user } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
    setImageFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
    // Reset input so the same file can be re-selected after removal
    e.target.value = "";
  };

  const handleRemoveImage = () => {
    if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
    setImageFile(null);
    setImagePreviewUrl(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      showToast(t("contentRequired"), "error");
      return;
    }
    setSubmitting(true);
    
    // Mock post creation
    setTimeout(() => {
      const newPost: Post = {
        id: `post-${Date.now()}`,
        content: content.trim(),
        authorId: user?.id || 'current-user',
        author: {
          id: user?.id || 'current-user',
          username: user?.username || 'current_user',
          displayName: user?.displayName || 'Current User',
          avatar: user?.avatar || '',
        },
        likesCount: 0,
        isLikedByMe: false,
        commentsCount: 0,
        createdAt: new Date().toISOString(),
        ...(imagePreviewUrl ? { imageUrl: imagePreviewUrl } : {}),
      };
      
      onPostCreated(newPost);
      setContent("");
      handleRemoveImage();
      setSubmitting(false);
      showToast(t("postCreated") || "Post created!", "success");
    }, 500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-black/30 backdrop-blur-xl border border-white/10 p-4 flex flex-col gap-3"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="flex items-start gap-3">
        <Avatar
          src={user?.avatar ?? undefined}
          alt={user?.username ?? "me"}
          size="md"
        />
        <textarea
          className="flex-1 bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-emerald-500/50 focus:outline-none rounded-xl px-4 py-3 resize-none text-sm leading-relaxed"
          rows={3}
          placeholder={t("whatsOnYourMind")}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={2000}
          disabled={submitting}
        />
      </div>

      {imagePreviewUrl && (
        <div className="ml-13 relative inline-block">
          <img
            src={imagePreviewUrl}
            alt="preview"
            className="h-24 w-auto rounded-xl object-cover border border-white/10"
          />
          <button
            type="button"
            onClick={handleRemoveImage}
            className="absolute -top-2 -right-2 bg-black/60 rounded-full p-0.5 text-white/60 hover:text-white transition-colors"
            disabled={submitting}
          >
            <X size={14} />
          </button>
        </div>
      )}

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 text-white/40 hover:text-emerald-400 text-sm transition-colors"
          disabled={submitting}
        >
          <ImageIcon size={16} />
        </button>
        <div className="flex items-center gap-3">
          <span className="text-white/20 text-xs">{content.length}/2000</span>
          <button
            type="submit"
            disabled={submitting || !content.trim()}
            className="px-5 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {submitting && <Loader2 size={14} className="animate-spin" />}
            {uploadingImage
              ? t("uploadingImage")
              : submitting
              ? t("posting")
              : t("post")}
          </button>
        </div>
      </div>
    </form>
  );
}
