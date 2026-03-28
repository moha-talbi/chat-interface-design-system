"use client";

import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle, Camera } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Button from '../ui/Button';
import Input from '../ui/Input';
import UserCard from '../ui/UserCard';
import Avatar from '../ui/Avatar';
import { useLocale, type Locale } from '@/lib/i18n-context';
import { useToast } from '../ui/ToastContext';

interface SettingsProps {
  userId: string;
  UserData: {
    Avatar: string;
    Username: string;
    DisplayName: string;
    Email: string;
    Location: string;
    DateOfBirth: string;
    Gender: string;
    Bio: string;
    OnlineStatus: string;
    IsTwoFactorEnabled: boolean;
  };
  BlockedUser: { id: number; name: string; avatar: string }[];
  onSave?: (data: {
    displayName?: string;
    location?: string;
    dateOfBirth?: string;
    gender?: string;
    bio?: string;
    onlineStatus?: string;
  }) => Promise<void>;
  onDeleteAccount?: () => Promise<void>;
  refreshUser?: () => Promise<void>;
}

export default function Settings({ userId, UserData, BlockedUser, onSave, onDeleteAccount, refreshUser }: SettingsProps) {
  const t = useTranslations('Settings');
  const { locale, setLocale } = useLocale();
  const { showToast } = useToast();
  const [mode, setMode] = useState<"Settings" | "editProfile" | "BlockList" | "DeleteAccount" | "2fa">("Settings");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saved, setSaved] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // 2FA state
  const [twoFaEnabled, setTwoFaEnabled] = useState(UserData.IsTwoFactorEnabled);
  const [qrCode, setQrCode] = useState("");
  const [twoFaStep, setTwoFaStep] = useState<"menu" | "scan" | "verify" | "disable">("menu");
  const [twoFaCode, setTwoFaCode] = useState("");
  const [twoFaError, setTwoFaError] = useState("");
  const [twoFaBusy, setTwoFaBusy] = useState(false);
  const [twoFaDone, setTwoFaDone] = useState("");

  // Avatar upload state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  // Delete account state
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [deleteBusy, setDeleteBusy] = useState(false);

  const [form, setForm] = useState({
    displayName: UserData.DisplayName || "",
    location: UserData.Location || "",
    dateOfBirth: UserData.DateOfBirth || "",
    gender: UserData.Gender || "",
    bio: UserData.Bio || "",
    onlineStatus: UserData.OnlineStatus || "online",
  });

  useEffect(() => {
    setForm({
      displayName: UserData.DisplayName || "",
      location: UserData.Location || "",
      dateOfBirth: UserData.DateOfBirth || "",
      gender: UserData.Gender || "",
      bio: UserData.Bio || "",
      onlineStatus: UserData.OnlineStatus || "online",
    });
  }, [
    UserData.DisplayName,
    UserData.Location,
    UserData.DateOfBirth,
    UserData.Gender,
    UserData.Bio,
    UserData.OnlineStatus,
  ]);

  const set = (key: keyof typeof form) => (val: string) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setUploadError('Only PNG, JPEG, and WebP images are allowed');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Image must be under 5MB');
      return;
    }

    setUploadError('');
    setIsUploading(true);
    
    // Mock upload
    setTimeout(() => {
      showToast('Avatar uploaded (mock mode)', 'success');
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }, 500);
  };

  const handleRemoveAvatar = async () => {
    setUploadError('');
    setIsUploading(true);
    
    // Mock removal
    setTimeout(() => {
      showToast('Avatar removed (mock mode)', 'success');
      setIsUploading(false);
    }, 500);
  };

  const handleSave = async () => {
    setSaveError("");
    setSaved(false);
    setSaving(true);
    try {
      await onSave?.({
        displayName: form.displayName.trim() || undefined,
        location: form.location.trim() || undefined,
        dateOfBirth: form.dateOfBirth || undefined,
        gender: form.gender || undefined,
        bio: form.bio.trim() || undefined,
        onlineStatus: form.onlineStatus,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      setSaveError("Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <UserCard
      AvatarUrl={UserData.Avatar}
      isUserProfile
      title={UserData.Username}
      subtitle=""
    >
      {/* ── Main menu ── */}
      {mode === "Settings" && (
        <div className="flex flex-col gap-3 px-4 mb-10">
          {/* Quick online/offline toggle */}
          <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-3">
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 ${form.onlineStatus === "online" ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]" : "bg-white/20"}`}
              />
              <div className="flex flex-col">
                <span className="text-white/80 text-sm">{form.onlineStatus === 'online' ? t('visibleOnline') : t('appearingOffline')}</span>
                <span className="text-white/30 text-xs">others {form.onlineStatus === 'online' ? 'can' : 'cannot'} see you</span>
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                const next =
                  form.onlineStatus === "online" ? "offline" : "online";
                setForm((p) => ({ ...p, onlineStatus: next }));
                try {
                  await onSave?.({ onlineStatus: next });
                } catch { }
              }}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none shrink-0 ${form.onlineStatus === "online"
                ? "bg-emerald-500"
                : "bg-white/20"
                }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${form.onlineStatus === "online"
                  ? "translate-x-6"
                  : "translate-x-1"
                  }`}
              />
            </button>
          </div>

          {/* Language switcher */}
          <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            <div className="flex flex-col">
              <span className="text-white/80 text-sm">{t('languageSwitcher')}</span>
            </div>
            <div className="flex gap-1">
              {(["en", "fr", "es"] as Locale[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  className={`px-3 py-1 rounded-lg text-xs font-[Orbitron] tracking-wider transition-colors ${locale === lang
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white/10 text-white/50 hover:bg-white/20'
                    }`}
                >
                  {t(`lang${lang.charAt(0).toUpperCase() + lang.slice(1)}` as any)}
                </button>
              ))}
            </div>
          </div>

          <Button text={t('editProfile')} color="primary" onClick={() => setMode("editProfile")} />
          <Button text={t('blockedUsers')} color="primary" onClick={() => setMode("BlockList")} />
          <Button text={t('twoFactorAuth')} color="primary" onClick={() => { setMode("2fa"); setTwoFaStep("menu"); setTwoFaCode(""); setTwoFaError(""); setTwoFaDone(""); }} />
          <Button text={t('deleteAccount')} color="danger" onClick={() => setMode("DeleteAccount")} />
        </div>
      )}

      {/* ── Edit profile ── */}
      {mode === "editProfile" && (
        <div className="flex flex-col gap-6 px-4 mb-10">
          {saveError && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
              <p className="text-red-400 text-sm text-center">{t('saveFailed')}</p>
            </div>
          )}
          {saved && (
            <div className="flex items-center justify-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3">
              <CheckCircle size={16} className="text-emerald-400" />
              <p className="text-emerald-400 text-sm">{t('profileUpdated')}</p>
            </div>
          )}

          {/* Avatar Upload */}
          <div className="flex flex-col items-center gap-3 pb-2">
            <div
              className="relative cursor-pointer group"
              onClick={() => !isUploading && fileInputRef.current?.click()}
            >
              <Avatar src={UserData.Avatar} alt={UserData.Username} size="xxxl" />
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                {isUploading ? (
                  <div className="w-6 h-6 border-2 border-white/60 border-t-white rounded-full animate-spin" />
                ) : (
                  <Camera size={20} className="text-white" />
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={handleAvatarChange}
                disabled={isUploading}
              />
            </div>
            {uploadError && (
              <p className="text-red-400 text-xs text-center">{uploadError}</p>
            )}
            {UserData.Avatar && UserData.Avatar.includes('/api/uploads/files/') && (
              <button
                type="button"
                onClick={handleRemoveAvatar}
                disabled={isUploading}
                className="text-white/40 hover:text-white/60 text-xs transition-colors disabled:opacity-40"
              >
                Remove avatar
              </button>
            )}
          </div>

          {/* Username – read-only */}
          <div className="flex flex-col gap-1">
            <label className="text-white/40 font-[Orbitron] tracking-widest uppercase text-xs">{t('usernameReadOnly')}</label>
            <div className="border-b border-white/10 py-2 text-white/40 text-sm">@{UserData.Username}</div>
          </div>

          {/* Email – read-only */}
          <div className="flex flex-col gap-1">
            <label className="text-white/40 font-[Orbitron] tracking-widest uppercase text-xs">{t('emailReadOnly')}</label>
            <div className="border-b border-white/10 py-2 text-white/40 text-sm">{UserData.Email}</div>
          </div>

          {/* Full Name */}
          <div className="flex flex-col gap-2">
            <label className="text-white/60 font-[Orbitron] tracking-widest uppercase text-xs">{t('fullName')}</label>
            <Input
              label={t('fullName')}
              placeholder={t('fullNamePlaceholder')}
              value={form.displayName}
              onValueChange={(val) => set("displayName")(val.slice(0, 50))}
              maxLength={50}
            />
          </div>

          {/* City */}
          <div className="flex flex-col gap-2">
            <label className="text-white/60 font-[Orbitron] tracking-widest uppercase text-xs">{t('city')}</label>
            <Input
              label={t('city')}
              placeholder={t('cityPlaceholder')}
              value={form.location}
              onValueChange={set("location")}
            />

          </div>

          {/* Date of Birth */}
          <div className="flex flex-col gap-2">
            <label className="text-white/60 font-[Orbitron] tracking-widest uppercase text-xs">{t('dateOfBirth')}</label>
            <Input
              label={t('dateOfBirth')}
              type="date"
              value={form.dateOfBirth}
              onValueChange={set("dateOfBirth")}
            />
          </div>

          {/* Gender */}
          <div className="flex flex-col gap-2">
            <label className="text-white/60 font-[Orbitron] tracking-widest uppercase text-xs">{t('gender')}</label>
            <select
              value={form.gender}
              onChange={(e) => set("gender")(e.target.value)}
              className="w-full bg-transparent border-b border-white/20 focus:border-[rgb(var(--color-primary))] outline-none text-white text-sm py-2 transition-colors"
            >
              <option value="" className="bg-[#0d1f1c]">{t('selectGender')}</option>
              <option value="male" className="bg-[#0d1f1c]">{t('male')}</option>
              <option value="female" className="bg-[#0d1f1c]">{t('female')}</option>
              <option value="other" className="bg-[#0d1f1c]">{t('other')}</option>
            </select>
          </div>

          {/* Status / Bio */}
          <div className="flex flex-col gap-2">
            <label className="text-white/60 font-[Orbitron] tracking-widest uppercase text-xs">{t('status')}</label>
            <textarea
              value={form.bio}
              onChange={(e) => set("bio")(e.target.value)}
              placeholder={t('statusPlaceholder')}
              rows={3}
              maxLength={200}
              className="w-full bg-transparent border-b border-white/20 focus:border-[rgb(var(--color-primary))] outline-none text-white text-sm py-2 resize-none placeholder:text-white/20 transition-colors"
            />
            <span className="text-white/20 text-xs text-right">
              {form.bio.length}/200
            </span>
          </div>

          {/* Online / Offline toggle */}
          <div className="flex items-center justify-between py-2 border-b border-white/10">
            <div className="flex flex-col gap-1">
              <label className="text-white/60 font-[Orbitron] tracking-widest uppercase text-xs">{t('visibility')}</label>
              <span className="text-white/40 text-xs">
                {form.onlineStatus === "online" ? t('visibleOnlineLabel') : t('appearOfflineLabel')}
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                set("onlineStatus")(
                  form.onlineStatus === "online" ? "offline" : "online",
                )
              }
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${form.onlineStatus === "online"
                ? "bg-emerald-500"
                : "bg-white/20"
                }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${form.onlineStatus === "online"
                  ? "translate-x-6"
                  : "translate-x-1"
                  }`}
              />
            </button>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <Button text={saving ? t('saving') : t('saveChanges')} color="primary" onClick={handleSave} disabled={saving} />
            <Button text={t('back')} color="secondary"
              onClick={() => { setMode("Settings"); setSaveError(""); setSaved(false); }}
              disabled={saving}
            />
          </div>
        </div>
      )}

      {/* ── Block list ── */}
      {mode === "BlockList" && (
        <div className="flex flex-col gap-4 px-4 mb-10">
          {BlockedUser.length === 0 ? (
            <p className="text-white/40 text-center py-6">{t('noBlockedUsers')}</p>
          ) : BlockedUser.map((u) => (
            <div key={u.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <Avatar src={u.avatar} size="md" />
                <span className="text-white/80 text-sm">{u.name}</span>
              </div>
              <button className="bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 rounded-xl px-3 py-1 text-xs font-[Orbitron] tracking-wider transition-colors">
                {t('unblock')}
              </button>
            </div>
          ))}
          <Button text={t('back')} color="secondary" onClick={() => setMode("Settings")} />
        </div>
      )}

      {/* ── Delete account ── */}
      {mode === "DeleteAccount" && (
        <div className="flex flex-col gap-4 px-4 mb-10">

          <div className="flex flex-col items-center gap-2 text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 text-2xl">⚠️</div>
            <p className="text-white/80 font-[Orbitron] tracking-widest uppercase text-sm">{t('deleteAccountTitle')}</p>
            <p className="text-white/40 text-xs">{t('deleteWarning')}</p>
          </div>

          {deleteError && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
              <p className="text-red-400 text-sm">{deleteError}</p>
            </div>
          )}

          <div className="flex flex-col gap-1">
            <label className="text-white/40 text-xs font-[Orbitron] tracking-widest uppercase">
              {t('typeUsernameToConfirm')}
            </label>
            <Input
              label=""
              placeholder={UserData.Username}
              value={deleteConfirm}
              onValueChange={(v) => { setDeleteConfirm(v); setDeleteError(""); }}
              error={null}
            />
          </div>

          <Button
            text={deleteBusy ? t('deleting') : t('deleteMyAccount')}
            color="danger"
            disabled={deleteBusy || deleteConfirm !== UserData.Username}
            onClick={async () => {
              if (deleteConfirm !== UserData.Username) return;
              setDeleteBusy(true);
              setDeleteError("");
              try {
                await onDeleteAccount?.();
              } catch (e: any) {
                setDeleteError(e.response?.data?.message || "Failed to delete account. Please try again.");
                setDeleteBusy(false);
              }
            }}
          />
          <Button text={t('cancel')} color="secondary" disabled={deleteBusy}
            onClick={() => { setMode("Settings"); setDeleteConfirm(""); setDeleteError(""); }}
          />
        </div>
      )}

      {/* ── Two-Factor Auth ── */}
      {mode === "2fa" && (
        <div className="flex flex-col gap-4 px-4 mb-10">

          {/* Status banner */}
          <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${twoFaEnabled ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-white/5 border-white/10'}`}>
            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${twoFaEnabled ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]' : 'bg-white/20'}`} />
            <div className="flex flex-col">
              <span className="text-white/80 text-sm">{twoFaEnabled ? t('twoFaEnabled') : t('twoFaDisabled')}</span>
              <span className="text-white/30 text-xs">{twoFaEnabled ? t('accountProtected') : t('addExtraLayer')}</span>
            </div>
          </div>

          {twoFaDone && (
            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3">
              <CheckCircle size={16} className="text-emerald-400" />
              <p className="text-emerald-400 text-sm">{twoFaDone}</p>
            </div>
          )}

          {twoFaError && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
              <p className="text-red-400 text-sm">{twoFaError}</p>
            </div>
          )}

          {/* ── menu: enable or disable ── */}
          {twoFaStep === "menu" && (
            <>
              {!twoFaEnabled ? (
                <Button text={t('enable2fa')} color="primary" disabled={twoFaBusy}
                  onClick={async () => {
                    setTwoFaError(""); setTwoFaDone(""); setTwoFaBusy(true);
                    // Mock 2FA setup
                    setTimeout(() => {
                      setQrCode("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="); // Mock QR code
                      setTwoFaStep("scan");
                      setTwoFaBusy(false);
                    }, 500);
                  }}
                />
              ) : (
                <Button text={t('disable2fa')} color="danger" disabled={twoFaBusy}
                  onClick={() => { setTwoFaStep("disable"); setTwoFaCode(""); setTwoFaError(""); }}
                />
              )}
              <Button text={t('back')} color="secondary" onClick={() => setMode("Settings")} />
            </>
          )}

          {/* ── scan QR ── */}
          {twoFaStep === "scan" && (
            <>
              <p className="text-white/50 text-xs text-center">{t('scanQrInstruction')}</p>
              {qrCode && (
                <div className="flex justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={qrCode} alt="2FA QR Code" className="w-48 h-48 rounded-xl border border-white/10" />
                </div>
              )}
              <Button text={t('nextEnterCode')} color="primary" onClick={() => { setTwoFaStep("verify"); setTwoFaCode(""); setTwoFaError(""); }} />
              <Button text={t('cancel')} color="secondary" onClick={() => setTwoFaStep("menu")} />
            </>
          )}

          {/* ── verify code to enable ── */}
          {twoFaStep === "verify" && (
            <>
              <p className="text-white/50 text-xs text-center">{t('enterCodeToEnable')}</p>
              <Input
                label={t('verificationCode')}
                placeholder="000000"
                value={twoFaCode}
                onValueChange={(v) => setTwoFaCode(v.replace(/\D/g, "").slice(0, 6))}
                error={null}
              />
              <Button text={twoFaBusy ? t('enabling') : t('confirmEnable')} color="primary" disabled={twoFaBusy}
                onClick={async () => {
                  const trimmed = twoFaCode.replace(/\s/g, "");
                  if (!/^\d{6}$/.test(trimmed)) return setTwoFaError(t('invalidCode'));
                  setTwoFaError(""); setTwoFaBusy(true);
                  // Mock enable
                  setTimeout(() => {
                    setTwoFaEnabled(true);
                    setTwoFaStep("menu");
                    setTwoFaDone(t('twoFaEnabledSuccess'));
                    setTwoFaBusy(false);
                  }, 500);
                }}
              />
              <Button text={t('back')} color="secondary" disabled={twoFaBusy} onClick={() => setTwoFaStep("scan")} />
            </>
          )}

          {/* ── verify code to disable ── */}
          {twoFaStep === "disable" && (
            <>
              <p className="text-white/50 text-xs text-center">{t('enterCodeToDisable')}</p>
              <Input
                label={t('authenticatorCode')}
                placeholder="000000"
                value={twoFaCode}
                onValueChange={(v) => setTwoFaCode(v.replace(/\D/g, "").slice(0, 6))}
                error={null}
              />
              <Button text={twoFaBusy ? t('disabling') : t('confirmDisable')} color="danger" disabled={twoFaBusy}
                onClick={async () => {
                  const trimmed = twoFaCode.replace(/\s/g, "");
                  if (!/^\d{6}$/.test(trimmed)) return setTwoFaError(t('invalidCode'));
                  setTwoFaError(""); setTwoFaBusy(true);
                  // Mock disable
                  setTimeout(() => {
                    setTwoFaEnabled(false);
                    setTwoFaStep("menu");
                    setTwoFaDone(t('twoFaDisabledSuccess'));
                    setTwoFaBusy(false);
                  }, 500);
                }}
              />
              <Button text={t('cancel')} color="secondary" disabled={twoFaBusy} onClick={() => setTwoFaStep("menu")} />
            </>
          )}
        </div>
      )}
    </UserCard>
  );
}
