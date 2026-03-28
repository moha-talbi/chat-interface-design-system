import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// merege tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface AvatarProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt?: string;
  size?: "sm" | "md" | "lg" | "xl" | "xxl" | "xxxl";
  isBordered?: boolean;
  color?: "default" | "primary" | "success" | "danger";
  className?: string;
}

export default function Avatar({src, alt = "avatar", size = "md", isBordered = false, color = "default", className, ...props
}: AvatarProps) {
  
    const sizeClasses = {
        sm: "w-8 h-8 text-xs",
        md: "w-10 h-10 text-sm",
        lg: "w-14 h-14 text-base",
        xl: "w-20 h-20 text-xl",
        xxl: "w-24 h-24 text-xl",
        xxxl: "w-30 h-30 text-xl",
    };

    const colorClasses = {
        default: "ring-gray-400",
        primary: "ring-[rgb(var(--color-primary))]",
        success: "ring-green-500",
        danger: "ring-red-500",
    };

    return (
        <div
            className={cn(
            "relative inline-block rounded-full overflow-hidden bg-green-800",
            sizeClasses[size],
            
            isBordered && "ring-2 ring-offset-[rgb(var(--color-surface-card))]",
            isBordered && colorClasses[color],
            
            className
            )}
        >
            <img
            src={src && src.trim() ? src : `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(alt)}`}
            alt={alt}
            className="h-full w-full object-cover transition-transform hover:scale-110"
            {...props}
            />
        </div>
    );
}