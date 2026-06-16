"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './recruiterDashboard.module.css';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import Badge from '@/components/Badge';
import { useAuth } from '@/context/AuthContext';

interface Stats {
    activeListings: number;
    totalApplicants: number;
    shortlisted: number;
    hired: number;
}

interface Applicant {
    id: number;
    status: string;
    match_score: number;
    name: string;
    email: string;
    skills: Record<string, string[]>;
    job_title: string;
    company: string;
    created_at: string;
}

export default function RecruiterDashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState<Stats>({ activeListings: 0, totalApplicants: 0, shortlisted: 0, hired: 0 });
    const [applicants, setApplicants] = useState<Applicant[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch('/api/recruiter/stats').then(r => r.ok ? r.json() : { activeListings: 0, totalApplicants: 0, shortlisted: 0, hired: 0 }),
            fetch('/api/recruiter/applicants').then(r => r.ok ? r.json() : []),
        ]).then(([statsData, applicantsData]) => {
            setStats(statsData);
            setApplicants(applicantsData);
        }).finally(() => setLoading(false));
    }, []);

    const topCandidates = applicants
        .filter(a => a.status !== 'rejected')
        .sort((a, b) => b.match_score - a.match_score)
        .slice(0, 2);

    if (loading) {
        return (
            <div className={styles.dashboard} style={{ justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>Loading dashboard...</div>
            </div>
        );
    }

    return (
        <div className={styles.dashboard}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.greeting}>Welcome, <span className="text-gradient-gold">{user?.name || 'Recruiter'}</span></h1>
                    <p className={styles.subtitle}>Here&apos;s what is happening with your job postings today.</p>
                </div>
                <Link href="/recruiter/post">
                    <GlassButton variant="primary" style={{ padding: '0.75rem 2rem' }}>+ Post a New Job</GlassButton>
                </Link>
            </header>

            <div className={styles.statsGrid}>
                <GlassCard className={styles.statCard} glow>
                    <div className={`${styles.statValue} ${styles.statValueGold}`}>{stats.activeListings}</div>
                    <div className={styles.statLabel}>Active Listings</div>
                </GlassCard>
                <GlassCard className={styles.statCard} glow>
                    <div className={styles.statValue}>{stats.totalApplicants}</div>
                    <div className={styles.statLabel}>Total Applicants</div>
                </GlassCard>
                <GlassCard className={styles.statCard} glow>
                    <div className={styles.statValue}>{stats.shortlisted}</div>
                    <div className={styles.statLabel}>Shortlisted</div>
                </GlassCard>
                <GlassCard className={styles.statCard} glow>
                    <div className={styles.statValue}>{stats.hired}</div>
                    <div className={styles.statLabel}>Hired</div>
                </GlassCard>
            </div>

            <div className={styles.gridContent}>
                <GlassCard className={styles.sectionCard}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Recent Applicants</h2>
                        <Link href="/recruiter/review" className="hover-glow text-gradient-gold" style={{ fontSize: '0.875rem', fontWeight: 600 }}>View All</Link>
                    </div>

                    {applicants.length > 0 ? (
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
                                {applicants.slice(0, 5).map((app) => (
                                    <tr key={app.id}>
                                        <td>
                                            <div className={styles.applicantInfo}>
                                                <div className={styles.applicantAvatar}>{app.name[0]}</div>
                                                <div>
                                                    <div className={styles.applicantName}>{app.name}</div>
                                                    <div className={styles.applicantRole}>{app.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ fontWeight: 500 }}>{app.job_title}</td>
                                        <td>
                                            <Badge variant={app.status === 'interviewing' ? 'success' : app.status === 'offered' ? 'gold' : 'dark'}>
                                                {app.status === 'applied' ? 'New' : app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                            </Badge>
                                        </td>
                                        <td><Badge variant="gold">{app.match_score}%</Badge></td>
                                        <td>
                                            <Link href="/recruiter/review" className={styles.actionBtn}>➔</Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                            No applicants yet. <Link href="/recruiter/post" className="text-gradient-gold">Post a job</Link> to get started.
                        </div>
                    )}
                </GlassCard>

                <GlassCard className={styles.sectionCard}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Top Candidates Spotlight</h2>
                    </div>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>AI-recommended candidates based on your open roles.</p>

                    <div className={styles.spotlightList}>
                        {topCandidates.map((c) => {
                            const topSkills = Object.values(c.skills).flat().slice(0, 2);
                            return (
                                <div key={c.id} className={styles.spotlightCard}>
                                    <div className={styles.applicantAvatar} style={{ width: '48px', height: '48px' }}>{c.name[0]}</div>
                                    <div className={styles.spotlightInfo}>
                                        <div className={styles.spotlightName}>{c.name}</div>
                                        <div className={styles.spotlightScore}>⭐ {c.match_score}% Match for {c.job_title}</div>
                                        <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                                            {topSkills.map(s => <Badge key={s}>{s}</Badge>)}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {topCandidates.length === 0 && (
                            <div style={{ padding: '1rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                                No candidates to spotlight yet.
                            </div>
                        )}

                        <Link href="/recruiter/review">
                            <GlassButton variant="outline" style={{ marginTop: '0.5rem' }}>View All Recommendations</GlassButton>
                        </Link>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
}
