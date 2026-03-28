"use client";

import Link from "next/link";
import { useTranslations } from 'next-intl';

export default function TermsPage() {
  const t = useTranslations('Legal');
  const terms = useTranslations('Legal.terms');
  const c = useTranslations('Common');
  return (
    <div className="min-h-screen px-6 py-16 max-w-3xl mx-auto text-white/80">
      <Link href="/" className="text-emerald-400 text-sm font-[Orbitron] tracking-widest uppercase hover:text-emerald-300 transition-colors">
        ← {c('back')}
      </Link>

      <h1 className="section-title mt-8 mb-10">{terms('title')}</h1>

      <p className="text-white/40 text-xs font-[Orbitron] tracking-widest uppercase mb-10">
        {t('lastUpdated')}
      </p>

      <section className="space-y-10">
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{terms('s1Title')}</h2>
          <p className="text-white/60 leading-relaxed">{terms('s1Body')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{terms('s2Title')}</h2>
          <p className="text-white/60 leading-relaxed">{terms('s2Body')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{terms('s3Title')}</h2>
          <ul className="list-disc pl-6 text-white/60 space-y-2">
            <li>{terms('s3Li1')}</li>
            <li>{terms('s3Li2')}</li>
            <li>{terms('s3Li3')}</li>
            <li>{terms('s3Li4')}</li>
            <li>{terms('s3Li5')}</li>
          </ul>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{terms('s4Title')}</h2>
          <p className="text-white/60 leading-relaxed">{terms('s4Body')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{terms('s5Title')}</h2>
          <p className="text-white/60 leading-relaxed">{terms('s5Body')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{terms('s6Title')}</h2>
          <p className="text-white/60 leading-relaxed">{terms('s6Body')}</p>
        </div>
        <div>
          <h2 className="text-emerald-400 font-[Orbitron] tracking-widest uppercase text-sm mb-3">{terms('s7Title')}</h2>
          <p className="text-white/60 leading-relaxed">{terms('s7Body')}</p>
        </div>
      </section>

      <div className="mt-16 pt-8 border-t border-white/10 flex gap-6 text-xs text-white/30 font-[Orbitron] tracking-widest uppercase">
        <Link href="/legal/privacy" className="hover:text-emerald-400 transition-colors">{t('links.privacyPolicy')}</Link>
        <Link href="/legal/guidelines" className="hover:text-emerald-400 transition-colors">{t('links.guidelines')}</Link>
      </div>
    </div>
  );
}
