"use client";

import { useTranslations } from 'next-intl';

export default function ChatIndexPage() {
    const t = useTranslations('Chat');
    return (
        <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
            <p className="text-4xl">💬</p>
            <p className="text-white/50 text-sm font-[Orbitron] tracking-widest uppercase">
                {t('selectFriend')}
            </p>
            <p className="text-white/20 text-xs">
                {t('conversationsHere')}
            </p>
        </div>
    );
}
