import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export default function Input({ label, error, className = '', ...props }: InputProps) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
            {label && <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>{label}</label>}
            <input
                className={`glass-panel focus-glow ${className}`}
                style={{
                    padding: '0.875rem 1rem',
                    color: 'var(--color-text-main)',
                    border: error ? '1px solid red' : '1px solid var(--color-glass-border)',
                    outline: 'none',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: 'var(--radius-sm)',
                    transition: 'var(--transition-smooth)'
                }}
                {...props}
            />
            {error && <span style={{ color: 'red', fontSize: '0.75rem' }}>{error}</span>}
        </div>
    );
}
