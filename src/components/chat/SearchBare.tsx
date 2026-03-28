"use client";

import { Search } from "lucide-react";
import { useTranslations } from 'next-intl';

const SearchBare = () => {
    const t = useTranslations('Chat');
    return (
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input 
                type="text" 
                placeholder={t('searchFriends')}
                className="w-full bg-black/20 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-500/50 transition-colors"
            />
        </div>
    );
}

export default SearchBare;