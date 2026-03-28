"use client";

import { useAuth } from "@/lib/auth-context";
import UserCard from "@/components/ui/UserCard";
import UserInfoLine from "@/components/microComponents/UserInfoLine";
import { useTranslations } from 'next-intl';

export default function ProfilePage() {
  const t = useTranslations('Profile');
  const c = useTranslations('Common');
  const { user, isInitialized } = useAuth();

  if (!isInitialized) return <div className="text-white/40 text-center mt-20">{c('loading')}</div>;
  if (!user)          return <div className="text-white/40 text-center mt-20">{t('notLoggedIn')}</div>;

  const ns = c('notSet');
  const statusDisplay = user.onlineStatus === "online" ? c('online') : c('offline');

  return (
    <div className="w-full max-w-2xl">
      <UserCard
        AvatarUrl={user.avatar || "/avatars/default.jpg"}
        isUserProfile={true}
        title={user.username}
        subtitle={user.displayName || user.username}
      >
        <div className="flex flex-col gap-4 px-4 mb-10">
          <UserInfoLine title={t('fullName')}    value={user.displayName  || ns} />
          <UserInfoLine title={t('email')}       value={user.email} />
          <UserInfoLine title={t('city')}        value={user.location     || ns} />
          <UserInfoLine title={t('dateOfBirth')} value={user.dateOfBirth  || ns} />
          <UserInfoLine title={t('gender')}      value={user.gender       || ns} />
          <UserInfoLine title={t('status')}      value={user.bio          || ns} />
          <UserInfoLine title={t('visibility')}  value={statusDisplay} />
        </div>
      </UserCard>
    </div>
  );
}

