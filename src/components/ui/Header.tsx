"use client";

import Link from "next/link";
import React, { useState } from 'react';
import { Home, MessageCircle, Users, Bell, Settings, User, Search, LogOut, Menu, X } from "lucide-react";
import { useNotifications } from "@/lib/notification-context";
import { useChatBadge } from "@/lib/chat-badge-context";

interface HeaderProps {
  onLogoutClick: () => void;
}

export default function Header({ onLogoutClick }: HeaderProps) {
    const { totalBadge } = useNotifications();
    const { unreadMessages } = useChatBadge();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const closeAndLogout = () => {
        setSidebarOpen(false);
        onLogoutClick();
    };

    return (
        <>
        <header className="fixed top-0 left-0 w-full z-[100] border-b border-white/10 bg-black/30 backdrop-blur-xl">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

            <h1 className="font-[Orbitron] tracking-widest text-emerald-400">
                CHAT.APP
            </h1>

            <nav className="hidden md:flex items-center gap-3 md:gap-6 text-white/70">

                <NavItem href="/home" icon={<Home size={18} />} />

                <NavItem href="/search" icon={<Search size={18} />} />

                <Link
                  href="/chat"
                  className="relative hover:text-emerald-400 transition-colors flex items-center gap-2"
                >
                  <MessageCircle size={18} />
                  {unreadMessages > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500 text-[#0d1a18] text-[9px] font-bold leading-none">
                      {unreadMessages > 9 ? "9+" : unreadMessages}
                    </span>
                  )}
                </Link>

                <NavItem href="/friends" icon={<Users size={18} />} />

                <Link
                  href="/notifications"
                  className="relative hover:text-emerald-400 transition-colors flex items-center gap-2"
                >
                  <Bell size={18} />
                  {totalBadge > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500 text-[#0d1a18] text-[9px] font-bold leading-none">
                      {totalBadge > 9 ? "9+" : totalBadge}
                    </span>
                  )}
                </Link>

                <NavItem href="/settings" icon={<Settings size={18} />} />

                <NavItem href="/profile" icon={<User size={18} />} />

                <button
                  className="hover:text-red-400 transition-colors"
                  onClick={onLogoutClick}
                  aria-label="Sign out"
                >
                  <LogOut size={18} />
                </button>

            </nav>

            <button
              className="md:hidden text-white/70 hover:text-emerald-400 transition-colors"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            </div>
        </header>

        {sidebarOpen && (
          <div
            className="fixed inset-0 z-[199] bg-black/50 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside
          className={`fixed inset-y-0 right-0 z-[200] w-72 flex flex-col bg-black/70 backdrop-blur-xl border-l border-white/10 transition-transform duration-300 ease-in-out md:hidden ${
            sidebarOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <h2 className="font-[Orbitron] tracking-widest text-emerald-400 text-sm">
              CHAT.APP
            </h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-white/60 hover:text-white transition-colors"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto py-4 text-white/70">

            <SidebarItem href="/home" icon={<Home size={18} />} label="Home" onClick={() => setSidebarOpen(false)} />
            <SidebarItem href="/search" icon={<Search size={18} />} label="Search" onClick={() => setSidebarOpen(false)} />

            <Link
              href="/chat"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-5 py-3 hover:text-emerald-400 hover:bg-white/5 transition-colors"
            >
              <span className="relative">
                <MessageCircle size={18} />
                {unreadMessages > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500 text-[#0d1a18] text-[9px] font-bold leading-none">
                    {unreadMessages > 9 ? "9+" : unreadMessages}
                  </span>
                )}
              </span>
              <span className="text-sm">Chat</span>
              {unreadMessages > 0 && (
                <span className="ml-auto flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                  {unreadMessages > 9 ? "9+" : unreadMessages}
                </span>
              )}
            </Link>

            <SidebarItem href="/friends" icon={<Users size={18} />} label="Friends" onClick={() => setSidebarOpen(false)} />

            <Link
              href="/notifications"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-5 py-3 hover:text-emerald-400 hover:bg-white/5 transition-colors"
            >
              <span className="relative">
                <Bell size={18} />
                {totalBadge > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500 text-[#0d1a18] text-[9px] font-bold leading-none">
                    {totalBadge > 9 ? "9+" : totalBadge}
                  </span>
                )}
              </span>
              <span className="text-sm">Notifications</span>
              {totalBadge > 0 && (
                <span className="ml-auto flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                  {totalBadge > 9 ? "9+" : totalBadge}
                </span>
              )}
            </Link>

            <SidebarItem href="/settings" icon={<Settings size={18} />} label="Settings" onClick={() => setSidebarOpen(false)} />
            <SidebarItem href="/profile" icon={<User size={18} />} label="Profile" onClick={() => setSidebarOpen(false)} />
          </nav>

          <div className="border-t border-white/10 p-4">
            <button
              onClick={closeAndLogout}
              className="flex items-center gap-3 w-full px-3 py-3 rounded-lg text-white/60 hover:text-red-400 hover:bg-red-500/5 transition-colors"
            >
              <LogOut size={18} />
              <span className="text-sm">Sign Out</span>
            </button>
          </div>
        </aside>
        </>
    );
}

function NavItem({
  href,
  icon,
}: {
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="hover:text-emerald-400 transition-colors flex items-center gap-2"
    >
      {icon}
    </Link>
  );
}

function SidebarItem({
  href,
  icon,
  label,
  onClick,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-3 px-5 py-3 hover:text-emerald-400 hover:bg-white/5 transition-colors"
    >
      {icon}
      <span className="text-sm">{label}</span>
    </Link>
  );
}
