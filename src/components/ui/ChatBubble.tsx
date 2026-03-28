import React from "react";
import Avatar from "@/components/ui/Avatar";

interface Item {
    id: number;
    Avatar : string,
    Username : string,
    FullName : string,
    DateOfBirth : string,
    Status : string,
    Gender : string,
    age : number,
    RelationshipStatue: string,
    Location : string,
}


interface ChatBubbleProps {
  message: string;
  isSender: boolean; // true = me, false = friend
  time: string;
  avatar?: string;
  user?: Item;
  onAvatarClick?: (user: Item) => void;
}

export default function ChatBubble({ message, isSender, time, avatar, user, onAvatarClick }: ChatBubbleProps) {
  return (
    <div className={`flex gap-2 mb-1.5 ${isSender ? "flex-row-reverse" : "flex-row"}`}>
      <div
        className="flex-shrink-0 self-end cursor-pointer"
        onClick={() => user && onAvatarClick?.(user)}
        title={user ? `View ${user.FullName}'s profile` : undefined}
      >
        <Avatar src={avatar} size="sm" isBordered={false} />
      </div>

      <div
        className={`
        max-w-[65%] px-3 py-1.5 rounded-xl text-[13px] leading-snug shadow-sm
        ${isSender
          ? "bg-[rgb(var(--color-primary))] text-[#0d1a18] rounded-br-sm"
          : "bg-white/10 text-white rounded-bl-sm border border-white/5"
        }
      `}
      >
        <p className="break-words whitespace-pre-wrap inline">
          {message}
          <span className="inline-block w-[3rem]" aria-hidden="true" />
        </p>
        <span
          className={`
            float-right clear-both text-[9px] opacity-50 mt-0.5 -mb-0.5 ml-1 select-none whitespace-nowrap
            ${isSender ? "text-black" : "text-white"}
          `}
        >
          {time}
        </span>
      </div>
    </div>
  );
}