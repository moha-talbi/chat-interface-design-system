import React from 'react';
import {Users, Search} from 'lucide-react';
import SearchBare from './SearchBare';

interface SideBareProps {
    children?: React.ReactNode;
    title: string,
    isOpen: boolean;
}

const SideBare: React.FC<SideBareProps> = ({ children, title, isOpen }) => {
    return (
        <aside className={`
            flex flex-col 
            bg-[#142d27] /* Greenish tint from image */
            border-r border-white/5
            transition-all duration-300 ease-in-out
            
            /* Mobile: Overlay logic */
            absolute md:relative z-40 h-full w-72
            ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
            md:w-80
        `}>            
            <div className="p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-emerald-400">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <Users size={18} />
                </div>
                <span className="font-[Orbitron] font-bold tracking-wider text-lg">{title}</span>
            </div>
            
            </div>
                {children}
            </aside>
)
}

export default SideBare;