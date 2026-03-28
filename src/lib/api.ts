// Minimal API file for authentication only
// All other data is now served from mock-data.ts

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

// Authentication API
export const authAPI = {
  signin: async (data: { emailOrUsername: string; password: string }) => {
    const res = await fetch(`${API_BASE}/auth/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Sign in failed");
    return { data: await res.json() };
  },

  signin2fa: async (data: { code: string; tempToken: string }) => {
    const res = await fetch(`${API_BASE}/auth/signin/2fa`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("2FA verification failed");
    return { data: await res.json() };
  },

  signInWithGoogle: (mode: "signin" | "signup") => {
    sessionStorage.setItem("oauth_pending", "true");
    const redirectUri = `${window.location.origin}/${mode}`;
    window.location.href = `${API_BASE}/auth/google?redirectUri=${encodeURIComponent(redirectUri)}`;
  },
};
