"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import UserListItem from "@/components/ui/UserListItem";
import SearchInput from "@/components/ui/SearchInput";
import { friendships as mockFriendships, pendingRequests as mockPendingRequests, sentRequests as mockSentRequests } from "@/lib/mock-data";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/components/ui/ToastContext";
import { useNotifications } from "@/lib/notification-context";
import { sortUsers } from "@/lib/sort-users";
import { UserPlus, ChevronDown, ChevronUp } from "lucide-react";
import { useTranslations } from 'next-intl';

interface FriendshipDto {
  id: string;
  status: string;
  requester: { id: string; username: string; email: string; displayName: string | null; avatar: string | null; onlineStatus: string } | null;
  addressee: { id: string; username: string; email: string; displayName: string | null; avatar: string | null; onlineStatus: string } | null;
}

export default function FriendsPage() {
  const t = useTranslations('Friends');
  const c = useTranslations('Common');
  const { user } = useAuth();
  const router = useRouter();
  const { showToast } = useToast();
  const { addNotification } = useNotifications();

  const [friendships, setFriendships] = useState<FriendshipDto[]>(mockFriendships as any);
  const [pending, setPending] = useState<FriendshipDto[]>(mockPendingRequests as any);
  const [sent, setSent] = useState<FriendshipDto[]>(mockSentRequests as any);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("az");
  const [showPending, setShowPending] = useState(true);
  const [showSent, setShowSent] = useState(false);

  const handleRemove = (friendshipId: string, friendName: string) => {
    setFriendships((prev) => prev.filter((f) => f.id !== friendshipId));
    showToast(t('friendRemoved', { username: friendName }), "info");
  };

  const handleRespond = (id: string, status: "accepted" | "rejected", requesterUsername: string) => {
    setPending((prev) => prev.filter((r) => r.id !== id));
    if (status === "accepted") {
      showToast(t('friendAccepted', { username: requesterUsername }), "success");
      addNotification("friend_accepted", `You accepted @${requesterUsername}'s friend request.`);
    } else {
      showToast(t('friendRejected', { username: requesterUsername }), "info");
    }
  };

  const handleCancelRequest = (id: string, username: string) => {
    setSent((prev) => prev.filter((r) => r.id !== id));
    showToast(t('requestCancelled', { username }), "info");
  };

  // Resolve the other person in the friendship
  const getFriend = (f: FriendshipDto) =>
    f.requester?.id === user?.id ? f.addressee : f.requester;

  const filtered = sortUsers(
    friendships
      .map((f) => ({ f, friend: getFriend(f) }))
      .filter(({ friend }) =>
        friend &&
        (friend.username.toLowerCase().includes(search.toLowerCase()) ||
         (friend.displayName ?? "").toLowerCase().includes(search.toLowerCase()))
      )
      .map(({ f, friend }) => ({
        ...f,
        username: friend!.username,
        displayName: friend!.displayName,
        onlineStatus: friend!.onlineStatus,
      })),
    sort
  );

  return (
    <div className="w-full max-w-2xl flex flex-col gap-4">

      {/* ── Pending Requests accordion ── */}
      {pending.length > 0 && (
        <div className="glass-card p-4">
          <button
            className="flex items-center justify-between w-full text-left"
            onClick={() => setShowPending(!showPending)}
          >
            <div className="flex items-center gap-2">
              <UserPlus size={16} className="text-emerald-400" />
              <span className="text-sm font-[Orbitron] tracking-widest uppercase text-emerald-300">
                {t('incomingRequests')}
              </span>
              {pending.length > 0 && (
                <span className="bg-emerald-500 text-[#0d1a18] text-[9px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {pending.length}
                </span>
              )}
            </div>
            {showPending ? <ChevronUp size={16} className="text-white/40" /> : <ChevronDown size={16} className="text-white/40" />}
          </button>

          {showPending && (
            <div className="mt-4 flex flex-col gap-3">
              {pending.length === 0 ? (
                <p className="text-white/30 text-sm text-center py-2">{t('noPendingRequests')}</p>
              ) : (
                pending.map((r) => (
                  <div key={r.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-3">
                      <img
                        src={r.requester?.avatar || `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(r.requester?.username ?? 'user')}`}
                        alt={r.requester?.username}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-white text-sm font-medium">@{r.requester?.username}</p>
                        <p className="text-white/30 text-xs">{t('wantsToBeFriend')}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleRespond(r.id, "accepted", r.requester?.username ?? "")}
                        className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 text-emerald-300 text-xs font-[Orbitron] tracking-widest uppercase transition-colors"
                      >
                        {c('accept')}
                      </button>
                      <button
                        onClick={() => handleRespond(r.id, "rejected", r.requester?.username ?? "")}
                        className="px-3 py-1 rounded-lg bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 text-xs font-[Orbitron] tracking-widest uppercase transition-colors"
                      >
                        {c('reject')}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}

      {/* ── Sent Requests accordion ── */}
      {(sent.length > 0) && (
        <div className="glass-card p-4">
          <button
            className="flex items-center justify-between w-full text-left"
            onClick={() => setShowSent(!showSent)}
          >
            <div className="flex items-center gap-2">
              <UserPlus size={16} className="text-white/40" />
              <span className="text-sm font-[Orbitron] tracking-widest uppercase text-white/50">
                {t('sentRequests')}
              </span>
              <span className="bg-white/10 text-white/50 text-[9px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {sent.length}
              </span>
            </div>
            {showSent ? <ChevronUp size={16} className="text-white/40" /> : <ChevronDown size={16} className="text-white/40" />}
          </button>

          {showSent && (
            <div className="mt-4 flex flex-col gap-3">
              {sent.map((r) => {
                const addressee = r.addressee;
                return (
                  <div key={r.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-3">
                      <img
                        src={addressee?.avatar || `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(addressee?.username ?? 'user')}`}
                        alt={addressee?.username}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-white text-sm font-medium">@{addressee?.username}</p>
                        <p className="text-white/30 text-xs">{t('requestPending')}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCancelRequest(r.id, addressee?.username ?? "")}
                      className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400 text-white/40 text-xs font-[Orbitron] tracking-widest uppercase transition-colors"
                    >
                      {c('cancel')}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── Friends list ── */}
      <div className="glass-card p-6">
        <SearchInput
          value={search}
          onChange={setSearch}
          sortValue={sort}
          onSortChange={setSort}
          placeholder={t('searchFriends')}
        />

        <div className="mt-6 flex flex-col gap-2">
          {filtered.length === 0 ? (
            <div className="empty text-center py-10">{t('noFriendsFound')}</div>
          ) : (
            filtered.map((f) => {
              const friend = getFriend(f);
              if (!friend) return null;
              return (
                <UserListItem
                  key={f.id}
                  user={{
                    id: friend.id,
                    Avatar: friend.avatar ?? '',
                    Username: f.username,
                    FullName: f.displayName || f.username,
                    DateOfBirth: "",
                    Status: f.onlineStatus ?? 'offline',
                    Gender: "",
                    age: 0,
                    RelationshipStatue: "",
                    Location: "",
                  }}
                  menuItems={[
                    {
                      label: c('viewProfile'),
                      onClick: () => router.push(`/profile/${friend.username}`),
                    },
                    {
                      label: t('goToChat'),
                      onClick: () => router.push(`/chat/${friend.id}`),
                    },
                    {
                      label: t('removeFriend'),
                      onClick: () => handleRemove(f.id, friend.username),
                      isDanger: true,
                    },
                  ]}
                />
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}


