"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Header from "@/components/ui/Header";
import Button from "@/components/ui/Button";
import { LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isInitialized, isAuthenticated, signout } = useAuth();
  const router = useRouter();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      router.replace("/signin");
    }
  }, [isInitialized, isAuthenticated, router]);

  const handleLogoutConfirm = async () => {
    await signout();
    setShowLogoutModal(false);
    router.replace("/signin");
  };

  if (!isInitialized || !isAuthenticated) return null;

  return (
    <div className="app-background">
        <Header onLogoutClick={() => setShowLogoutModal(true)} />
        <main className="pt-20 w-full flex justify-center py-8 flex-1 overflow-y-auto">
        {children}
        </main>

        {showLogoutModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
            <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowLogoutModal(false)}
            />
            <div className="relative z-10 w-[90%] max-w-sm mx-auto rounded-2xl overflow-hidden bg-gradient-to-br from-[#0b1f1b]/95 via-[#0f2d27]/90 to-[#040d0c]/95 border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
            <div className="absolute inset-0 rounded-2xl pointer-events-none border border-emerald-400/20 shadow-[inset_0_0_30px_rgba(0,255,170,0.04)]" />
            <div className="relative flex flex-col items-center gap-5 p-8">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20">
                <LogOut size={24} className="text-red-400" />
                </div>
                <div className="text-center">
                <p className="font-[Orbitron] tracking-widest text-white text-sm uppercase mb-2">
                    Sign Out
                </p>
                <p className="text-white/50 text-sm">
                    Are you sure you want to sign out?
                </p>
                </div>
                <div className="flex flex-col w-full gap-3">
                <Button text="Yes, Sign Out" color="danger" onClick={handleLogoutConfirm} />
                <Button text="Cancel" color="secondary" onClick={() => setShowLogoutModal(false)} />
                </div>
            </div>
            </div>
        </div>
        )}
    </div>
  );
}
