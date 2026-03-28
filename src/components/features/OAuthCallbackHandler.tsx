"use client";

import { useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";


export default function OAuthCallbackHandler() {
  const { isInitialized, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isInitialized || !isAuthenticated) return;
    const source = sessionStorage.getItem("oauth_pending");
    if (!source) return;
    sessionStorage.removeItem("oauth_pending");
    // signup → onboarding to set up profile; signin → go straight to app
    router.replace(source === "signup" ? "/onboarding" : "/home");
  }, [isInitialized, isAuthenticated, router]);

  return null;
}
