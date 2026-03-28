"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface ChatBadgeContextType {
  unreadCount: number;
  unreadMessages: number;
  setUnreadCount: (count: number) => void;
  incrementUnread: () => void;
  clearUnread: () => void;
}

const ChatBadgeContext = createContext<ChatBadgeContextType | undefined>(undefined);

export function ChatBadgeProvider({ children }: { children: ReactNode }) {
  const [unreadCount, setUnreadCount] = useState(0);

  const incrementUnread = () => setUnreadCount(prev => prev + 1);
  const clearUnread = () => setUnreadCount(0);

  return (
    <ChatBadgeContext.Provider
      value={{
        unreadCount,
        unreadMessages: unreadCount,
        setUnreadCount,
        incrementUnread,
        clearUnread,
      }}
    >
      {children}
    </ChatBadgeContext.Provider>
  );
}

export function useChatBadge() {
  const context = useContext(ChatBadgeContext);
  if (!context) {
    throw new Error("useChatBadge must be used within ChatBadgeProvider");
  }
  return context;
}
