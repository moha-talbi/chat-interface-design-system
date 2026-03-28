'use client';

import { createPortal } from "react-dom";
import UserProfile from "@/components/features/UserProfile";
import { ReactNode } from "react";

interface CardOverlayProps {
    children ?: React.ReactNode;
    onClose?: () => void;
}

export default function CardOverlay({ children, onClose }: CardOverlayProps) {
    if (typeof window === "undefined") return null;

    return createPortal(
    <div
        className="
        fixed inset-0
        z-[9999]
        flex items-start justify-center
        pt-24
        "
    >
        {/* backdrop */}
        <div
        className="absolute w-full inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        />

        {/* card */}
        <div className="relative z-10 w-full flex justify-center">
            <div
                className="
                relative
                w-[95%] md:w-[66%] lg:w-[45%] xl:w-[50%]
                min-h-[320px] lg:min-h-[420px]

                mx-auto
                grid gap-0
                rounded-2xl
                overflow-hidden
                text-lg md:text-xl
                bg-gradient-to-br from-[#0b1f1b]/80 via-[#0f2d27]/70 to-[#040d0c]/90
                backdrop-blur-2xl
                border border-white/10
                shadow-[0_20px_60px_rgba(0,0,0,0.6)]
                "
            >

                <div className="
                absolute inset-0
                rounded-2xl
                pointer-events-none
                border border-emerald-400/30
                shadow-[inset_0_0_40px_rgba(0,255,170,0.05)]
                "/>
                {children}
            {/* <UserProfile UserData={user} /> */}
            </div>
        </div>
    </div>,
        document.body
    );
}
