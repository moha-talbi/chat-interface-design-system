"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from "@/lib/auth-context";
import { authAPI } from "@/lib/api";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useTranslations } from 'next-intl';

export default function SignInPage() {
    const t = useTranslations('SignIn');
    const c = useTranslations('Common');
    const [isVisible, setIsVisible] = useState(false);
    const router = useRouter();
    const { refreshUser, loading } = useAuth();

    const [step, setStep] = useState<"credentials" | "2fa">("credentials");
    const [tempToken, setTempToken] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState<{ usernameOrEmail?: string; password?: string; code?: string; general?: string }>({});
    const [userData, setUserData] = useState({ usernameOrEmail: "", password: "" });
    const [code, setCode] = useState("");
    const codeInputRef = useRef<HTMLInputElement>(null);
    const searchParams = useSearchParams();

    useEffect(() => { sessionStorage.removeItem("oauth_pending"); }, []);
    useEffect(() => { if (step === "2fa") codeInputRef.current?.focus(); }, [step]);

    // Handle Google OAuth redirect with 2FA required
    useEffect(() => {
        const requires2fa = searchParams.get('requires2fa');
        const token = searchParams.get('tempToken');
        if (requires2fa === 'true' && token) {
            setTempToken(token);
            setStep('2fa');
        }
    }, [searchParams]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});

        if (step === "credentials") {
            if (!userData.usernameOrEmail.trim()) return setErrors({ usernameOrEmail: t('usernameRequired') });
            if (!userData.password.trim()) return setErrors({ password: t('passwordRequired') });
            setSubmitting(true);
            
            // DEMO MODE: Simulate successful login without backend
            try {
                // Simulate API delay
                await new Promise(resolve => setTimeout(resolve, 800));
                
                // In a real app, this would call: authAPI.signin()
                // For demo purposes, we skip 2FA and go directly to home
                await refreshUser();
                router.push('/home');
            } catch (error: any) {
                setErrors({ general: t('loginFailed') });
            } finally {
                setSubmitting(false);
            }
        } else {
            const trimmed = code.replace(/\s/g, "");
            if (!/^\d{6}$/.test(trimmed)) return setErrors({ code: t('invalidCode') });
            setSubmitting(true);
            try {
                await new Promise(resolve => setTimeout(resolve, 500));
                await refreshUser();
                router.push('/home');
            } catch (error: any) {
                setErrors({ code: error.response?.data?.message || t('invalidCode') });
            } finally {
                setSubmitting(false);
            }
        }
    };

    const busy = submitting || loading;

    return (
        <Card>
            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">

                {step === "2fa" ? (
                    <>
                        <div className="flex flex-col items-center gap-2 text-center">
                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-2xl">🔐</div>
                            <p className="text-white/80 font-[Orbitron] tracking-widest uppercase text-sm">{t('twoFaTitle')}</p>
                            <p className="text-white/40 text-xs">{t('twoFaSubtitle')}</p>
                        </div>

                        {errors.code && (
                            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                                <p className="text-red-400 text-sm">{errors.code}</p>
                            </div>
                        )}

                        <Input
                            label={t('authenticatorCode')}
                            placeholder="000000"
                            value={code}
                            onValueChange={(v) => setCode(v.replace(/\D/g, "").slice(0, 6))}
                            error={null}
                        />

                        <Button text={busy ? t('verifying') : t('verify')} color="primary" disabled={busy} />
                        <Button text={c('back')} color="secondary" disabled={busy}
                            onClick={() => { setStep("credentials"); setCode(""); setErrors({}); }}
                        />
                    </>
                ) : (
                    <>
                        <p className="text-white/80 self-center font-[Orbitron] tracking-widest uppercase text-l">{t('welcomeBack')}</p>

                        {errors.general && (
                            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                                <p className="text-red-400 text-sm">{errors.general}</p>
                            </div>
                        )}

                        <Input
                            label={t('usernameOrEmail')}
                            name="usernameOrEmail"
                            placeholder={t('usernameOrEmail')}
                            isRequired
                            value={userData.usernameOrEmail}
                            onValueChange={(val) => setUserData({ ...userData, usernameOrEmail: val })}
                            error={errors.usernameOrEmail ?? null}
                        />

                        <div className="relative">
                            <Input
                                label={t('password')}
                                name="password"
                                type={isVisible ? "text" : "password"}
                                placeholder="••••••••••••"
                                isRequired
                                value={userData.password}
                                onValueChange={(val) => setUserData({ ...userData, password: val })}
                                error={errors.password ?? null}
                            />
                            <button type="button" onClick={() => setIsVisible(!isVisible)}
                                className="absolute right-3 top-9 text-white/40 hover:text-white/70 transition-colors" tabIndex={-1} />
                        </div>

                        <Button text={busy ? t('signingIn') : t('signIn')} color="primary" disabled={busy} />
                        <Button text={c('back')} color="secondary" onClick={() => router.push('/')} disabled={busy} />

                        <div className="flex items-center gap-3">
                            <span className="flex-1 border-t border-white/10" />
                            <span className="text-white/30 text-xs font-[Orbitron] tracking-widest uppercase">{c('or')}</span>
                            <span className="flex-1 border-t border-white/10" />
                        </div>

                        <button type="button" onClick={() => authAPI.signInWithGoogle("signin")} disabled={busy}
                            className="w-full flex items-center justify-center gap-3 h-12 rounded-[20px] bg-white/5 hover:bg-white/10 border border-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                            <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            <span className="text-white/70 text-xs font-[Orbitron] tracking-wider">{c('continueWithGoogle')}</span>
                        </button>

                        <p className="text-center text-white/40 text-xs">
                            {t('noAccount')}{" "}
                            <button type="button" onClick={() => router.push('/signup')}
                                className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium">
                                {c('signUp')}
                            </button>
                        </p>
                    </>
                )}
            </form>
        </Card>
    );
}

