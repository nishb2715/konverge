import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'gold' | 'dark' | 'success' | 'danger';
}

export default function Badge({ children, variant = 'dark' }: BadgeProps) {
    let style: React.CSSProperties = {
        padding: '0.25rem 0.75rem',
        borderRadius: 'var(--radius-full)',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.25rem',
        whiteSpace: 'nowrap',
    };

    if (variant === 'gold') {
        style = { ...style, backgroundColor: 'rgba(212, 160, 23, 0.15)', color: 'var(--color-accent-gold)', border: '1px solid rgba(212, 160, 23, 0.3)' };
    } else if (variant === 'success') {
        style = { ...style, backgroundColor: 'rgba(34, 197, 94, 0.15)', color: '#4ade80', border: '1px solid rgba(34, 197, 94, 0.3)' };
    } else if (variant === 'danger') {
        style = { ...style, backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.3)' };
    } else {
        style = { ...style, backgroundColor: 'rgba(255, 255, 255, 0.05)', color: 'var(--color-text-muted)', border: '1px solid var(--color-glass-border)' };
    }

    return (
        <span style={style}>
            {children}
        </span>
    );
}
