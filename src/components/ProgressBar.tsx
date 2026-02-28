import React from 'react';

interface ProgressBarProps {
    progress: number; // 0 to 100
    label?: string;
    showValue?: boolean;
}

export default function ProgressBar({ progress, label, showValue = false }: ProgressBarProps) {
    const safeProgress = Math.min(100, Math.max(0, progress));

    return (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {(label || showValue) && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    {label && <span style={{ color: 'var(--color-text-muted)' }}>{label}</span>}
                    {showValue && <span style={{ color: 'var(--color-accent-gold)', fontWeight: 'bold' }}>{safeProgress}%</span>}
                </div>
            )}
            <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--color-bg-secondary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                <div
                    style={{
                        height: '100%',
                        width: `${safeProgress}%`,
                        backgroundColor: 'var(--color-accent-gold)',
                        boxShadow: '0 0 10px rgba(212, 160, 23, 0.8)',
                        transition: 'width 0.5s ease-out'
                    }}
                />
            </div>
        </div>
    );
}
