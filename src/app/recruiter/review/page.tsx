"use client";

import React, { useState } from 'react';
import styles from './review.module.css';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import Badge from '@/components/Badge';

// Mock Data
const applicants = [
    { id: 1, name: "Alex Developer", role: "B.S. Computer Science", match: 98, status: "new" },
    { id: 2, name: "Sarah Jennings", role: "Web Designer", match: 92, status: "shortlisted" },
    { id: 3, name: "Michael Chang", role: "Full Stack Dev", match: 85, status: "new" },
    { id: 4, name: "Emma Watson", role: "Frontend Dev", match: 72, status: "rejected" },
];

export default function ApplicantReview() {
    const [filter, setFilter] = useState("all");
    const [selectedId, setSelectedId] = useState(1);

    const filteredApps = applicants.filter(app => {
        if (filter === "all") return true;
        return app.status === filter;
    });

    const selectedApp = applicants.find(a => a.id === selectedId) || applicants[0];

    return (
        <div className={styles.container}>
            {/* Left Column - Applicant List */}
            <aside className={styles.listColumn}>
                <div className={styles.headerRow}>
                    <h1 className={styles.title}>Applicants</h1>
                </div>

                <div className={styles.filters}>
                    <button className={styles.filterBtn} data-active={filter === 'all'} onClick={() => setFilter('all')}>All (12)</button>
                    <button className={styles.filterBtn} data-active={filter === 'new'} onClick={() => setFilter('new')}>New (5)</button>
                    <button className={styles.filterBtn} data-active={filter === 'shortlisted'} onClick={() => setFilter('shortlisted')}>Shortlisted (4)</button>
                </div>

                <div className={styles.applicantList}>
                    {filteredApps.map(app => (
                        <GlassCard
                            key={app.id}
                            className={styles.applicantCard}
                            data-selected={selectedId === app.id}
                            onClick={() => setSelectedId(app.id)}
                        >
                            <div className={styles.cardHeader}>
                                <div>
                                    <div className={styles.applicantName}>{app.name}</div>
                                    <div className={styles.applicantRole}>{app.role}</div>
                                </div>
                                <div className={styles.scoreBadge}>⭐ {app.match}%</div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                                <Badge variant={app.status === 'shortlisted' ? 'success' : app.status === 'rejected' ? 'danger' : 'dark'}>
                                    {app.status.toUpperCase()}
                                </Badge>
                                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Applied 2d ago</span>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </aside>

            {/* Right Column - Profile Preview */}
            <GlassCard className={styles.previewColumn} glow>
                <div className={styles.previewPanel}>
                    <div className={styles.previewHeader}>
                        <div className={styles.candidateProfile}>
                            <div className={styles.avatar}>{selectedApp.name.charAt(0)}</div>
                            <div>
                                <h2 className={styles.candidateName}>{selectedApp.name}</h2>
                                <div className={styles.candidateHeadline}>{selectedApp.role} | Stanford University</div>
                                <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.75rem' }}>
                                    <a href="#" className="hover-glow" style={{ color: 'var(--color-accent-gold)', fontSize: '0.875rem', fontWeight: 600 }}>github.com/{selectedApp.name.split(' ')[0].toLowerCase()}</a>
                                    <span style={{ color: 'var(--color-text-muted)' }}>|</span>
                                    <a href="#" className="hover-glow" style={{ color: 'var(--color-accent-gold)', fontSize: '0.875rem', fontWeight: 600 }}>linkedin.com/in/{selectedApp.name.split(' ')[0].toLowerCase()}</a>
                                </div>
                            </div>
                        </div>

                        <div className={styles.actionButtons}>
                            <GlassButton variant="danger" style={{ padding: '0.75rem 1.5rem' }}>✕ Reject</GlassButton>
                            <GlassButton variant="primary" style={{ padding: '0.75rem 1.5rem', backgroundColor: '#4ade80', borderColor: '#4ade80', color: '#052e16' }}>✓ Shortlist</GlassButton>
                        </div>
                    </div>

                    <div className={styles.previewBody}>
                        <div>
                            <div className={styles.aiAnalysis}>
                                <div className={styles.aiHeader}>
                                    <span>✨ AI Compatibility Analysis: {selectedApp.match}% Match</span>
                                </div>
                                <div className={styles.aiContent}>
                                    {selectedApp.name} is a highly compatible candidate. They possess strong fundamentals in React and TypeScript as required. Their recent project closely mimics our target tech stack. <strong style={{ color: 'var(--color-text-main)' }}>Recommendation: Fast-track to technical interview.</strong>
                                </div>
                            </div>

                            <h3 className={styles.sectionTitle}>Experience</h3>
                            <div className={styles.experienceList}>
                                <div className={styles.experienceItem}>
                                    <div className={styles.expTitle}>Frontend Intern</div>
                                    <div className={styles.expCompany}>Tech Corp • Jun 2025 - Aug 2025</div>
                                    <div className={styles.expDesc}>Developed responsive UI components using Next.js and Tailwind CSS. Improved page load speed by 15%.</div>
                                </div>
                                <div className={styles.experienceItem}>
                                    <div className={styles.expTitle}>Hackathon Winner</div>
                                    <div className={styles.expCompany}>Global Hack • Feb 2025</div>
                                    <div className={styles.expDesc}>Built a full-stack AI platform in 48 hours serving 1,000+ users.</div>
                                </div>
                            </div>

                            <h3 className={styles.sectionTitle}>Skills</h3>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                                <Badge variant="gold">React</Badge>
                                <Badge variant="gold">TypeScript</Badge>
                                <Badge variant="gold">Next.js</Badge>
                                <Badge variant="dark">Node.js</Badge>
                                <Badge variant="dark">Python</Badge>
                            </div>
                        </div>

                        <div>
                            <h3 className={styles.sectionTitle}>Resume</h3>
                            <div className={styles.resumeEmbed}>
                                <div style={{ fontSize: '3rem' }}>📄</div>
                                <div>{selectedApp.name.replace(' ', '_')}_Resume.pdf</div>
                                <GlassButton variant="outline" style={{ padding: '0.75rem 1.5rem', fontSize: '0.875rem' }}>View Full PDF</GlassButton>
                            </div>
                        </div>
                    </div>
                </div>
            </GlassCard>
        </div>
    );
}
