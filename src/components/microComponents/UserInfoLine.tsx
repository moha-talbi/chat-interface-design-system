import React from "react";

interface UserInfoLineProps {
    children ?: React.ReactNode;
    title : string;
    value : string;
}

export default function UserInfoLine({ title, value }: UserInfoLineProps)
{
    return (
        <div className="flex justify-between items-center">
            <span className="text-sm uppercase tracking-wide text-emerald-300">
                {title}
            </span>
            <span className="text-sm text-gray-400">
                {value}
            </span>
        </div>
    );
}