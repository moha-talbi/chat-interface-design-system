"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { posts as mockPosts } from "@/lib/mock-data";
import { useAuth } from "@/lib/auth-context";
import CreatePostForm from "@/components/feed/CreatePostForm";
import PostCard from "@/components/feed/PostCard";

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
}

export default function HomePage() {
  const t = useTranslations("Feed");
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>(mockPosts as any);

  const handlePostCreated = (newPost: Post) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  const handleDelete = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleLikeToggle = (id: string, liked: boolean, newCount: number) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, isLikedByMe: liked, likesCount: newCount } : p,
      ),
    );
  };

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto w-full px-4 pb-16 flex flex-col gap-4">
      <h1 className="font-[Orbitron] tracking-widest text-emerald-400 text-sm pt-2">
        {t("title")}
      </h1>

      <CreatePostForm onPostCreated={handlePostCreated} />

      {posts.length === 0 ? (
        <p className="text-center text-white/30 text-sm py-16">{t("noPostsYet")}</p>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUserId={user.id}
            onDelete={handleDelete}
            onLikeToggle={handleLikeToggle}
          />
        ))
      )}
    </div>
  );
}
