"use client";

import Link from 'next/link';
import { MessageCircle, ShieldCheck, User2, ChevronRight } from 'lucide-react';
import Step from '@/components/microComponents/Step';
import { useTranslations } from 'next-intl';

export default function LandingPage() {
  const t = useTranslations('Landing');
  const c = useTranslations('Common');

  return (
    <div className="flex flex-col min-h-screen w-full">

      {/* ── Hero ── */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32 gap-8">
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5 text-emerald-400 text-xs font-[Orbitron] tracking-widest uppercase mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live
        </div>

        <h1 className="text-5xl md:text-7xl font-[Orbitron] text-white tracking-widest drop-shadow-[0_0_30px_rgba(52,211,153,0.25)] max-w-4xl">
          {t('hero')}
        </h1>

        <p className="max-w-lg text-white/50 text-lg leading-relaxed">
          {t('heroSubtitle')}
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <a href="/signup" className="land-btn-primary flex items-center gap-2">
            {t('getStarted')} <ChevronRight size={16} />
          </a>
          <a href="/signin" className="btn-outline">
            {t('login')}
          </a>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="px-6 py-20">
        <h2 className="text-center font-[Orbitron] tracking-widest text-white/70 text-sm uppercase mb-12">
          {t('featuresTitle')}
        </h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="glass-card p-8 flex flex-col gap-4">
            <MessageCircle size={28} className="text-emerald-400" />
            <h3 className="font-[Orbitron] text-white text-sm tracking-wide">{t('feature1Title')}</h3>
            <p className="text-white/40 text-sm leading-relaxed">{t('feature1Desc')}</p>
          </div>
          <div className="glass-card p-8 flex flex-col gap-4">
            <ShieldCheck size={28} className="text-emerald-400" />
            <h3 className="font-[Orbitron] text-white text-sm tracking-wide">{t('feature2Title')}</h3>
            <p className="text-white/40 text-sm leading-relaxed">{t('feature2Desc')}</p>
          </div>
          <div className="glass-card p-8 flex flex-col gap-4">
            <User2 size={28} className="text-emerald-400" />
            <h3 className="font-[Orbitron] text-white text-sm tracking-wide">{t('feature3Title')}</h3>
            <p className="text-white/40 text-sm leading-relaxed">{t('feature3Desc')}</p>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="px-6 py-20">
        <h2 className="text-center font-[Orbitron] tracking-widest text-white/70 text-sm uppercase mb-16">
          {t('howItWorksTitle')}
        </h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-10">
          <Step number="01" text={t('step1')} />
          <Step number="02" text={t('step2')} />
          <Step number="03" text={t('step3')} />
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section className="px-6 py-20">
        <div className="max-w-2xl mx-auto glass-card p-12 flex flex-col items-center gap-6 text-center border-emerald-500/20">
          <h2 className="font-[Orbitron] text-white tracking-widest text-xl drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]">
            {t('ctaTitle')}
          </h2>
          <p className="text-white/40 text-sm">{t('ctaSubtitle')}</p>
          <a href="/signup" className="land-btn-primary flex items-center gap-2">
            {t('getStarted')} <ChevronRight size={16} />
          </a>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="mt-auto border-t border-white/10 bg-black/30 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col gap-3">
            <span className="font-[Orbitron] tracking-widest text-white text-lg drop-shadow-[0_0_10px_rgba(52,211,153,0.4)]">
              CHAT.APP
            </span>
            <p className="text-white/40 text-sm leading-relaxed">{c('brandTagline')}</p>
          </div>
          <div className="flex flex-col gap-3">
            <p className="font-[Orbitron] tracking-widest text-white/60 text-xs uppercase">{t('footerAccount')}</p>
            <Link href="/signup" className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c('signUp')}</Link>
            <Link href="/signin" className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c('signIn')}</Link>
          </div>
          <div className="flex flex-col gap-3">
            <p className="font-[Orbitron] tracking-widest text-white/60 text-xs uppercase">{c('footerLegal')}</p>
            <Link href="/legal/terms" className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c('termsOfService')}</Link>
            <Link href="/legal/privacy" className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c('privacyPolicy')}</Link>
            <Link href="/legal/guidelines" className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c('communityGuidelines')}</Link>
          </div>
        </div>
        <div className="border-t border-white/5 py-5 text-center text-white/20 text-xs font-[Orbitron] tracking-widest uppercase">
          {c('copyright')}
        </div>
      </footer>

    </div>
  );
}

