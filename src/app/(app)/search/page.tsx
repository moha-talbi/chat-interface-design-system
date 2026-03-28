"use client";

import { useState } from "react";
import CardOverlay from "@/components/ui/CardOverlay";
import SearchBare from "@/components/features/SearchBare";
import Avatar from "@/components/ui/Avatar";
import { useTranslations } from 'next-intl';

interface SelectedUser {
  id: string;
  username: string;
  displayName?: string | null;
  avatar?: string | null;
  bio?: string | null;
  onlineStatus?: string;
  location?: string | null;
  dateOfBirth?: string | null;
  gender?: string | null;
}

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
};

export default function SearchPage() {
  const t = useTranslations('Search');
  const c = useTranslations('Common');
  const [selectedUser, setSelectedUser] = useState<SelectedUser | null>(null);

  return (
    <>
      {selectedUser && (
        <CardOverlay onClose={() => setSelectedUser(null)}>
          <div className="p-8 flex flex-col gap-4">
            {/* Avatar + name */}
            <div className="flex flex-col items-center gap-2">
              <Avatar
                src={selectedUser.avatar ?? ''}
                alt={selectedUser.username}
                size="xl"
                isBordered
                color="default"
              />
              <p className="font-[Orbitron] text-emerald-300 tracking-widest text-sm">
                @{selectedUser.username}
              </p>
              {selectedUser.displayName && (
                <p className="text-white/70 text-sm">{selectedUser.displayName}</p>
              )}
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                selectedUser.onlineStatus === "online"
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "bg-white/10 text-white/40"
              }`}>
                {selectedUser.onlineStatus === "online" ? `🟢 ${c('online')}` : `⚫ ${c('offline')}`}
              </span>
            </div>

            {/* Profile fields — only render if value exists */}
            {(selectedUser.bio || selectedUser.location || selectedUser.dateOfBirth || selectedUser.gender) && (
              <div className="flex flex-col gap-2 border-t border-white/10 pt-4">
                {selectedUser.bio && (
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-xs uppercase tracking-widest text-emerald-400 shrink-0">{t('bio')}</span>
                    <span className="text-xs text-white/60 text-right">{selectedUser.bio}</span>
                  </div>
                )}
                {selectedUser.location && (
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-xs uppercase tracking-widest text-emerald-400 shrink-0">{t('city')}</span>
                    <span className="text-xs text-white/60">{selectedUser.location}</span>
                  </div>
                )}
                {selectedUser.dateOfBirth && (
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-xs uppercase tracking-widest text-emerald-400 shrink-0">{t('dateOfBirth')}</span>
                    <span className="text-xs text-white/60">{formatDate(selectedUser.dateOfBirth)}</span>
                  </div>
                )}
                {selectedUser.gender && (
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-xs uppercase tracking-widest text-emerald-400 shrink-0">{t('gender')}</span>
                    <span className="text-xs text-white/60 capitalize">{selectedUser.gender}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </CardOverlay>
      )}

      <div className="glass-card w-full max-w-2xl p-6">
        <SearchBare onProfileOpen={(u) => setSelectedUser(u)} />
      </div>
    </>
  );
}
