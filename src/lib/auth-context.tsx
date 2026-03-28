"use client";

import React, { createContext, useContext, ReactNode } from "react";

interface User {
  id: string;
  username: string;
  email: string;
  displayName: string;
  avatar: string;
  onlineStatus: string;
  bio?: string;
  location?: string;
  dateOfBirth?: string;
  gender?: string;
  relationshipStatus?: string;
}

interface AuthContextType {
  user: User;
  isAuthenticated: boolean;
  isInitialized: boolean;
  loading: boolean;
  signin: (credentials: { email: string; password: string }) => void;
  signup: (data: any) => void;
  signout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockCurrentUser: User = {
  id: "current-user",
  username: "mohamed",
  email: "mohamed@example.com",
  displayName: "Mohamed",
  avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=mohamed",
  onlineStatus: "online",
  bio: "Software developer from Morocco 🇲🇦",
  location: "Casablanca, Morocco",
  dateOfBirth: "1995-01-01",
  gender: "Male",
  relationshipStatus: "Single"
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const refreshUser = async () => {
    // Mock implementation for refreshing user data
    await new Promise(resolve => setTimeout(resolve, 100));
  };

  return (
    <AuthContext.Provider
      value={{
        user: mockCurrentUser,
        isAuthenticated: true,
        isInitialized: true,
        loading: false,
        signin: () => {},
        signup: () => {},
        signout: () => {},
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
