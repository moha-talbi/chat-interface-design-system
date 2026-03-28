"use client";

import Link from "next/link";
import { useTranslations } from 'next-intl';

export default function PrivacyPage() {
  const t = useTranslations('Legal');
  const p = useTranslations('Legal.privacy');
  const c = useTranslations('Common');
  return (
    <div className="min-h-screen px-6 py-16 max-w-3xl mx-auto text-white/80">
      <Link href="/" className="text-emerald-400 text-sm font-[Orbitron] tracking-widest uppercase hover:text-emerald-300 transition-colors">
        ← {c('back')}
      </Link>

      <h1 className="section-title mt-8 mb-10">{p('title')}</h1>

      <p className="text-white/40 text-xs font-[Orbitron] tracking-widest uppercase mb-10">
        {t('lastUpdated')}
      </p>

      <section className="space-y-10">
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{p('s1Title')}</h2>
          <p className="text-white/60 leading-relaxed mb-3">{p('s1Intro')}</p>
          <ul className="list-disc pl-6 text-white/60 space-y-2">
            <li><span className="text-white/80">{p('s1Li1Label')}</span> {p('s1Li1')}</li>
            <li><span className="text-white/80">{p('s1Li2Label')}</span> {p('s1Li2')}</li>
            <li><span className="text-white/80">{p('s1Li3Label')}</span> {p('s1Li3')}</li>
            <li><span className="text-white/80">{p('s1Li4Label')}</span> {p('s1Li4')}</li>
          </ul>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{p('s2Title')}</h2>
          <ul className="list-disc pl-6 text-white/60 space-y-2">
            <li>{p('s2Li1')}</li>
            <li>{p('s2Li2')}</li>
            <li>{p('s2Li3')}</li>
            <li>{p('s2Li4')}</li>
          </ul>
          <p className="text-white/60 leading-relaxed mt-3">{p('s2Outro')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{p('s3Title')}</h2>
          <p className="text-white/60 leading-relaxed">
            {p('s3Body').split(p('s3CookieLabel'))[0]}
            <span className="text-white/80">{p('s3CookieLabel')}</span>
            {p('s3Body').split(p('s3CookieLabel'))[1]}
          </p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{p('s4Title')}</h2>
          <p className="text-white/60 leading-relaxed">{p('s4Body')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{p('s5Title')}</h2>
          <p className="text-white/60 leading-relaxed">{p('s5Body')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{p('s6Title')}</h2>
          <ul className="list-disc pl-6 text-white/60 space-y-2">
            <li>{p('s6Li1')}</li>
            <li>{p('s6Li2')}</li>
            <li>{p('s6Li3')}</li>
          </ul>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{p('s7Title')}</h2>
          <p className="text-white/60 leading-relaxed">{p('s7Body')}</p>
        </div>
      </section>

      <div className="mt-16 pt-8 border-t border-white/10 flex gap-6 text-xs text-white/30 font-[Orbitron] tracking-widest uppercase">
        <Link href="/legal/terms" className="hover:text-emerald-400 transition-colors">{t('links.termsOfService')}</Link>
        <Link href="/legal/guidelines" className="hover:text-emerald-400 transition-colors">{t('links.guidelines')}</Link>
      </div>
    </div>
  );
}
