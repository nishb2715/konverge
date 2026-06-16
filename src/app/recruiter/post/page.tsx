"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './postJob.module.css';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import Input from '@/components/Input';
import ProgressBar from '@/components/ProgressBar';

export default function PostJob() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const totalSteps = 3;
    const progress = ((step - 1) / (totalSteps - 1)) * 100;

    // Form state
    const [title, setTitle] = useState("");
    const [company, setCompany] = useState("");
    const [location, setLocation] = useState("");
    const [type, setType] = useState("fulltime");
    const [description, setDescription] = useState("");
    const [skillsInput, setSkillsInput] = useState("");
    const [salary, setSalary] = useState("");
    const [duration, setDuration] = useState("");
    const [requirements, setRequirements] = useState("");
    const [deadline, setDeadline] = useState("");
    const [maxApplicants, setMaxApplicants] = useState("");

    const handleNext = () => {
        if (step < totalSteps) setStep(step + 1);
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const skills = skillsInput.split(',').map(s => s.trim()).filter(Boolean);
            const res = await fetch('/api/jobs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title, company, location, type, description,
                    skills, salary, duration, requirements,
                    deadline, maxApplicants: maxApplicants ? parseInt(maxApplicants) : 0,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Failed to post job');
                setLoading(false);
                return;
            }

            router.push('/recruiter/dashboard');
        } catch {
            setError('Network error. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.pageTitle}>Post a New Opportunity</h1>
            <p className={styles.pageSubtitle}>Find the perfect candidate from our pool of top talent.</p>

            <GlassCard className={styles.formCard} glow>
                <div className={styles.progressContainer}>
                    <div className={styles.stepIndicators}>
                        <div className={`${styles.stepIndicator} ${step >= 1 ? styles.active : ''} ${step > 1 ? styles.completed : ''}`}>
                            <div className={styles.stepIcon}>1</div>
                            <div className={styles.stepLabel}>Basic Info</div>
                            <div className={styles.connector}></div>
                        </div>
                        <div className={`${styles.stepIndicator} ${step >= 2 ? styles.active : ''} ${step > 2 ? styles.completed : ''}`}>
                            <div className={styles.stepIcon}>2</div>
                            <div className={styles.stepLabel}>Details</div>
                            <div className={styles.connector}></div>
                        </div>
                        <div className={`${styles.stepIndicator} ${step >= 3 ? styles.active : ''}`}>
                            <div className={styles.stepIcon}>3</div>
                            <div className={styles.stepLabel}>Requirements</div>
                        </div>
                    </div>
                    <ProgressBar progress={progress} />
                </div>

                {error && (
                    <div style={{
                        background: 'rgba(239, 68, 68, 0.15)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        borderRadius: '0.5rem',
                        padding: '0.75rem 1rem',
                        color: '#ef4444',
                        fontSize: '0.875rem',
                        marginBottom: '1rem',
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {step === 1 && (
                        <div className={styles.formSection}>
                            <h2 className={styles.sectionTitle}>Basic Information</h2>
                            <Input label="Job Title" placeholder="e.g. Frontend Engineer" value={title} onChange={e => setTitle(e.target.value)} required />
                            <div className={styles.formRow}>
                                <Input label="Company Name" placeholder="e.g. Netflix" value={company} onChange={e => setCompany(e.target.value)} required />
                                <Input label="Location" placeholder="e.g. Remote, San Francisco" value={location} onChange={e => setLocation(e.target.value)} required />
                            </div>
                            <div className={styles.formRow}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Job Type</label>
                                    <select
                                        className="glass-panel"
                                        style={{ padding: '0.875rem 1rem', color: 'var(--color-text-main)', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-glass-border)', outline: 'none' }}
                                        value={type}
                                        onChange={e => setType(e.target.value)}
                                    >
                                        <option value="fulltime" style={{ color: 'black' }}>Full-time</option>
                                        <option value="internship" style={{ color: 'black' }}>Internship</option>
                                        <option value="contract" style={{ color: 'black' }}>Contract</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className={styles.formSection}>
                            <h2 className={styles.sectionTitle}>Job Details</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Job Description</label>
                                <textarea className={styles.textarea} placeholder="Describe the role, responsibilities, and team..." value={description} onChange={e => setDescription(e.target.value)} required></textarea>
                            </div>
                            <Input label="Required Skills (comma separated)" placeholder="e.g. React, TypeScript, Node.js" value={skillsInput} onChange={e => setSkillsInput(e.target.value)} required />
                            <div className={styles.formRow}>
                                <Input label="Stipend / Salary" placeholder="e.g. $8,000/mo or $120k/yr" value={salary} onChange={e => setSalary(e.target.value)} required />
                                <Input label="Duration (if internship)" placeholder="e.g. 3 Months" value={duration} onChange={e => setDuration(e.target.value)} />
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className={styles.formSection}>
                            <h2 className={styles.sectionTitle}>Requirements &amp; Deadline</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Additional Requirements</label>
                                <textarea className={styles.textarea} placeholder="Any specific degrees, years of experience, or preferred qualifications..." value={requirements} onChange={e => setRequirements(e.target.value)}></textarea>
                            </div>
                            <div className={styles.formRow}>
                                <Input type="date" label="Application Deadline" value={deadline} onChange={e => setDeadline(e.target.value)} required />
                                <Input type="number" label="Max Applicants (Optional)" placeholder="e.g. 100" value={maxApplicants} onChange={e => setMaxApplicants(e.target.value)} />
                            </div>
                        </div>
                    )}

                    <div className={styles.actions}>
                        <GlassButton
                            type="button"
                            variant="secondary"
                            onClick={handleBack}
                            style={{ visibility: step === 1 ? 'hidden' : 'visible' }}
                        >
                            Back
                        </GlassButton>

                        {step < totalSteps ? (
                            <GlassButton type="button" variant="primary" onClick={handleNext}>
                                Next Step ➔
                            </GlassButton>
                        ) : (
                            <GlassButton
                                type="submit"
                                variant="primary"
                                style={{ backgroundColor: '#4ade80', color: '#052e16', borderColor: '#4ade80', opacity: loading ? 0.7 : 1 }}
                            >
                                {loading ? "Publishing..." : "Publish Job"}
                            </GlassButton>
                        )}
                    </div>
                </form>
            </GlassCard>
        </div>
    );
}
