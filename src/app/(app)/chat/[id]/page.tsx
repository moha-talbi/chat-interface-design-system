"use client";

import React, { useState, useEffect, useRef } from "react";
import { use } from "react";
import { useRouter } from "next/navigation";
import ChatBubble from "@/components/ui/ChatBubble";
import MessageInput from "@/components/ui/MessageInput";
import Avatar from "@/components/ui/Avatar";
import { messages as mockMessages, users as mockUsers, friendships as mockFriendships } from "@/lib/mock-data";
import { useAuth } from "@/lib/auth-context";
import { connectSocket, getSocket } from "@/lib/socket";
import { useTranslations } from "next-intl";

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
}

interface FriendInfo {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  onlineStatus: string;
}

export default function ChatConversation({ params }: { params: Promise<{ id: string }> }) {
    const { id: receiverId } = use(params);
    const { user: me } = useAuth();
    const router = useRouter();
    const t = useTranslations('Chat');
    const c = useTranslations('Common');
    const [messages, setMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [friend, setFriend] = useState<FriendInfo | null>(null);
    const [isFriend, setIsFriend] = useState(true);
    const bottomRef = useRef<HTMLDivElement>(null);
    const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Load user info and check if they're friends
    useEffect(() => {
        if (!receiverId || !me) return;
        
        const friendship = (mockFriendships as any).find(
            (f: any) => f.requester?.id === receiverId || f.addressee?.id === receiverId
        );
        
        if (friendship) {
            setIsFriend(true);
            const other = friendship.requester?.id === receiverId ? friendship.requester : friendship.addressee;
            if (other) {
                setFriend({ ...other, onlineStatus: other.onlineStatus || 'offline' });
            }
        } else {
            // Not a friend - find user from mock data
            setIsFriend(false);
            const user = mockUsers.find((u) => u.id === receiverId);
            if (user) {
                setFriend({
                    id: user.id,
                    username: user.username,
                    displayName: user.displayName,
                    avatar: user.avatar,
                    onlineStatus: user.onlineStatus || 'offline',
                });
            }
        }
    }, [receiverId, me]);

    // Load message history
    useEffect(() => {
        if (!receiverId || !me) return;
        
        const conversationMessages = mockMessages.filter(
            (msg) =>
                (msg.senderId === me.id && msg.receiverId === receiverId) ||
                (msg.senderId === receiverId && msg.receiverId === me.id)
        );
        
        setMessages(conversationMessages as any);
    }, [receiverId, me]);

    // Connect socket and subscribe to events
    useEffect(() => {
        if (!me || !receiverId) return;
        const socket = connectSocket();

        const handleNewMessage = (msg: Message) => {
            if (
                (msg.senderId === me.id && msg.receiverId === receiverId) ||
                (msg.senderId === receiverId && msg.receiverId === me.id)
            ) {
                setMessages((prev) => {
                    if (prev.some((m) => m.id === msg.id)) return prev;
                    return [...prev, msg];
                });
                setIsTyping(false);
            }
        };

        const handleTyping = (data: { senderId: string }) => {
            if (data.senderId === receiverId) {
                setIsTyping(true);
                if (typingTimeout.current) clearTimeout(typingTimeout.current);
                typingTimeout.current = setTimeout(() => setIsTyping(false), 3000);
            }
        };

        const handleStopTyping = (data: { senderId: string }) => {
            if (data.senderId === receiverId) setIsTyping(false);
        };

        socket.on("new_message", handleNewMessage);
        socket.on("user_typing", handleTyping);
        socket.on("user_stop_typing", handleStopTyping);

        return () => {
            socket.off("new_message", handleNewMessage);
            socket.off("user_typing", handleTyping);
            socket.off("user_stop_typing", handleStopTyping);
        };
    }, [me, receiverId]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const sendMessage = (text: string) => {
        getSocket().emit("send_message", { receiverId, content: text });
    };

    const handleTyping = () => getSocket().emit("typing", { receiverId });
    const handleStopTyping = () => getSocket().emit("stop_typing", { receiverId });

    const formatTime = (iso: string) =>
        new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    return (
        <div className="flex flex-col h-full relative">
            {/* Friend header */}
            {friend && (
                <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-black/20 backdrop-blur-sm shrink-0">
                    <button
                        onClick={() => router.push(`/profile/${friend.username}`)}
                        className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                    >
                        <div className="relative shrink-0">
                            <Avatar src={friend.avatar || "/avatars/default.png"} size="sm" isBordered={false} />
                            <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#142d27] ${
                                friend.onlineStatus === 'online' ? 'bg-emerald-400' : 'bg-white/20'
                            }`} />
                        </div>
                        <div className="flex flex-col text-left">
                            <span className="text-sm font-semibold text-white leading-none">
                                {friend.displayName || friend.username}
                            </span>
                            <span className={`text-xs mt-0.5 ${friend.onlineStatus === 'online' ? 'text-emerald-400' : 'text-white/40'}`}>
                                {friend.onlineStatus === 'online' ? c('online') : c('offline')}
                            </span>
                        </div>
                    </button>
                </div>
            )}

            <div className="flex-1 overflow-y-auto p-4 pb-28 space-y-1 scrollbar-hide">
                {messages.length === 0 && (
                    <p className="text-white/20 text-center text-sm py-10">
                        {t('noMessages')}
                    </p>
                )}
                {messages.map((msg) => (
                    <ChatBubble
                        key={msg.id}
                        message={msg.content}
                        isSender={msg.senderId === me?.id}
                        time={formatTime(msg.createdAt)}
                        avatar={msg.senderId === me?.id
                            ? (me?.avatar || "/avatars/default.jpg")
                            : (friend?.avatar || "/avatars/default.jpg")}
                    />
                ))}

                <div ref={bottomRef} />
            </div>

            {isFriend ? (
                <MessageInput
                    onSend={sendMessage}
                    onTyping={handleTyping}
                    onStopTyping={handleStopTyping}
                    typingLabel={isTyping ? (friend?.displayName || friend?.username) : undefined}
                />
            ) : (
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 via-black/30 to-transparent pt-6 pb-4 px-4">
                    <div className="flex items-center justify-center gap-2 bg-[#1a2c28] px-4 py-3 rounded-full border border-white/10 text-white/40 text-sm">
                        {t('notFriendsAnymore')}
                    </div>
                </div>
            )}
        </div>
    );
}
