'use client'

import React, { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/lib/auth-context";
import Input from '@/components/ui/Input';
import Button from "@/components/ui/Button";
import Link from 'next/link';
import { useNotifications } from "@/lib/notification-context";
import { authAPI } from "@/lib/api";
import { useTranslations } from 'next-intl';

export default function SignUpPage() {
    const t = useTranslations('SignUp');
    const c = useTranslations('Common');
    const router = useRouter();
    const { signup, loading } = useAuth();
    const { addNotification } = useNotifications();
    const [isVisible, setIsVisible] = useState(false);
    const [signPolicies, setSignPolicies] = useState(false);

    useEffect(() => {
        sessionStorage.removeItem("oauth_pending");
    }, []);
    const [errors, setErrors] = useState<{
        Email?: string; gender?: string; Username?: string;
        Password?: string; PasswordConfirm?: string; general?: string;
        signedPolicies?: string;
    }>({});
    const [userData, setUserData] = useState({
        Email: "",
        Username: "",
        Password: "",
        PasswordConfirm: "",
    });

    const validate = () => {
        const newErrors: typeof errors = {};
        if (!userData.Email.trim()) newErrors.Email = t('emailRequired');
        if (!userData.Username.trim()) newErrors.Username = t('usernameRequired');
        if (!userData.Password.trim()) newErrors.Password = t('passwordRequired');
        else if (userData.Password.length < 8) newErrors.Password = t('passwordMinLength');
        if (!userData.PasswordConfirm.trim()) newErrors.PasswordConfirm = t('passwordConfirmRequired');
        else if (userData.PasswordConfirm !== userData.Password) newErrors.PasswordConfirm = t('passwordsMustMatch');
        if (!signPolicies) newErrors.signedPolicies = t('mustAgreeToTerms');
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleCreateAccount = async () => {
        if (!validate()) return;
        setErrors({});
        
        // DEMO MODE: Simulate successful registration without backend
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // In a real app, this would call: signup({ email, username, password })
            // For demo purposes, we directly proceed to home
            addNotification("welcome", `👾 Welcome to CHAT.APP, ${userData.Username}! Thanks for joining us.`);
            router.push('/home');
        } catch (error: any) {
            setErrors({ general: t('registrationFailed') });
        }
    };

    return (
        <Card>
            <div className="w-full flex flex-col gap-6">
                <p className="text-white/80 self-center font-[Orbitron] tracking-widest uppercase text-l">
                    {t('enterDetails')}
                </p>

                {errors.general && (
                    <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                        <p className="text-red-400 text-sm">{errors.general}</p>
                    </div>
                )}

                <div className="w-full">
                    <Input
                        label={t('username')}
                        name='Username'
                        placeholder={t('username')}
                        isRequired
                        value={userData.Username}
                        onValueChange={(val) => setUserData({ ...userData, Username: val })}
                        error={errors.Username ?? null}
                    />
                </div>

                <div className="w-full">
                    <Input
                        label={t('email')}
                        name='Email'
                        placeholder={t('email')}
                        isRequired
                        type='email'
                        value={userData.Email}
                        onValueChange={(val) => setUserData({ ...userData, Email: val })}
                        required
                        pattern="[^@]+@[^@]+\.[^@]+"
                        error={errors.Email ?? null}
                    />
                </div>

                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                        <Input
                            label={t('password')}
                            type={isVisible ? "text" : "password"}
                            placeholder='*****************'
                            isRequired
                            value={userData.Password}
                            onValueChange={(val) => setUserData({ ...userData, Password: val })}
                            error={errors.Password ?? null}
                        />
                        <button
                            type="button"
                            onClick={() => setIsVisible(!isVisible)}
                            className="absolute right-3 top-9 text-white/40 hover:text-white/70 transition-colors"
                            tabIndex={-1}
                        >
                        </button>
                    </div>

                    <div className="relative">
                        <Input
                            label={t('confirmPassword')}
                            type={isVisible ? "text" : "password"}
                            placeholder='*****************'
                            isRequired
                            value={userData.PasswordConfirm}
                            error={errors.PasswordConfirm ?? null}
                            onValueChange={(val) => setUserData({ ...userData, PasswordConfirm: val })}
                        />
                    </div>
                </div>

                <div className='flex flex-col gap-1'>
                    <label className="flex gap-2 text-xs text-white/60">
                    <input type="checkbox" required onClick={() => setSignPolicies(!signPolicies)} />
                    <span>
                        {t('iAgreeTo')}
                        <Link href="/legal/terms" className="text-emerald-400">
                        {' '}{c('termsOfService')}
                        </Link>
                        {' '}{t('and')}
                        <Link href="/legal/privacy" className="text-emerald-400">
                        {' '}{c('privacyPolicy')}
                        </Link>
                    </span>
                    </label>
                    {errors.signedPolicies && <span className="warning_password text-left mx-5">{errors.signedPolicies}</span>}
                </div>

                <div className="flex w-full flex-col gap-2">
                    <Button text={loading ? t('creating') : t('createAccount')} color="primary" onClick={handleCreateAccount} disabled={loading} />
                    <Button text={c('back')} color="secondary" onClick={() => router.push('/')} disabled={loading} />
                </div>

                <div className="flex items-center gap-3">
                    <span className="flex-1 border-t border-white/10" />
                    <span className="text-white/30 text-xs font-[Orbitron] tracking-widest uppercase">{c('or')}</span>
                    <span className="flex-1 border-t border-white/10" />
                </div>

                <button
                    type="button"
                    onClick={() => authAPI.signInWithGoogle("signup")}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 h-12 rounded-[20px] bg-white/5 hover:bg-white/10 border border-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    <span className="text-white/70 text-xs font-[Orbitron] tracking-wider">{c('continueWithGoogle')}</span>
                </button>

                <p className="text-center text-white/40 text-xs">
                    {t('alreadyHaveAccount')}{" "}
                    <button
                        type="button"
                        onClick={() => router.push('/signin')}
                        className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
                    >
                        {c('signIn')}
                    </button>
                </p>
            </div>
        </Card>
    );
}


