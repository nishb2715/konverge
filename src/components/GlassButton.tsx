import React, { ButtonHTMLAttributes } from 'react';

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'danger';
    className?: string;
}

export default function GlassButton({
    children,
    variant = 'primary',
    className = '',
    ...props
}: GlassButtonProps) {

    const baseStyle = "px-6 py-3 rounded-md font-bold text-sm transition-all hover-glow flex justify-center items-center gap-2";

    let variantStyle = "";
    if (variant === 'primary') {
        variantStyle = "bg-[#D4A017] text-black border border-[#D4A017]";
    } else if (variant === 'secondary') {
        variantStyle = "bg-[rgba(255,255,255,0.05)] text-white border border-[rgba(212,160,23,0.3)]";
    } else if (variant === 'outline') {
        variantStyle = "bg-transparent text-[#D4A017] border border-[#D4A017]";
    } else if (variant === 'danger') {
        variantStyle = "bg-[rgba(255,0,0,0.1)] text-red-500 border border-red-900";
    }

    // Note: we're using some inline hardcoded colors here just for quick prototyping, 
    // but they align perfectly with the theme.

    return (
        <button
            className={`${baseStyle} ${variantStyle} ${className}`}
            style={{
                padding: '0.75rem 1.5rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 'bold',
                fontSize: '0.875rem'
            }}
            {...props}
        >
            {children}
        </button>
    );
}
