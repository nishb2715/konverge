"use client";

import React from 'react';
import styles from './profile.module.css';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import Badge from '@/components/Badge';

export default function ProfilePage() {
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
                    <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: 'var(--radius-sm)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ fontSize: '1.5rem' }}>📄</span>
                            <div>
                                <div style={{ fontWeight: 600, fontSize: '1rem' }}>alex_resume_2026.pdf</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>Updated 2 days ago</div>
                            </div>
                        </div>
                        <GlassButton variant="danger" style={{ padding: '0.5rem 1rem' }}>Remove</GlassButton>
                    </div>
                </GlassCard>

                <GlassCard className={styles.sectionCard}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Skills</h2>
                        <GlassButton variant="outline" style={{ padding: '0.5rem 1rem' }}>Edit Skills</GlassButton>
                    </div>
                    <div className={styles.skillsContainer}>
                        <Badge variant="gold">React</Badge>
                        <Badge variant="gold">TypeScript</Badge>
                        <Badge variant="gold">Next.js</Badge>
                        <Badge variant="dark">Node.js</Badge>
                        <Badge variant="dark">CSS</Badge>
                        <Badge variant="dark">Figma</Badge>
                        <Badge variant="dark">Git</Badge>
                    </div>
                </GlassCard>

                <GlassCard className={styles.sectionCard}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Application History</h2>
                    </div>
                    <div className={styles.appHistoryList}>
                        <div className={styles.historyItem}>
                            <div>
                                <div style={{ fontWeight: 700, marginBottom: '0.375rem', fontSize: '1.125rem' }}>Frontend Intern</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Netflix • Applied on Feb 26, 2026</div>
                            </div>
                            <Badge variant="dark">Under Review</Badge>
                        </div>
                        <div className={styles.historyItem}>
                            <div>
                                <div style={{ fontWeight: 700, marginBottom: '0.375rem', fontSize: '1.125rem' }}>Software Engineer</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Google • Applied on Feb 20, 2026</div>
                            </div>
                            <Badge variant="success">Interviewing</Badge>
                        </div>
                        <div className={styles.historyItem}>
                            <div>
                                <div style={{ fontWeight: 700, marginBottom: '0.375rem', fontSize: '1.125rem' }}>UI Developer</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Apple • Applied on Jan 15, 2026</div>
                            </div>
                            <Badge variant="danger">Rejected</Badge>
                        </div>
                    </div>
                </GlassCard>
            </main>

            <aside className={styles.sideColumn}>
                <GlassCard className={styles.profileCard} glow>
                    <div className={styles.avatar}>
                        A
                        <div className={styles.editAvatarBtn}>✏️</div>
                    </div>
                    <h1 className={styles.userName}>Alex Developer</h1>
                    <p className={styles.userHeadline}>CS Student @ Tech University<br />Aspiring Frontend Engineer</p>
                    <GlassButton variant="primary" style={{ width: '100%' }}>Edit Profile</GlassButton>
                </GlassCard>

                <GlassCard className={`${styles.sectionCard} ${styles.strengthCard}`} glow>
                    <h2 className={styles.sectionTitle} style={{ textAlign: 'center', border: 'none', marginBottom: '2rem' }}>Profile Strength</h2>
                    <div className={styles.strengthCircle}>
                        <div className={styles.strengthInner}>85%</div>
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
                                <span>Add 3 more relevant tech skills to match more job descriptions. <strong className="text-gradient-gold">(+5%)</strong></span>
                            </div>
                        </div>
                    </div>
                </GlassCard>
            </aside>
        </div>
    );
}
