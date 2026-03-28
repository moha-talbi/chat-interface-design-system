import React from "react";

interface SearchInputProps {
  value: string;
  onChange: (val: string) => void;
  sortValue: string;
  onSortChange: (val: string) => void;
  placeholder?: string;
}

export default function SearchInput({
    value,
    onChange,
    sortValue,
    onSortChange,
    placeholder = "Search..."
}: SearchInputProps) {
    return (
        <div className="relative w-full group">
            <div className="flex items-center w-full bg-[#0d1a18] border border-white/10 rounded-xl focus-within:border-[rgb(var(--color-primary))] focus-within:ring-1 focus-within:ring-[rgb(var(--color-primary))] transition-all">

                <div className="pl-4 text-white/30">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>

                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-transparent border-none text-white px-3 py-3 outline-none placeholder:text-white/20"
                />

                <div className="h-6 w-[1px] bg-white/10 mx-2" />

                <select
                    value={sortValue}
                    onChange={(e) => onSortChange(e.target.value)}
                    className="bg-transparent text-xs uppercase tracking-wider font-semibold text-white/60 focus:text-[rgb(var(--color-primary))] outline-none border-none py-3 pl-2 pr-8 cursor-pointer appearance-none hover:text-white transition-colors"
                    style={{ backgroundImage: "none" }}
                >
                    <option value="az"     className="bg-[#1a2c28] text-white">A → Z</option>
                    <option value="za"     className="bg-[#1a2c28] text-white">Z → A</option>
                    <option value="online" className="bg-[#1a2c28] text-white">Online First</option>
                </select>

                <div className="absolute right-3 pointer-events-none text-white/30">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>
        </div>
    );
}
