import React from 'react';

interface ButtonProps{
    text : string,
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void,
    disabled?: boolean,
    color?: 'primary' | 'secondary' | 'danger',
    className?: string,
    children?: React.ReactNode,
    props?: React.ButtonHTMLAttributes<HTMLButtonElement>,
};

const Button: React.FC<ButtonProps> = ({text, color = 'primary', disabled = false, className = '', children, ...props}) => {
    const colorClasses = {
        primary: 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20',
        secondary: 'bg-gray-500/10 hover:bg-gray-500/20 text-gray-400 border border-gray-500/20',
        danger: 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20',
    };

    return (
        <button 
            className={`w-full ${colorClasses[color]} 
                hover:bg-emerald-500/20 text-emerald-400 border 
                border-emerald-500/20 font-[Orbitron] tracking-wider text-xs h-12 
                rounded-[20px]`
                + ` ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
            {...props}
        >
            {children || text}
        </button>
    );
}

export default Button;