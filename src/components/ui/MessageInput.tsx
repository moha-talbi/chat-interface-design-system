import React, { useRef, useState } from "react";
import { Send } from "lucide-react";

export default function MessageInput({
  onSend,
  onTyping,
  onStopTyping,
  typingLabel,
}: {
  onSend: (msg: string) => void;
  onTyping?: () => void;
  onStopTyping?: () => void;
  typingLabel?: string;
}) {
  const [msg, setMsg] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (!msg.trim()) return;
    onSend(msg);
    setMsg("");
    onStopTyping?.();
  };

  const openFileManager = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 via-black/30 to-transparent pt-6 pb-4 px-4">

      {/* Typing indicator row — sits naturally above the pill */}
      <div className={`flex items-center gap-2 px-2 pb-2 transition-all duration-200 ${typingLabel ? 'opacity-100' : 'opacity-0 pointer-events-none h-0 pb-0 overflow-hidden'}`}>
        {/* Animated dots */}
        <span className="flex gap-[3px] items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/70 animate-bounce [animation-delay:0ms]" />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/70 animate-bounce [animation-delay:120ms]" />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/70 animate-bounce [animation-delay:240ms]" />
        </span>
        <span className="text-xs text-white/50">
          <span className="text-white/70 font-medium">{typingLabel}</span> is typing
        </span>
      </div>

      {/* Input pill */}
      <div className="flex items-center gap-2 bg-[#1a2c28] p-2 rounded-full border border-white/10 shadow-2xl">

        <input
          type="text"
          value={msg}
          onChange={(e) => { setMsg(e.target.value); onTyping?.(); }}
          onBlur={() => onStopTyping?.()}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type your message..."
          className="flex-1 bg-transparent text-white placeholder-white/30 outline-none px-2 text-sm"
        />

        <button
          onClick={handleSend}
          className="p-3 bg-[rgb(var(--color-primary))] rounded-full text-[#0d1a18] hover:scale-105 active:scale-95 transition-all"
        >
          <Send />
        </button>
      </div>
    </div>
  );
}