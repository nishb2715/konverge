"use client";

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import styles from './jobDetail.module.css';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import Badge from '@/components/Badge';
import ProgressBar from '@/components/ProgressBar';

interface JobDetail {
    id: number;
    title: string;
    company: string;
    location: string;
    type: string;
    description: string;
    skills: string[];
    salary: string;
    duration: string;
    logo: string;
    logo_bg: string;
    deadline: string;
    matchScore: number;
    hasApplied: boolean;
    similarJobs: Array<{ id: number; title: string; company: string; location: string }>;
}

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [job, setJob] = useState<JobDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [applied, setApplied] = useState(false);
    const [applyMsg, setApplyMsg] = useState("");

    useEffect(() => {
        fetchJob();
    }, [id]);

    const fetchJob = async () => {
        try {
            const res = await fetch(`/api/jobs/${id}`);
            if (res.ok) {
                const data = await res.json();
                setJob(data);
                setApplied(data.hasApplied);
            }
        } catch (err) {
            console.error("Failed to fetch job:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async () => {
        setApplying(true);
        setApplyMsg("");
        try {
            const res = await fetch(`/api/jobs/${id}/apply`, { method: "POST" });
            const data = await res.json();
            if (res.ok) {
                setApplied(true);
                setApplyMsg(`✅ ${data.message} Match: ${data.matchScore}%`);
            } else {
                setApplyMsg(`⚠️ ${data.error}`);
            }
        } catch {
            setApplyMsg("❌ Failed to apply. Please try again.");
        } finally {
            setApplying(false);
        }
    };

    const getTimeRemaining = (deadline: string) => {
        const now = new Date();
        const dl = new Date(deadline);
        const diff = dl.getTime() - now.getTime();
        if (diff <= 0) return "Expired";
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        if (days > 0) return `${days}d ${hours}h left`;
        return `${hours}h ${mins}m left`;
    };

    const getDeadlineProgress = (deadline: string) => {
        const now = new Date();
        const dl = new Date(deadline);
        const total = 30 * 24 * 60 * 60 * 1000; // assume 30 day posting
        const remaining = dl.getTime() - now.getTime();
        return Math.max(0, Math.min(100, ((total - remaining) / total) * 100));
    };

    if (loading) {
        return (
            <div className={styles.container} style={{ justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>Loading job details...</div>
            </div>
        );
    }

    if (!job) {
        return (
            <div className={styles.container} style={{ justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>Job not found.</div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <main className={styles.mainColumn}>
                <GlassCard className={styles.headerCard} glow>
                    <div className={styles.headerTop}>
                        <div>
                            <h1 className={styles.jobTitle}>{job.title}</h1>
                            <div className={styles.companyName}>{job.company} • {job.location} • {job.salary}</div>
                        </div>
                        <GlassButton
                            variant="primary"
                            style={{
                                padding: '0.75rem 2.5rem',
                                fontSize: '1.125rem',
                                opacity: applied || applying ? 0.7 : 1,
                            }}
                            onClick={handleApply}
                        >
                            {applied ? "✅ Applied" : applying ? "Applying..." : "1-Click Apply"}
                        </GlassButton>
                    </div>

                    {applyMsg && (
                        <div style={{
                            padding: '0.75rem 1rem',
                            borderRadius: '0.5rem',
                            background: applyMsg.startsWith('✅') ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                            color: applyMsg.startsWith('✅') ? '#22c55e' : '#ef4444',
                            fontSize: '0.875rem',
                            marginTop: '0.5rem',
                        }}>
                            {applyMsg}
                        </div>
                    )}

                    <div className={styles.urgencyBarContainer}>
                        <span className={styles.urgencyText}>🔥 {getDeadlineProgress(job.deadline) > 70 ? 'Expiring Soon!' : 'Open'}</span>
                        <div style={{ flex: 1, width: '100%' }}>
                            <ProgressBar progress={getDeadlineProgress(job.deadline)} />
                        </div>
                        <span className={styles.urgencyText}>{getTimeRemaining(job.deadline)}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {job.skills.map((s: string) => <Badge key={s}>{s}</Badge>)}
                    </div>
                </GlassCard>

                <GlassCard className={styles.descriptionSection}>
                    <h2 className={styles.sectionTitle}>Job Description</h2>
                    <div className={styles.textContent}>
                        {job.description.split('\n').map((line, i) => {
                            if (line.startsWith('•')) {
                                return <li key={i} style={{ marginLeft: '1rem' }}>{line.substring(1).trim()}</li>;
                            }
                            if (line.trim() === '') return <br key={i} />;
                            if (line.endsWith(':')) return <h3 key={i}>{line}</h3>;
                            return <p key={i}>{line}</p>;
                        })}
                    </div>
                </GlassCard>
            </main>

            <aside className={styles.sideColumn}>
                <GlassCard className={styles.matchCard} glow>
                    <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>Your Match Score</div>
                    <div className={styles.matchScoreNumber}>{job.matchScore}%</div>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem', marginTop: '0.5rem' }}>
                        Your skills match the requirements for this role.
                    </p>
                </GlassCard>

                <GlassCard className={styles.companyCard}>
                    <div className={styles.companyHeader}>
                        <div className={styles.companyLogoBig} style={{ background: job.logo_bg, color: '#fff' }}>{job.logo}</div>
                        <div>
                            <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{job.company}</div>
                            <a href="#" className="hover-glow text-gradient-gold" style={{ fontSize: '0.875rem', fontWeight: 600 }}>View Company Profile</a>
                        </div>
                    </div>
                    <div className={styles.companyDetail}>
                        <div><strong style={{ color: 'var(--color-text-main)' }}>Type:</strong> {job.type === 'fulltime' ? 'Full-time' : job.type === 'internship' ? 'Internship' : job.type}</div>
                        {job.duration && <div><strong style={{ color: 'var(--color-text-main)' }}>Duration:</strong> {job.duration}</div>}
                        <div><strong style={{ color: 'var(--color-text-main)' }}>Deadline:</strong> {new Date(job.deadline).toLocaleDateString()}</div>
                    </div>
                </GlassCard>

                {job.similarJobs && job.similarJobs.length > 0 && (
                    <GlassCard className={styles.similarJobs}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>Similar Jobs</h3>
                        {job.similarJobs.map((sj) => (
                            <div key={sj.id} className={styles.similarJobItem}>
                                <Link href={`/jobs/${sj.id}`}>
                                    <div className={styles.similarJobTitle}>{sj.title}</div>
                                    <div style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>{sj.company} • {sj.location}</div>
                                </Link>
                            </div>
                        ))}
                    </GlassCard>
                )}
            </aside>
        </div>
    );
}
