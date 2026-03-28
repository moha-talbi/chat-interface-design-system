"use client";

import { useRouter } from "next/navigation";
import Settings from "@/components/features/Settings";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/components/ui/ToastContext";

export default function SettingsPage() {
  const { user, signout, refreshUser } = useAuth();
  const router = useRouter();
  const { showToast } = useToast();

  if (!user)
    return <div className="text-white/40 text-center mt-20">Loading...</div>;

  return (
    <div className="w-full max-w-2xl">
      <Settings
        key={user.id}
        userId={user.id}
        UserData={{
          Avatar: user.avatar || "/avatars/default.jpg",
          Username: user.username,
          DisplayName: user.displayName || "",
          Email: user.email,
          Location: user.location || "",
          DateOfBirth: user.dateOfBirth || "",
          Gender: user.gender || "",
          Bio: user.bio || "",
          OnlineStatus: user.onlineStatus || "online",
          IsTwoFactorEnabled: false,
        }}
        BlockedUser={[]}
        onSave={async (data) => {
          showToast("Settings saved (mock mode)", "success");
        }}
        refreshUser={refreshUser}
        onDeleteAccount={async () => {
          showToast("Account deleted (mock mode)", "info");
          signout();
          router.replace("/");
        }}
      />
    </div>
  );
}
