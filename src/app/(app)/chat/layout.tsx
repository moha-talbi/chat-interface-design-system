"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import ChatContainer from "@/components/chat/ChatContainer";
import SideBare from "@/components/chat/SideBareComponent";
import { Menu } from 'lucide-react';
import { friendships as mockFriendships, conversations as mockConversations } from '@/lib/mock-data';
import { useAuth } from '@/lib/auth-context';
import Avatar from '@/components/ui/Avatar';
import { connectSocket } from '@/lib/socket';
import SearchInput from '@/components/ui/SearchInput';
import { sortUsers } from '@/lib/sort-users';
import { useTranslations } from 'next-intl';

interface FriendshipDto {
  id: string;
  status: string;
  requester: { id: string; username: string; email: string; displayName: string | null; avatar: string | null; onlineStatus: string } | null;
  addressee: { id: string; username: string; email: string; displayName: string | null; avatar: string | null; onlineStatus: string } | null;
}

interface Friend {
  id: string;
  username: string;
  avatar: string;
  displayName?: string;
  onlineStatus?: string;
  lastMessageAt?: Date;
  unreadCount: number;
  isFriend?: boolean;
}

interface NewMessageEvent {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
}

export default function ChatLayout({ children }: { children: React.ReactNode }) {
    const t = useTranslations('Chat');
    const { user: me } = useAuth();
    const router = useRouter();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [friends, setFriends] = useState<Friend[]>([]);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("az");
    const openChatIdRef = useRef<string | null>(null);

    useEffect(() => {
        connectSocket();
    }, []);

    // Load friends + last conversation times, including non-friend conversation partners
    useEffect(() => {
        if (!me) return;

        const lastMsgMap = new Map<string, Date>();
        mockConversations.forEach((c: any) => {
            lastMsgMap.set(c.partner.id, new Date(c.lastMessage.createdAt));
        });

        // Build friend list from friendships
        const friendIds = new Set<string>();
        const list: Friend[] = (mockFriendships as any).map((f: any) => {
            const other = f.requester?.id === me.id ? f.addressee : f.requester;
            if (other?.id) friendIds.add(other.id);
            return {
                id: other?.id ?? '',
                username: other?.username ?? '',
                displayName: other?.displayName || other?.username || '',
                avatar: other?.avatar ?? '',
                onlineStatus: other?.onlineStatus ?? 'offline',
                lastMessageAt: lastMsgMap.get(other?.id ?? ''),
                unreadCount: 0,
                isFriend: true,
            };
        }).filter((f: Friend) => f.id);

        // Add conversation partners who are no longer friends
        mockConversations.forEach((c: any) => {
            const p = c.partner;
            if (!p.id || friendIds.has(p.id)) return;
            list.push({
                id: p.id,
                username: p.username ?? p.id,
                displayName: p.displayName || p.username || p.id,
                avatar: p.avatar ?? '',
                onlineStatus: p.onlineStatus ?? 'offline',
                lastMessageAt: lastMsgMap.get(p.id),
                unreadCount: 0,
                isFriend: false,
            });
        });

        setFriends(list);
    }, [me]);

    // Real-time: update lastMessageAt and unreadCount on new messages
    useEffect(() => {
        if (!me) return;
        const socket = connectSocket();

        const handleNewMessage = (msg: NewMessageEvent) => {
            const otherId = msg.senderId === me.id ? msg.receiverId : msg.senderId;
            const isIncoming = msg.receiverId === me.id;

            setFriends((prev) => prev.map((f) => {
                if (f.id !== otherId) return f;
                const alreadyOpen = openChatIdRef.current === otherId;
                return {
                    ...f,
                    lastMessageAt: new Date(msg.createdAt || Date.now()),
                    unreadCount: isIncoming && !alreadyOpen
                        ? f.unreadCount + 1
                        : f.unreadCount,
                };
            }));
        };

        socket.on("new_message", handleNewMessage);
        return () => { socket.off("new_message", handleNewMessage); };
    }, [me]);

    const openConversation = (friendId: string) => {
        openChatIdRef.current = friendId;
        // Clear unread badge for this friend
        setFriends((prev) => prev.map((f) =>
            f.id === friendId ? { ...f, unreadCount: 0 } : f
        ));
        router.push(`/chat/${friendId}`);
        setIsSidebarOpen(false);
    };

    // Derive sorted/filtered lists from single state
    const isSearching = search.trim().length > 0;

    const filteredFriends = friends.filter((f) => {
        const q = search.toLowerCase();
        return (f.displayName ?? "").toLowerCase().includes(q) || f.username.toLowerCase().includes(q);
    });

    const active = !isSearching
        ? [...friends]
            .filter((f) => f.lastMessageAt)
            .sort((a, b) => b.lastMessageAt!.getTime() - a.lastMessageAt!.getTime())
        : [];

    const others = !isSearching
        ? [...friends]
            .filter((f) => !f.lastMessageAt)
            .sort((a, b) => (a.displayName || a.username).localeCompare(b.displayName || b.username))
        : [];

    const searchResults = isSearching ? sortUsers(filteredFriends, sort) : [];

    const FriendButton = ({ f }: { f: Friend }) => (
        <button
            key={f.id}
            onClick={() => openConversation(f.id)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors text-left w-full group"
        >
            <div className="relative shrink-0">
                <Avatar src={f.avatar} size="md" isBordered={false} />
                <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#142d27] ${
                    f.onlineStatus === 'online' ? 'bg-emerald-400' : 'bg-white/20'
                }`} />
            </div>
            <div className="flex flex-col min-w-0 flex-1">
                <span className={`text-sm font-medium truncate group-hover:text-white ${f.isFriend === false ? 'text-white/40' : 'text-white/80'}`}>
                    {f.displayName || f.username}
                </span>
                <span className="text-xs text-white/30 truncate">@{f.username}</span>
            </div>
            {f.isFriend === false ? (
                <span className="text-white/20 text-xs shrink-0" title="No longer friends">🔒</span>
            ) : f.unreadCount > 0 ? (
                <span className="flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-emerald-500 text-[#0d1a18] text-[9px] font-bold leading-none shrink-0">
                    {f.unreadCount > 9 ? "9+" : f.unreadCount}
                </span>
            ) : null}
        </button>
    );

    return (
        <>
            <button
                className="fixed top-13 left-3 z-50 md:hidden p-2 rounded-full bg-black/30 text-white/70 hover:bg-black/70 transition-colors shadow-lg"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                aria-label="Open sidebar menu"
            >
                <Menu size={28} />
            </button>

            <ChatContainer>
                <SideBare title={t('friends')} isOpen={isSidebarOpen}>
                    <div className="px-3 pb-2">
                        <SearchInput
                            value={search}
                            onChange={setSearch}
                            sortValue={sort}
                            onSortChange={setSort}
                            placeholder={t('searchFriends')}
                        />
                    </div>
                    <div className="flex flex-col overflow-y-auto px-3 pb-4 gap-1">
                        {/* Search results mode */}
                        {isSearching && (
                            searchResults.length === 0
                                ? <p className="text-white/20 text-xs text-center py-6 px-4">{t('noFriendsFound')}</p>
                                : searchResults.map((f) => <FriendButton key={f.id} f={f} />)
                        )}

                        {/* Normal mode */}
                        {!isSearching && active.length === 0 && others.length === 0 && (
                            <p className="text-white/20 text-xs text-center py-6 px-4">
                                {t('noFriendsYet')}
                            </p>
                        )}

                        {!isSearching && (
                            <>
                                {/* Friends with conversations — sorted by latest message */}
                                {active.map((f) => <FriendButton key={f.id} f={f} />)}

                                {/* Divider + Others */}
                                {others.length > 0 && (
                                    <>
                                        {active.length > 0 && (
                                            <div className="flex items-center gap-2 px-2 py-2 mt-1">
                                                <div className="flex-1 h-px bg-white/5" />
                                                <span className="text-white/20 text-xs font-[Orbitron] tracking-widest uppercase">{t('others')}</span>
                                                <div className="flex-1 h-px bg-white/5" />
                                            </div>
                                        )}
                                        {others.map((f) => <FriendButton key={f.id} f={f} />)}
                                    </>
                                )}
                            </>
                        )}
                    </div>

                    <div
                        className="md:hidden absolute inset-0 -z-10 bg-black/50 backdrop-blur-sm"
                        style={{ display: isSidebarOpen ? 'block' : 'none', left: '100%', width: '100vw' }}
                        onClick={() => setIsSidebarOpen(false)}
                    />
                </SideBare>

                <div className="flex-1 overflow-hidden relative p-4">
                    {children}
                </div>
            </ChatContainer>
        </>
    );
}

