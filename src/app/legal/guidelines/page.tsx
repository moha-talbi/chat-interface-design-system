"use client";

import Link from "next/link";
import { useTranslations } from 'next-intl';

export default function GuidelinesPage() {
  const t = useTranslations('Legal');
  const g = useTranslations('Legal.guidelines');
  const c = useTranslations('Common');
  return (
    <div className="min-h-screen px-6 py-16 max-w-3xl mx-auto text-white/80">
      <Link href="/" className="text-emerald-400 text-sm font-[Orbitron] tracking-widest uppercase hover:text-emerald-300 transition-colors">
        ← {c('back')}
      </Link>

      <h1 className="section-title mt-8 mb-10">{g('title')}</h1>

      <p className="text-white/40 text-xs font-[Orbitron] tracking-widest uppercase mb-10">
        {t('lastUpdated')}
      </p>

      <p className="text-white/60 leading-relaxed mb-10">{g('intro')}</p>

      <section className="space-y-10">
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{g('s1Title')}</h2>
          <p className="text-white/60 leading-relaxed">{g('s1Body')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{g('s2Title')}</h2>
          <p className="text-white/60 leading-relaxed">{g('s2Body')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{g('s3Title')}</h2>
          <p className="text-white/60 leading-relaxed">{g('s3Body')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{g('s4Title')}</h2>
          <p className="text-white/60 leading-relaxed">{g('s4Body')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{g('s5Title')}</h2>
          <p className="text-white/60 leading-relaxed">{g('s5Body')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{g('s6Title')}</h2>
          <p className="text-white/60 leading-relaxed">{g('s6Body')}</p>
        </div>
        <div className="glass-card p-6">
          <p className="text-white/50 text-sm leading-relaxed">{g('closing')}</p>
        </div>
      </section>

      <div className="mt-16 pt-8 border-t border-white/10 flex gap-6 text-xs text-white/30 font-[Orbitron] tracking-widest uppercase">
        <Link href="/legal/terms" className="hover:text-emerald-400 transition-colors">{t('links.termsOfService')}</Link>
        <Link href="/legal/privacy" className="hover:text-emerald-400 transition-colors">{t('links.privacyPolicy')}</Link>
      </div>
    </div>
  );
}
