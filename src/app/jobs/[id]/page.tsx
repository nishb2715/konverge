import React from 'react';
import Link from 'next/link';
import styles from './jobDetail.module.css';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import Badge from '@/components/Badge';
import ProgressBar from '@/components/ProgressBar';

export default function JobDetail() {
    return (
        <div className={styles.container}>
            <main className={styles.mainColumn}>
                <GlassCard className={styles.headerCard} glow>
                    <div className={styles.headerTop}>
                        <div>
                            <h1 className={styles.jobTitle}>Frontend Intern</h1>
                            <div className={styles.companyName}>Netflix • Remote • $8,000/mo</div>
                        </div>
                        <GlassButton variant="primary" style={{ padding: '0.75rem 2.5rem', fontSize: '1.125rem' }}>
                            1-Click Apply
                        </GlassButton>
                    </div>

                    <div className={styles.urgencyBarContainer}>
                        <span className={styles.urgencyText}>🔥 Expiring Soon!</span>
                        <div style={{ flex: 1, width: '100%' }}>
                            <ProgressBar progress={85} />
                        </div>
                        <span className={styles.urgencyText}>14h 23m left</span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <Badge>React</Badge>
                        <Badge>TypeScript</Badge>
                        <Badge>Next.js</Badge>
                        <Badge>Redux</Badge>
                    </div>
                </GlassCard>

                <GlassCard className={styles.descriptionSection}>
                    <h2 className={styles.sectionTitle}>Job Description</h2>
                    <div className={styles.textContent}>
                        <p>At Netflix, we want to entertain the world. We are looking for a talented Frontend Intern to join our Core UI team. You will be responsible for building highly performant and accessible user interfaces that reach millions of users daily.</p>

                        <h3>What you will do:</h3>
                        <ul>
                            <li>Develop and maintain web applications using React and Next.js.</li>
                            <li>Collaborate closely with design and product teams to deliver pixel-perfect UIs.</li>
                            <li>Optimize application performance and bundle sizes.</li>
                            <li>Write clean, maintainable, and well-tested code.</li>
                        </ul>

                        <h3>Requirements:</h3>
                        <ul>
                            <li>Currently pursuing a degree in Computer Science or related field.</li>
                            <li>Strong proficiency in JavaScript/TypeScript and React.</li>
                            <li>Experience with CSS architecture and responsive design.</li>
                            <li>A keen eye for detail and passion for web performance.</li>
                        </ul>
                    </div>
                </GlassCard>
            </main>

            <aside className={styles.sideColumn}>
                <GlassCard className={styles.matchCard} glow>
                    <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>Your Match Score</div>
                    <div className={styles.matchScoreNumber}>95%</div>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem', marginTop: '0.5rem' }}>Your React and TypeScript skills perfectly match the requirements for this role.</p>
                </GlassCard>

                <GlassCard className={styles.companyCard}>
                    <div className={styles.companyHeader}>
                        <div className={styles.companyLogoBig}>N</div>
                        <div>
                            <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>Netflix</div>
                            <a href="#" className="hover-glow text-gradient-gold" style={{ fontSize: '0.875rem', fontWeight: 600 }}>View Company Profile</a>
                        </div>
                    </div>
                    <div className={styles.companyDetail}>
                        <div><strong style={{ color: 'var(--color-text-main)' }}>Industry:</strong> Entertainment / Streaming</div>
                        <div><strong style={{ color: 'var(--color-text-main)' }}>Size:</strong> 10,000+ employees</div>
                        <div><strong style={{ color: 'var(--color-text-main)' }}>Founded:</strong> 1997</div>
                    </div>
                </GlassCard>

                <GlassCard className={styles.similarJobs}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>Similar Jobs</h3>

                    <div className={styles.similarJobItem}>
                        <Link href="/jobs/2">
                            <div className={styles.similarJobTitle}>Frontend Engineer</div>
                            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Spotify • New York</div>
                        </Link>
                    </div>

                    <div className={styles.similarJobItem}>
                        <Link href="/jobs/3">
                            <div className={styles.similarJobTitle}>UI Developer Intern</div>
                            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Apple • Cupertino</div>
                        </Link>
                    </div>
                </GlassCard>
            </aside>
        </div>
    );
}
