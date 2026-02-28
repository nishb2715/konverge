import React, { HTMLAttributes } from 'react';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    glow?: boolean;
}

export default function GlassCard({ children, className = '', glow = false, ...props }: GlassCardProps) {
    return (
        <div className={`glass-panel ${glow ? 'hover-glow' : ''} ${className}`} {...props}>
            {children}
        </div>
    );
}
