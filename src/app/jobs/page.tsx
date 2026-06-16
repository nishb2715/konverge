"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./jobs.module.css";
import GlassCard from "@/components/GlassCard";
import GlassButton from "@/components/GlassButton";
import Input from "@/components/Input";
import Badge from "@/components/Badge";

interface Job {
    id: number;
    title: string;
    company: string;
    location: string;
    type: string;
    skills: string[];
    salary: string;
    duration: string;
    logo: string;
    logo_bg: string;
    deadline: string;
    matchScore?: number;
}

interface Question {
    text: string;
    difficulty: string;
}

export default function JobListing() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [prepJobTitle, setPrepJobTitle] = useState<string | null>(null);
    const [prepSkills, setPrepSkills] = useState<string[]>([]);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [questionsLoading, setQuestionsLoading] = useState(false);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await fetch("/api/jobs");
            if (res.ok) {
                const data = await res.json();
                setJobs(data);
            }
        } catch (err) {
            console.error("Failed to load jobs:", err);
        } finally {
            setLoading(false);
        }
    };

    const openPrep = async (title: string, skills: string[]) => {
        setPrepJobTitle(title);
        setPrepSkills(skills);
        setQuestionsLoading(true);
        setQuestions([]);

        try {
            const res = await fetch("/api/interview-prep", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ jobTitle: title, skills }),
            });
            if (res.ok) {
                const data = await res.json();
                setQuestions(Array.isArray(data) ? data : []);
            }
        } catch (err) {
            console.error("Failed to load questions:", err);
        } finally {
            setQuestionsLoading(false);
        }
    };

    const closePrep = () => {
        setPrepJobTitle(null);
        setQuestions([]);
    };

    const getTimeRemaining = (deadline: string) => {
        const now = new Date();
        const dl = new Date(deadline);
        const diff = dl.getTime() - now.getTime();
        if (diff <= 0) return "Expired";
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        if (days > 0) return `${days}d ${hours}h left`;
        return `${hours}h left`;
    };

    // Split jobs: first is "expiring soon" (closest deadline), rest are "all roles"
    const sortedJobs = [...jobs].sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
    const expiringJob = sortedJobs.length > 0 ? sortedJobs[0] : null;
    const otherJobs = sortedJobs.slice(1);

    if (loading) {
        return (
            <div className={styles.container} style={{ justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
                    Loading jobs...
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            {/* Filter Sidebar */}
            <aside className={styles.filters}>
                <GlassCard style={{ padding: '2rem', position: 'sticky', top: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem' }}>Filters</h2>

                    <div className={styles.filterSection}>
                        <div className={styles.filterTitle}>Role Type</div>
                        <label className={styles.filterLabel}><input type="checkbox" defaultChecked /> Full-time</label>
                        <label className={styles.filterLabel}><input type="checkbox" defaultChecked /> Internship</label>
                        <label className={styles.filterLabel}><input type="checkbox" /> Contract</label>
                        <label className={styles.filterLabel}><input type="checkbox" /> Freelance</label>
                    </div>

                    <div className={styles.filterSection}>
                        <div className={styles.filterTitle}>Location</div>
                        <label className={styles.filterLabel}><input type="checkbox" defaultChecked /> Remote</label>
                        <label className={styles.filterLabel}><input type="checkbox" /> Hybrid</label>
                        <label className={styles.filterLabel}><input type="checkbox" /> On-site</label>
                    </div>

                    <div className={styles.filterSection}>
                        <div className={styles.filterTitle}>Skills Required</div>
                        <Input placeholder="e.g. React, Python" style={{ padding: '0.75rem', fontSize: '0.9375rem' }} />
                    </div>

                    <div className={styles.filterSection}>
                        <div className={styles.filterTitle}>Stipend / Salary</div>
                        <input type="range" min="0" max="150000" step="5000" style={{ width: '100%', accentColor: 'var(--color-accent-gold)' }} />
                    </div>

                    <GlassButton variant="primary" style={{ marginTop: '1rem', width: '100%' }}>Apply Filters</GlassButton>
                </GlassCard>
            </aside>

            {/* Main Listing */}
            <main className={styles.mainContent}>
                <h1 className={`${styles.pageTitle} text-gradient-gold`}>Explore Opportunities</h1>

                {/* Expiring Soon */}
                {expiringJob && (
                    <div className={styles.expiringSoon}>
                        <div className={styles.sectionHeader}>
                            <span className={styles.fireIcon}>🔥</span> Expiring Soon
                        </div>
                        <div className={styles.jobGrid}>
                            <GlassCard
                                className={`${styles.jobCard} ${styles.expiringCard}`}
                                glow
                                style={{ cursor: 'pointer' }}
                                onClick={() => openPrep(`${expiringJob.title} at ${expiringJob.company}`, expiringJob.skills)}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div className={styles.jobHeader}>
                                        <div className={styles.companyLogo} style={{ background: expiringJob.logo_bg, color: '#fff' }}>{expiringJob.logo}</div>
                                        <div className={styles.jobInfo}>
                                            <div className={styles.jobTitle}>{expiringJob.title}</div>
                                            <div className={styles.companyName}>{expiringJob.company}</div>
                                        </div>
                                    </div>
                                    <Badge variant="gold">{expiringJob.matchScore || 95}% Match</Badge>
                                </div>

                                <div className={styles.jobDetails}>
                                    <span className={styles.detailItem}>{expiringJob.location}</span>
                                    <span className={styles.detailItem}>{expiringJob.salary}</span>
                                    {expiringJob.duration && <span className={styles.detailItem}>{expiringJob.duration}</span>}
                                </div>

                                <div className={styles.timer}>
                                    ⏳ Closes in: {getTimeRemaining(expiringJob.deadline)}
                                </div>

                                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
                                    {expiringJob.skills.map((s: string) => <Badge key={s}>{s}</Badge>)}
                                </div>

                                <Link href={`/jobs/${expiringJob.id}`} style={{ marginTop: 'auto' }} onClick={e => e.stopPropagation()}>
                                    <GlassButton variant="primary" style={{ width: '100%' }}>Quick Apply</GlassButton>
                                </Link>
                            </GlassCard>
                        </div>
                    </div>
                )}

                <div className={styles.sectionHeader}>All Open Roles</div>
                <div className={styles.jobGrid}>
                    {otherJobs.map((job) => (
                        <GlassCard
                            key={job.id}
                            className={styles.jobCard}
                            glow
                            style={{ cursor: 'pointer' }}
                            onClick={() => openPrep(`${job.title} at ${job.company}`, job.skills)}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div className={styles.jobHeader}>
                                    <div className={styles.companyLogo} style={{ background: job.logo_bg, color: '#fff' }}>{job.logo}</div>
                                    <div className={styles.jobInfo}>
                                        <div className={styles.jobTitle}>{job.title}</div>
                                        <div className={styles.companyName}>{job.company}</div>
                                    </div>
                                </div>
                                <Badge variant="success">{job.matchScore || 85}% Match</Badge>
                            </div>

                            <div className={styles.jobDetails}>
                                <span className={styles.detailItem}>{job.location}</span>
                                <span className={styles.detailItem}>{job.salary}</span>
                                <span className={styles.detailItem}>{job.type === 'fulltime' ? 'Full-time' : job.type === 'internship' ? 'Internship' : job.type}</span>
                            </div>

                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
                                {job.skills.map((s: string) => <Badge key={s}>{s}</Badge>)}
                            </div>

                            <Link href={`/jobs/${job.id}`} style={{ marginTop: 'auto' }} onClick={e => e.stopPropagation()}>
                                <GlassButton variant="outline" style={{ width: '100%' }}>View Details</GlassButton>
                            </Link>
                        </GlassCard>
                    ))}
                </div>
            </main>

            {/* Interview Prep Panel */}
            {prepJobTitle && (
                <>
                    <div className={styles.panelOverlay} onClick={closePrep}></div>
                    <aside className={styles.prepPanel}>
                        <div className={styles.panelHeader}>
                            <div>
                                <div style={{ marginBottom: '0.5rem' }}><Badge variant="gold">Interview Prep Mode</Badge></div>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{prepJobTitle}</h2>
                            </div>
                            <button onClick={closePrep} className={styles.closeButton}>×</button>
                        </div>

                        <div style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                            {questionsLoading
                                ? "🤖 AI is generating interview questions tailored to this role..."
                                : `We generated ${questions.length} potential interview questions based on the required skills. Practice answering them below.`
                            }
                        </div>

                        {questionsLoading && (
                            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                                <div style={{ fontSize: '2rem', marginBottom: '1rem', animation: 'pulse 1.5s infinite' }}>🧠</div>
                                <div style={{ color: 'var(--color-text-muted)' }}>Generating questions...</div>
                            </div>
                        )}

                        {!questionsLoading && questions.length > 0 && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
                                {questions.map((q, idx) => (
                                    <div key={idx} className={styles.questionCard}>
                                        <div className={styles.questionHeader}>
                                            <div className={styles.questionText}>Q{idx + 1}. {q.text}</div>
                                            <div style={{ flexShrink: 0, fontSize: '0.75rem' }}>
                                                <Badge
                                                    variant={q.difficulty === 'Easy' ? 'success' : q.difficulty === 'Medium' ? 'gold' : 'dark'}
                                                >
                                                    {q.difficulty}
                                                </Badge>
                                            </div>
                                        </div>
                                        <textarea
                                            className={styles.practiceInput}
                                            placeholder="Draft your answer here..."
                                        />
                                    </div>
                                ))}
                            </div>
                        )}

                        {!questionsLoading && (
                            <GlassButton
                                variant="primary"
                                style={{ alignSelf: 'center', marginTop: '1rem', padding: '1rem 3rem' }}
                                onClick={closePrep}
                            >
                                Complete Prep
                            </GlassButton>
                        )}
                    </aside>
                </>
            )}
        </div>
    );
}
