"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./jobs.module.css";
import GlassCard from "@/components/GlassCard";
import GlassButton from "@/components/GlassButton";
import Input from "@/components/Input";
import Badge from "@/components/Badge";

const MOCK_QUESTIONS = [
    { text: "Can you explain the virtual DOM in React and how it differs from the real DOM?", difficulty: "Medium" },
    { text: "How would you optimize a Next.js application for better core web vitals?", difficulty: "Hard" },
    { text: "What is the difference between let, const, and var?", difficulty: "Easy" },
    { text: "Describe a challenging bug you faced recently and how you solved it.", difficulty: "Medium" },
    { text: "How do you handle state management across a large React application?", difficulty: "Hard" }
];

export default function JobListing() {
    const [prepJobTitle, setPrepJobTitle] = useState<string | null>(null);

    const openPrep = (title: string) => setPrepJobTitle(title);
    const closePrep = () => setPrepJobTitle(null);

    return (
        <div className={styles.container}>
            {/* Advanced Filter Sidebar */}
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

            {/* Main Job Listing */}
            <main className={styles.mainContent}>
                <h1 className={`${styles.pageTitle} text-gradient-gold`}>Explore Opportunities</h1>

                <div className={styles.expiringSoon}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.fireIcon}>🔥</span> Expiring Soon
                    </div>
                    <div className={styles.jobGrid}>

                        <GlassCard className={`${styles.jobCard} ${styles.expiringCard}`} glow style={{ cursor: 'pointer' }} onClick={() => openPrep("Frontend Intern at Netflix")}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div className={styles.jobHeader}>
                                    <div className={styles.companyLogo}>N</div>
                                    <div className={styles.jobInfo}>
                                        <div className={styles.jobTitle}>Frontend Intern</div>
                                        <div className={styles.companyName}>Netflix</div>
                                    </div>
                                </div>
                                <Badge variant="gold">95% Match</Badge>
                            </div>

                            <div className={styles.jobDetails}>
                                <span className={styles.detailItem}>Remote</span>
                                <span className={styles.detailItem}>$8,000/mo</span>
                                <span className={styles.detailItem}>3 Months</span>
                            </div>

                            <div className={styles.timer}>
                                ⏳ Closes in: 14h 23m 10s
                            </div>

                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
                                <Badge>React</Badge>
                                <Badge>TypeScript</Badge>
                            </div>

                            <Link href="/jobs/1" style={{ marginTop: 'auto' }} onClick={e => e.stopPropagation()}>
                                <GlassButton variant="primary" style={{ width: '100%' }}>Quick Apply</GlassButton>
                            </Link>
                        </GlassCard>

                    </div>
                </div>

                <div className={styles.sectionHeader}>All Open Roles</div>
                <div className={styles.jobGrid}>

                    <GlassCard className={styles.jobCard} glow style={{ cursor: 'pointer' }} onClick={() => openPrep("Software Engineer at Google")}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div className={styles.jobHeader}>
                                <div className={styles.companyLogo}>G</div>
                                <div className={styles.jobInfo}>
                                    <div className={styles.jobTitle}>Software Engineer</div>
                                    <div className={styles.companyName}>Google</div>
                                </div>
                            </div>
                            <Badge variant="success">88% Match</Badge>
                        </div>

                        <div className={styles.jobDetails}>
                            <span className={styles.detailItem}>Hybrid (NY)</span>
                            <span className={styles.detailItem}>$140k/yr</span>
                            <span className={styles.detailItem}>Full-time</span>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
                            <Badge>Go</Badge>
                            <Badge>Python</Badge>
                            <Badge>GCP</Badge>
                        </div>

                        <Link href="/jobs/2" style={{ marginTop: 'auto' }} onClick={e => e.stopPropagation()}>
                            <GlassButton variant="outline" style={{ width: '100%' }}>View Details</GlassButton>
                        </Link>
                    </GlassCard>

                    <GlassCard className={styles.jobCard} glow style={{ cursor: 'pointer' }} onClick={() => openPrep("Backend Developer at Stripe")}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div className={styles.jobHeader}>
                                <div className={styles.companyLogo}>S</div>
                                <div className={styles.jobInfo}>
                                    <div className={styles.jobTitle}>Backend Developer</div>
                                    <div className={styles.companyName}>Stripe</div>
                                </div>
                            </div>
                            <Badge variant="success">92% Match</Badge>
                        </div>

                        <div className={styles.jobDetails}>
                            <span className={styles.detailItem}>Remote</span>
                            <span className={styles.detailItem}>$130k/yr</span>
                            <span className={styles.detailItem}>Full-time</span>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
                            <Badge>Node.js</Badge>
                            <Badge>PostgreSQL</Badge>
                            <Badge>AWS</Badge>
                        </div>

                        <Link href="/jobs/3" style={{ marginTop: 'auto' }} onClick={e => e.stopPropagation()}>
                            <GlassButton variant="outline" style={{ width: '100%' }}>View Details</GlassButton>
                        </Link>
                    </GlassCard>

                    <GlassCard className={styles.jobCard} glow style={{ cursor: 'pointer' }} onClick={() => openPrep("UI/UX Designer at Figma")}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div className={styles.jobHeader}>
                                <div className={styles.companyLogo}>F</div>
                                <div className={styles.jobInfo}>
                                    <div className={styles.jobTitle}>UI/UX Designer</div>
                                    <div className={styles.companyName}>Figma</div>
                                </div>
                            </div>
                            <Badge variant="success">85% Match</Badge>
                        </div>

                        <div className={styles.jobDetails}>
                            <span className={styles.detailItem}>Hybrid (SF)</span>
                            <span className={styles.detailItem}>$125k/yr</span>
                            <span className={styles.detailItem}>Full-time</span>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
                            <Badge>Figma</Badge>
                            <Badge>Prototyping</Badge>
                            <Badge>User Research</Badge>
                        </div>

                        <Link href="/jobs/4" style={{ marginTop: 'auto' }} onClick={e => e.stopPropagation()}>
                            <GlassButton variant="outline" style={{ width: '100%' }}>View Details</GlassButton>
                        </Link>
                    </GlassCard>

                    <GlassCard className={styles.jobCard} glow style={{ cursor: 'pointer' }} onClick={() => openPrep("Data Scientist at OpenAI")}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div className={styles.jobHeader}>
                                <div className={styles.companyLogo}>O</div>
                                <div className={styles.jobInfo}>
                                    <div className={styles.jobTitle}>Data Scientist</div>
                                    <div className={styles.companyName}>OpenAI</div>
                                </div>
                            </div>
                            <Badge variant="gold">98% Match</Badge>
                        </div>

                        <div className={styles.jobDetails}>
                            <span className={styles.detailItem}>Remote</span>
                            <span className={styles.detailItem}>$160k/yr</span>
                            <span className={styles.detailItem}>Full-time</span>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
                            <Badge>Python</Badge>
                            <Badge>PyTorch</Badge>
                            <Badge>Machine Learning</Badge>
                        </div>

                        <Link href="/jobs/5" style={{ marginTop: 'auto' }} onClick={e => e.stopPropagation()}>
                            <GlassButton variant="outline" style={{ width: '100%' }}>View Details</GlassButton>
                        </Link>
                    </GlassCard>

                    <GlassCard className={styles.jobCard} glow style={{ cursor: 'pointer' }} onClick={() => openPrep("DevOps Engineer at Amazon")}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div className={styles.jobHeader}>
                                <div className={styles.companyLogo}>A</div>
                                <div className={styles.jobInfo}>
                                    <div className={styles.jobTitle}>DevOps Engineer</div>
                                    <div className={styles.companyName}>Amazon</div>
                                </div>
                            </div>
                            <Badge variant="success">82% Match</Badge>
                        </div>

                        <div className={styles.jobDetails}>
                            <span className={styles.detailItem}>On-site (Seattle)</span>
                            <span className={styles.detailItem}>$135k/yr</span>
                            <span className={styles.detailItem}>Full-time</span>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
                            <Badge>Kubernetes</Badge>
                            <Badge>Terraform</Badge>
                            <Badge>AWS</Badge>
                        </div>

                        <Link href="/jobs/6" style={{ marginTop: 'auto' }} onClick={e => e.stopPropagation()}>
                            <GlassButton variant="outline" style={{ width: '100%' }}>View Details</GlassButton>
                        </Link>
                    </GlassCard>

                    <GlassCard className={styles.jobCard} glow style={{ cursor: 'pointer' }} onClick={() => openPrep("Product Manager at Airbnb")}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div className={styles.jobHeader}>
                                <div className={styles.companyLogo}>AB</div>
                                <div className={styles.jobInfo}>
                                    <div className={styles.jobTitle}>Product Manager</div>
                                    <div className={styles.companyName}>Airbnb</div>
                                </div>
                            </div>
                            <Badge variant="success">89% Match</Badge>
                        </div>

                        <div className={styles.jobDetails}>
                            <span className={styles.detailItem}>Hybrid (SF)</span>
                            <span className={styles.detailItem}>$145k/yr</span>
                            <span className={styles.detailItem}>Full-time</span>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
                            <Badge>Agile</Badge>
                            <Badge>Roadmapping</Badge>
                            <Badge>Analytics</Badge>
                        </div>

                        <Link href="/jobs/7" style={{ marginTop: 'auto' }} onClick={e => e.stopPropagation()}>
                            <GlassButton variant="outline" style={{ width: '100%' }}>View Details</GlassButton>
                        </Link>
                    </GlassCard>

                </div>
            </main>

            {/* Interview Prep Side Panel */}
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
                            We generated 5 potential interview questions based on the required skills. Practice answering them below.
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
                            {MOCK_QUESTIONS.map((q, idx) => (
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

                        <GlassButton
                            variant="primary"
                            style={{ alignSelf: 'center', marginTop: '1rem', padding: '1rem 3rem' }}
                            onClick={() => {
                                alert("Great practice! You're ready to ace the interview.");
                                closePrep();
                            }}
                        >
                            Complete Prep
                        </GlassButton>
                    </aside>
                </>
            )}
        </div>
    );
}
