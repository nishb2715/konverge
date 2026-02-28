"use client";

import React from 'react';
import Link from 'next/link';
import styles from './recruiterDashboard.module.css';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import Badge from '@/components/Badge';

export default function RecruiterDashboard() {
    return (
        <div className={styles.dashboard}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.greeting}>Welcome, <span className="text-gradient-gold">Netflix Recruiter</span></h1>
                    <p className={styles.subtitle}>Here&apos;s what is happening with your job postings today.</p>
                </div>
                <Link href="/recruiter/post">
                    <GlassButton variant="primary" style={{ padding: '0.75rem 2rem' }}>+ Post a New Job</GlassButton>
                </Link>
            </header>

            <div className={styles.statsGrid}>
                <GlassCard className={styles.statCard} glow>
                    <div className={`${styles.statValue} ${styles.statValueGold}`}>4</div>
                    <div className={styles.statLabel}>Active Listings</div>
                </GlassCard>
                <GlassCard className={styles.statCard} glow>
                    <div className={styles.statValue}>1,248</div>
                    <div className={styles.statLabel}>Total Applicants</div>
                </GlassCard>
                <GlassCard className={styles.statCard} glow>
                    <div className={styles.statValue}>32</div>
                    <div className={styles.statLabel}>Shortlisted</div>
                </GlassCard>
                <GlassCard className={styles.statCard} glow>
                    <div className={styles.statValue}>8</div>
                    <div className={styles.statLabel}>Hired</div>
                </GlassCard>
            </div>

            <div className={styles.gridContent}>
                <GlassCard className={styles.sectionCard}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Recent Applicants</h2>
                        <Link href="/recruiter/review" className="hover-glow text-gradient-gold" style={{ fontSize: '0.875rem', fontWeight: 600 }}>View All</Link>
                    </div>

                    <table className={styles.applicantsTable}>
                        <thead>
                            <tr>
                                <th>Candidate</th>
                                <th>Applied For</th>
                                <th>Status</th>
                                <th>AI Match</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <div className={styles.applicantInfo}>
                                        <div className={styles.applicantAvatar}>A</div>
                                        <div>
                                            <div className={styles.applicantName}>Alex Developer</div>
                                            <div className={styles.applicantRole}>B.S. Computer Science</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ fontWeight: 500 }}>Frontend Intern</td>
                                <td><Badge variant="dark">New</Badge></td>
                                <td><Badge variant="gold">98%</Badge></td>
                                <td>
                                    <Link href="/recruiter/review" className={styles.actionBtn}>➔</Link>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <div className={styles.applicantInfo}>
                                        <div className={styles.applicantAvatar}>S</div>
                                        <div>
                                            <div className={styles.applicantName}>Sarah Jennings</div>
                                            <div className={styles.applicantRole}>Web Designer</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ fontWeight: 500 }}>UI Engineer</td>
                                <td><Badge variant="success">Interviewing</Badge></td>
                                <td><Badge variant="gold">92%</Badge></td>
                                <td>
                                    <Link href="/recruiter/review" className={styles.actionBtn}>➔</Link>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <div className={styles.applicantInfo}>
                                        <div className={styles.applicantAvatar}>M</div>
                                        <div>
                                            <div className={styles.applicantName}>Michael Chang</div>
                                            <div className={styles.applicantRole}>Full Stack Dev</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ fontWeight: 500 }}>Frontend Intern</td>
                                <td><Badge variant="dark">Reviewed</Badge></td>
                                <td><Badge variant="success">85%</Badge></td>
                                <td>
                                    <Link href="/recruiter/review" className={styles.actionBtn}>➔</Link>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </GlassCard>

                <GlassCard className={styles.sectionCard}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Top Candidates Spotlight</h2>
                    </div>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>AI-recommended candidates based on your open roles.</p>

                    <div className={styles.spotlightList}>
                        <div className={styles.spotlightCard}>
                            <div className={styles.applicantAvatar} style={{ width: '48px', height: '48px' }}>E</div>
                            <div className={styles.spotlightInfo}>
                                <div className={styles.spotlightName}>Emily Chen</div>
                                <div className={styles.spotlightScore}>⭐ 99% Match for Frontend Intern</div>
                                <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                                    <Badge>React</Badge>
                                    <Badge>TypeScript</Badge>
                                </div>
                            </div>
                        </div>

                        <div className={styles.spotlightCard}>
                            <div className={styles.applicantAvatar} style={{ width: '48px', height: '48px' }}>D</div>
                            <div className={styles.spotlightInfo}>
                                <div className={styles.spotlightName}>David Kim</div>
                                <div className={styles.spotlightScore}>⭐ 96% Match for UI Engineer</div>
                                <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                                    <Badge>Figma</Badge>
                                    <Badge>CSS</Badge>
                                </div>
                            </div>
                        </div>

                        <GlassButton variant="outline" style={{ marginTop: '0.5rem' }}>View All Recommendations</GlassButton>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
}
