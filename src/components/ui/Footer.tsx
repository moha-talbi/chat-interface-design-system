"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

interface FooterProps {
  variant: "public" | "app";
}

export default function Footer({ variant }: FooterProps) {
  const c = useTranslations("Common");
  const t = useTranslations(variant === "public" ? "Landing" : "Home");

  return (
    <footer className="border-t border-white/10 bg-black/30 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div className="flex flex-col gap-3">
          <span className="font-[Orbitron] tracking-widest text-white text-lg drop-shadow-[0_0_10px_rgba(52,211,153,0.4)]">
            CHAT.APP
          </span>
          <p className="text-white/40 text-sm leading-relaxed">
            {variant === "public" ? c("brandTagline") : c("brandTaglineHome")}
          </p>
        </div>

        {/* Middle column: Account (public) or App links (app) */}
        <div className="flex flex-col gap-3">
          <p className="font-[Orbitron] tracking-widest text-white/60 text-xs uppercase">
            {variant === "public" ? t("footerAccount") : c("footerApp")}
          </p>
          {variant === "public" ? (
            <>
              <Link href="/signup" className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c("signUp")}</Link>
              <Link href="/signin" className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c("signIn")}</Link>
            </>
          ) : (
            <>
              <Link href="/home"    className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c("home")}</Link>
              <Link href="/chat"    className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c("chat")}</Link>
              <Link href="/search"  className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c("findFriends")}</Link>
              <Link href="/settings" className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c("settings")}</Link>
            </>
          )}
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-3">
          <p className="font-[Orbitron] tracking-widest text-white/60 text-xs uppercase">
            {c("footerLegal")}
          </p>
          <Link href="/legal/terms"      className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c("termsOfService")}</Link>
          <Link href="/legal/privacy"    className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c("privacyPolicy")}</Link>
          <Link href="/legal/guidelines" className="text-white/50 hover:text-emerald-400 transition-colors text-sm">{c("communityGuidelines")}</Link>
        </div>

      </div>

      <div className="border-t border-white/5 py-5 text-center text-white/20 text-xs font-[Orbitron] tracking-widest uppercase">
        {c("copyright")}
      </div>
    </footer>
  );
}
