"use client";

import React, { useState, useCallback, useEffect } from "react";
import SearchInput from "@/components/ui/SearchInput";
import UserListItem from "@/components/ui/UserListItem";
import { users as mockUsers, friendships as mockFriendships, sentRequests as mockSentRequests, pendingRequests as mockPendingRequests } from "@/lib/mock-data";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/components/ui/ToastContext";
import { useTranslations } from 'next-intl';
import { sortUsers } from "@/lib/sort-users";

interface ApiUser {
  id: string;
  username: string;
  displayName?: string;
  avatar?: string;
  onlineStatus?: string;
}

interface SearchBareProps {
  onProfileOpen?: (user: any) => void;
}

type FriendshipDirection = "sent" | "received" | "friends";

interface FriendshipEntry {
  friendshipId: string;
  direction: FriendshipDirection;
}

export default function SearchBare({ onProfileOpen }: SearchBareProps) {
  const t = useTranslations('Search');
  const { user: me } = useAuth();
  const { showToast } = useToast();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("az");
  const [results, setResults] = useState<ApiUser[]>([]);
  const [friendshipMap, setFriendshipMap] = useState<Map<string, FriendshipEntry>>(new Map());

  useEffect(() => {
    if (!me?.id) return;
    
    const map = new Map<string, FriendshipEntry>();
    
    for (const f of mockFriendships as any) {
      const otherId = f.requester?.id === me.id ? f.addressee?.id : f.requester?.id;
      if (otherId) map.set(otherId, { friendshipId: f.id, direction: "friends" });
    }
    
    for (const f of mockSentRequests as any) {
      const otherId = f.addressee?.id;
      if (otherId) map.set(otherId, { friendshipId: f.id, direction: "sent" });
    }
    
    for (const f of mockPendingRequests as any) {
      const otherId = f.requester?.id;
      if (otherId) map.set(otherId, { friendshipId: f.id, direction: "received" });
    }
    
    setFriendshipMap(map);
  }, [me?.id]);

  const handleSearch = useCallback((q: string) => {
    setQuery(q);
    if (!q.trim()) { setResults([]); return; }
    
    const filtered = mockUsers.filter((u) => {
      if (u.id === me?.id) return false;
      const lowerQ = q.toLowerCase();
      return u.username.toLowerCase().includes(lowerQ) || 
             (u.displayName || '').toLowerCase().includes(lowerQ);
    });
    
    setResults(filtered as any);
  }, [me]);

  const sorted = sortUsers(results, sort);

  const handleAddFriend = (addresseeId: string, username: string) => {
    setFriendshipMap((prev) => {
      const next = new Map(prev);
      next.set(addresseeId, { friendshipId: `req-${Date.now()}`, direction: "sent" });
      return next;
    });
    showToast(t("friendRequestSent", { username }), "success");
  };

  const handleRespond = (
    friendshipId: string,
    otherUserId: string,
    status: "accepted" | "rejected",
  ) => {
    setFriendshipMap((prev) => {
      const next = new Map(prev);
      if (status === "accepted") {
        next.set(otherUserId, { friendshipId, direction: "friends" });
      } else {
        next.delete(otherUserId);
      }
      return next;
    });
  };

  const getMobileFriendshipItems = (u: ApiUser) => {
    const entry = friendshipMap.get(u.id);
    if (!entry) {
      return [{ label: t("addFriend"), onClick: () => handleAddFriend(u.id, u.username), mobileOnly: true as const }];
    }
    if (entry.direction === "received") {
      return [
        { label: t("accept"), onClick: () => handleRespond(entry.friendshipId, u.id, "accepted"), mobileOnly: true as const },
        { label: t("decline"), onClick: () => handleRespond(entry.friendshipId, u.id, "rejected"), isDanger: true, mobileOnly: true as const },
      ];
    }
    return [];
  };

  const renderAction = (u: ApiUser) => {
    const entry = friendshipMap.get(u.id);

    if (!entry) {
      return (
        <button
          onClick={() => handleAddFriend(u.id, u.username)}
          className="p-2 rounded-full bg-[rgb(var(--color-primary))] text-[#0d1a18] hover:scale-110 transition-transform shadow-[0_0_15px_rgba(52,211,153,0.4)]"
          title="Add Friend"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      );
    }

    if (entry.direction === "sent") {
      return (
        <span className="text-xs text-emerald-400 font-[Orbitron] tracking-widest">
          {t("sent")}
        </span>
      );
    }

    if (entry.direction === "friends") {
      return (
        <span className="text-xs text-white/40 font-[Orbitron] tracking-widest">
          Friends ✓
        </span>
      );
    }

    return (
      <div className="flex gap-1">
        <button
          onClick={() => handleRespond(entry.friendshipId, u.id, "accepted")}
          className="p-1.5 rounded-full bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors"
          title="Accept"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </button>
        <button
          onClick={() => handleRespond(entry.friendshipId, u.id, "rejected")}
          className="p-1.5 rounded-full bg-white/10 text-white/40 hover:bg-red-500/20 hover:text-red-400 transition-colors"
          title="Decline"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    );
  };

  return (
    <div className="w-full max-w-lg mx-auto p-6 flex flex-col gap-6">
      <SearchInput
        value={query}
        onChange={handleSearch}
        sortValue={sort}
        onSortChange={setSort}
        placeholder={t('findFriends')}
      />

      <div className="flex flex-col gap-1">
        <h3 className="text-xs font-bold text-white/30 uppercase tracking-widest mb-2 pl-2">
          {t('results', { count: sorted.length })}
        </h3>

        {sorted.length === 0 && query && (
          <div className="text-center py-10 text-white/20">{t('noUsersFound')}</div>
        )}

        {sorted.map((u) => (
          <UserListItem
            key={u.id}
            user={{
              id: u.id,
              Avatar: u.avatar || "/avatars/default.png",
              Username: u.username,
              FullName: u.displayName || u.username,
              DateOfBirth: "",
              Status: u.onlineStatus || "offline",
              Gender: "",
              age: 0,
              RelationshipStatue: "",
              Location: "",
            }}
            action={renderAction(u)}
            menuItems={[
              ...getMobileFriendshipItems(u),
              { label: t('viewProfile'), onClick: () => {
                onProfileOpen?.(u);
              }},
            ]}
          />
        ))}
      </div>
    </div>
  );
}
