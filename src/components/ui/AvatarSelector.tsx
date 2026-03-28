import React from "react";
import Avatar from "./Avatar";

interface AvatarItem {
  id: string | number;
  src: string;
}

interface AvatarSelectorProps {
  avatars: AvatarItem[];
  selectedId: string | number;
  onSelect: (id: string | number) => void;
}

export default function AvatarSelector({ 
  avatars, 
  selectedId, 
  onSelect 
}: AvatarSelectorProps) {
  
  return (
    <div className="w-full flex flex-col gap-8">
      <span className="text-l flex justify-center uppercase tracking-widest text-white/50 ml-1">
        Choose your Avatar
      </span>
      
      <div className="
        flex gap-4 overflow-x-auto pb-4 
        scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent
      ">
        {avatars.map((avatar) => {
          const isSelected = selectedId === avatar.id;
          
          return (
            <button
              key={avatar.id}
              onClick={() => onSelect(avatar.id)}
              className={`
                relative group rounded-full p-1 transition-all duration-300
                ${isSelected ? "scale-110" : "hover:scale-105 opacity-60 hover:opacity-100"}
              `}
            >
              <Avatar
                src={avatar.src}
                size="lg" 
                isBordered={isSelected} 
                color="primary"
              />
              
              {/* Checkmark  */}
              {isSelected && (
                <div className="absolute bottom-0 right-0 bg-[rgb(var(--color-primary))] rounded-full p-1 border-2 border-[rgb(var(--color-surface-card))]">
                  <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}