"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/components/ui/ToastContext";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useTranslations } from 'next-intl';

export default function OnboardingPage() {
  const t = useTranslations('Onboarding');
  const { user } = useAuth();
  const router = useRouter();
  const { showToast } = useToast();

  const [displayName, setDisplayName] = useState(user?.displayName ?? user?.username ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleContinue = async () => {
    const name = displayName.trim();
    if (!name) {
      setError(t('enterDisplayName'));
      return;
    }
    setSaving(true);
    setError(null);
    
    // Simulate save
    setTimeout(() => {
      showToast("Profile updated (mock mode)", "success");
      setSaving(false);
      router.replace("/home");
    }, 500);
  };

  return (
    <Card>
      <div className="w-full flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2">
          {user?.avatar && (
            <img
              src={user.avatar}
              alt="avatar"
              className="w-16 h-16 rounded-full border border-emerald-500/30"
            />
          )}
          <p className="text-white/80 font-[Orbitron] tracking-widest uppercase text-sm text-center">
            {t('welcome')}
          </p>
          <p className="text-white/40 text-xs text-center max-w-xs">
            {t('googleSignInHint')}
          </p>
        </div>

        <Input
          label={t('displayName')}
          name="displayName"
          placeholder={user?.username ?? "Your name"}
          isRequired
          value={displayName}
          onValueChange={setDisplayName}
          error={error}
        />

        <p className="text-white/30 text-xs text-center -mt-3">
          {t('yourUsernameIs')}{" "}
          <span className="text-emerald-400/70">@{user?.username}</span>
        </p>

        <Button
          text={saving ? t('saving') : t('continue')}
          color="primary"
          onClick={handleContinue}
          disabled={saving}
        />
      </div>
    </Card>
  );
}

