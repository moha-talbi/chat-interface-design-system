"use client";

import { useState } from "react";
import { useNotifications } from "@/lib/notification-context";
import { useToast } from "@/components/ui/ToastContext";
import { Bell, UserPlus, Trash2, CheckCheck } from "lucide-react";
import { useTranslations } from 'next-intl';

const TYPE_ICON: Record<string, string> = {
    friend_request:  "👋",
    friend_accepted: "🎉",
    friend_rejected: "❌",
    friend_removed:  "👋",
    info:            "ℹ️",
};

export default function NotificationPage() {
    const t = useTranslations('Notifications');
    const c = useTranslations('Common');
    const [tab, setTab] = useState<"notifications" | "requests">("notifications");

    const {
        notifications,
        pendingRequests,
        pendingRequestCount,
        unreadCount,
        markAllRead,
        removeNotification,
        clearAll,
        removePendingRequest,
    } = useNotifications();

    const { showToast } = useToast();

    const handleRespond = (id: string, status: "accepted" | "rejected", requesterUsername: string) => {
        removePendingRequest(id);
        if (status === "accepted") {
            showToast(t('friendRequestAccepted', { username: requesterUsername }), "success");
        } else {
            showToast(t('friendRequestRejected', { username: requesterUsername }), "info");
        }
    };

    return (
    <div className="glass-card w-full max-w-lg p-6">

        {/* ── Tab bar ── */}
        <div className="flex gap-2 mb-6">
        <button
            onClick={() => setTab("notifications")}
            className={`flex items-center gap-2 flex-1 justify-center py-2 rounded-xl text-xs font-[Orbitron] tracking-widest uppercase transition-colors border ${
            tab === "notifications"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                : "bg-white/5 border-white/10 text-white/40 hover:text-white/70"
            }`}
        >
            <Bell size={14} />
            {t('notifications')}
            {unreadCount > 0 && (
            <span className="bg-emerald-500 text-[#0d1a18] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {unreadCount > 9 ? "9+" : unreadCount}
            </span>
            )}
        </button>

        <button
            onClick={() => setTab("requests")}
            className={`flex items-center gap-2 flex-1 justify-center py-2 rounded-xl text-xs font-[Orbitron] tracking-widest uppercase transition-colors border ${
            tab === "requests"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                : "bg-white/5 border-white/10 text-white/40 hover:text-white/70"
            }`}
        >
            <UserPlus size={14} />
            {t('requests')}
            {pendingRequestCount > 0 && (
            <span className="bg-emerald-500 text-[#0d1a18] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {pendingRequestCount > 9 ? "9+" : pendingRequestCount}
            </span>
            )}
        </button>
        </div>

        {/* ── Notifications tab ── */}
        {tab === "notifications" && (
        <div className="flex flex-col gap-3">
            {notifications.length > 0 && (
            <div className="flex justify-end gap-2 mb-1">
                <button
                onClick={markAllRead}
                className="flex items-center gap-1 text-xs text-white/40 hover:text-emerald-400 transition-colors"
                >
                <CheckCheck size={13} /> {t('markAllRead')}
                </button>
                <button
                onClick={clearAll}
                className="flex items-center gap-1 text-xs text-white/40 hover:text-red-400 transition-colors"
                >
                <Trash2 size={13} /> {t('clearAll')}
                </button>
            </div>
            )}

            {notifications.length === 0 ? (
            <div className="empty text-center py-10">{t('noNotifications')}</div>
            ) : (
            notifications.map((n) => (
                <div
                key={n.id}
                className={`rounded-xl border p-4 flex items-start justify-between gap-3 transition-colors ${
                    n.isRead
                    ? "bg-black/20 border-white/5"
                    : "bg-emerald-500/5 border-emerald-500/20"
                }`}
                >
                <div className="flex items-start gap-3">
                    <span className="text-lg leading-none mt-0.5">{TYPE_ICON[n.type] ?? "🔔"}</span>
                    <div className="flex flex-col gap-1">
                    <p className="text-sm text-white/80">{n.message}</p>
                    <p className="text-xs text-white/30">
                        {new Date(n.createdAt).toLocaleString()}
                    </p>
                    </div>
                </div>
                <button
                    onClick={() => removeNotification(n.id)}
                    className="text-white/20 hover:text-red-400 transition-colors mt-0.5 shrink-0"
                >
                    ×
                </button>
                </div>
            ))
            )}
        </div>
        )}

        {/* ── Friend Requests tab ── */}
        {tab === "requests" && (
        <div className="flex flex-col gap-4">
            {pendingRequests.length === 0 ? (
            <div className="empty text-center py-10">{t('noPendingRequests')}</div>
            ) : (
            pendingRequests.map((r) => (
                <div
                key={r.id}
                className="rounded-xl bg-black/30 border border-white/10 p-4 flex flex-col gap-3"
                >
                <div className="flex items-center gap-3">
                    <img
                        src={r.requester?.avatar || `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(r.requester?.username ?? 'user')}`}
                        alt={r.requester?.username}
                        className="w-9 h-9 rounded-full object-cover"
                    />
                    <div>
                    <p className="text-white font-medium text-sm">@{r.requester?.username}</p>
                    <p className="text-white/40 text-xs">{t('sentFriendRequest')}</p>
                    </div>
                </div>
                <div className="flex gap-2 justify-end">
                    <button
                    className="text-sm px-4 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 text-emerald-300 transition-colors font-[Orbitron] tracking-widest uppercase text-xs"
                    onClick={() => handleRespond(r.id, "accepted", r.requester?.username ?? "")}
                    >
                    {c('accept')}
                    </button>
                    <button
                    className="text-sm px-4 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 transition-colors font-[Orbitron] tracking-widest uppercase text-xs"
                    onClick={() => handleRespond(r.id, "rejected", r.requester?.username ?? "")}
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
    );
}

