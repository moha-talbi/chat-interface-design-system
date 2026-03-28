// components/UserListItem.tsx
import React, { useState, useRef, useEffect } from "react";
import Avatar from "./Avatar"; // The one we made earlier
import Button from "./Button"; // Your existing button

export interface User {
    id: string | number;
    Avatar: string;
    Username: string;
    FullName: string;
    DateOfBirth: string;
    // status: "online" | "offline";
    Status : string,
    Gender : string,
    age : number,
    RelationshipStatue: string,
    Location : string,
}

interface MenuItem {
  label: string;
  onClick: () => void;
  isDanger?: boolean;
  mobileOnly?: boolean;
}

interface UserListItemProps {
  user: User;
  action?: React.ReactNode;
  menuItems?: MenuItem[];
}

export default function UserListItem({ user, action, menuItems }: UserListItemProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="group flex items-center justify-between p-3 rounded-xl transition-colors hover:bg-white/5 border-b border-white/5 last:border-0">
      
      {/* LEFT: Avatar & Info */}
      <div className="flex items-center gap-4">
        <Avatar 
          src={user.Avatar} 
          alt={user.FullName} 
          size="md" 
          isBordered 
        />
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-white tracking-wide">
            {user.FullName}
          </span>
          <span className="text-xs text-white/40 font-mono">
            @{user.Username}
          </span>
        </div>
      </div>

      {/* RIGHT: Actions & Menu */}
      <div className="flex items-center gap-2">
        
        {/* The Main Action (Add, Block, etc.) passed from parent */}
        {action && (
          <div className="opacity-0 group-hover:opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 max-sm:hidden">
            {action}
          </div>
        )}

        {/* The 3-Dots Menu */}
        {menuItems && menuItems.length > 0 && (
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>

            {/* Dropdown Popover */}
            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-[#1a2c28] border border-white/10 rounded-lg shadow-xl z-50 overflow-hidden py-1 backdrop-blur-xl">
                {menuItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      item.onClick();
                      setIsMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 text-xs uppercase tracking-wider font-semibold transition-colors flex items-center gap-2
                      ${item.mobileOnly ? "sm:hidden" : ""}
                      ${item.isDanger 
                        ? "text-red-400 hover:bg-red-500/10" 
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                      }
                    `}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}