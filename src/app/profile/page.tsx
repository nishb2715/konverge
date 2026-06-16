"use client";

import React, { useEffect, useState } from 'react';
import styles from './profile.module.css';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import Badge from '@/components/Badge';
import { useAuth } from '@/context/AuthContext';

interface ProfileData {
    id: number;
    name: string;
    email: string;
    role: string;
    skills: Record<string, string[]>;
    applications: Array<{
        id: number;
        status: string;
        match_score: number;
        created_at: string;
        title: string;
        company: string;
        location: string;
    }>;
}

export default function ProfilePage() {
    const { user, logout } = useAuth();
    const [profile, setProfile] = useState<ProfileData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/profile')
            .then(r => r.ok ? r.json() : null)
            .then(data => setProfile(data))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className={styles.container} style={{ justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>Loading profile...</div>
            </div>
        );
    }

    const allSkills = profile?.skills ? Object.values(profile.skills).flat() : [];
    const profileStrength = Math.min(99, allSkills.length * 5 + 50);

    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'interviewing': return 'success';
            case 'offered':
            case 'hired': return 'gold';
            case 'rejected': return 'danger';
            default: return 'dark';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'applied': return 'Under Review';
            case 'interviewing': return 'Interviewing';
            case 'offered': return 'Offered';
            case 'hired': return 'Hired';
            case 'rejected': return 'Rejected';
            default: return status;
        }
    };

    return (
        <div className={styles.container}>
            <main className={styles.mainColumn}>
                <GlassCard className={styles.sectionCard}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Resume &amp; Documents</h2>
                    </div>
                    <div className={styles.resumeZone}>
                        <div className={styles.uploadIcon}>📄</div>
                        <div className={styles.resumeText}>
                            <strong style={{ color: 'var(--color-text-main)', display: 'block', marginBottom: '0.5rem', fontSize: '1.25rem' }}>Upload your latest resume</strong>
                            PDF, DOCX formats (Max 5MB)
                        </div>
                        <GlassButton variant="outline">Browse Files</GlassButton>
                    </div>
                </GlassCard>

                <GlassCard className={styles.sectionCard}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Skills</h2>
                    </div>
                    <div className={styles.skillsContainer}>
                        {allSkills.length > 0 ? (
                            allSkills.map(skill => (
                                <Badge key={skill} variant="gold">{skill}</Badge>
                            ))
                        ) : (
                            <p style={{ color: 'var(--color-text-muted)' }}>No skills yet. Upload your resume to extract skills automatically.</p>
                        )}
                    </div>
                </GlassCard>

                <GlassCard className={styles.sectionCard}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Application History</h2>
                    </div>
                    <div className={styles.appHistoryList}>
                        {profile?.applications && profile.applications.length > 0 ? (
                            profile.applications.map(app => (
                                <div key={app.id} className={styles.historyItem}>
                                    <div>
                                        <div style={{ fontWeight: 700, marginBottom: '0.375rem', fontSize: '1.125rem' }}>{app.title}</div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                                            {app.company} • Applied on {new Date(app.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </div>
                                    </div>
                                    <Badge variant={getStatusVariant(app.status) as 'dark' | 'gold' | 'success' | 'danger'}>{getStatusLabel(app.status)}</Badge>
                                </div>
                            ))
                        ) : (
                            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                                No applications yet.
                            </div>
                        )}
                    </div>
                </GlassCard>
            </main>

            <aside className={styles.sideColumn}>
                <GlassCard className={styles.profileCard} glow>
                    <div className={styles.avatar}>
                        {(profile?.name || user?.name || 'U')[0].toUpperCase()}
                        <div className={styles.editAvatarBtn}>✏️</div>
                    </div>
                    <h1 className={styles.userName}>{profile?.name || user?.name}</h1>
                    <p className={styles.userHeadline}>{profile?.email || user?.email}</p>
                    <GlassButton variant="primary" style={{ width: '100%' }} onClick={logout}>Logout</GlassButton>
                </GlassCard>

                <GlassCard className={`${styles.sectionCard} ${styles.strengthCard}`} glow>
                    <h2 className={styles.sectionTitle} style={{ textAlign: 'center', border: 'none', marginBottom: '2rem' }}>Profile Strength</h2>
                    <div className={styles.strengthCircle}>
                        <div className={styles.strengthInner}>{profileStrength}%</div>
                    </div>
                    <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.9375rem', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                        A strong profile gets <strong style={{ color: 'var(--color-text-main)' }}>3x more interview requests</strong>.
                    </p>

                    <div style={{ borderTop: '1px solid rgba(212, 160, 23, 0.2)', paddingTop: '2rem' }}>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-text-main)' }}>AI Improvement Tips:</h3>
                        <div className={styles.tipsList}>
                            <div className={styles.tipItem}>
                                <span className={styles.tipIcon}>💡</span>
                                <span>Add a link to your GitHub or Portfolio to increase visibility. <strong className="text-gradient-gold">(+10%)</strong></span>
                            </div>
                            <div className={styles.tipItem}>
                                <span className={styles.tipIcon}>💡</span>
                                <span>Add more relevant tech skills to match more job descriptions. <strong className="text-gradient-gold">(+5%)</strong></span>
                            </div>
                        </div>
                    </div>
                </GlassCard>
            </aside>
        </div>
    );
}
