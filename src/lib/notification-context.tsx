"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { pendingRequests as mockPendingRequests } from "./mock-data";

interface Notification {
  id: string;
  type: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

interface PendingRequest {
  id: string;
  status: string;
  requester: {
    id: string;
    username: string;
    email: string;
    displayName: string | null;
    avatar: string | null;
    onlineStatus: string;
  } | null;
  addressee: any;
}

interface NotificationContextType {
  notifications: Notification[];
  pendingRequests: PendingRequest[];
  pendingRequestCount: number;
  unreadCount: number;
  totalBadge: number;
  addNotification: (type: string, message: string) => void;
  markAsRead: (id: string) => void;
  markAllRead: () => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
  removePendingRequest: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

const mockNotifications: Notification[] = [
  {
    id: "notif-1",
    type: "friend_request",
    message: "Abdel sent you a friend request",
    isRead: false,
    createdAt: "2026-03-26T08:00:00.000Z"
  },
  {
    id: "notif-2",
    type: "message",
    message: "Ahmed sent you a message",
    isRead: false,
    createdAt: "2026-03-26T10:30:00.000Z"
  },
  {
    id: "notif-3",
    type: "like",
    message: "Aissam liked your post",
    isRead: true,
    createdAt: "2026-03-25T16:45:00.000Z"
  }
];

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [pendingRequests, setPendingRequests] = useState<PendingRequest[]>(mockPendingRequests as any);

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const pendingRequestCount = pendingRequests.length;
  const totalBadge = unreadCount + pendingRequestCount;

  const addNotification = (type: string, message: string) => {
    const newNotif: Notification = {
      id: `notif-${Date.now()}`,
      type,
      message,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const removePendingRequest = (id: string) => {
    setPendingRequests(prev => prev.filter(r => r.id !== id));
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        pendingRequests,
        pendingRequestCount,
        unreadCount,
        totalBadge,
        addNotification,
        markAsRead,
        markAllRead,
        removeNotification,
        clearAll,
        removePendingRequest,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications must be used within NotificationProvider");
  }
  return context;
}
