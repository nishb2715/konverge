"use client";

import React, { useState, useEffect } from 'react';
import styles from './review.module.css';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import Badge from '@/components/Badge';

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

export default function ApplicantReview() {
    const [applicants, setApplicants] = useState<Applicant[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [updating, setUpdating] = useState<number | null>(null);

    useEffect(() => {
        fetchApplicants();
    }, []);

    const fetchApplicants = async () => {
        try {
            const res = await fetch('/api/recruiter/applicants');
            if (res.ok) {
                const data = await res.json();
                setApplicants(data);
                if (data.length > 0) setSelectedId(data[0].id);
            }
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (appId: number, status: string) => {
        setUpdating(appId);
        try {
            const res = await fetch(`/api/recruiter/applicants/${appId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status }),
            });
            if (res.ok) {
                setApplicants(prev => prev.map(a => a.id === appId ? { ...a, status } : a));
            }
        } finally {
            setUpdating(null);
        }
    };

    const selected = applicants.find(a => a.id === selectedId);
    const allSkills = selected ? Object.values(selected.skills).flat() : [];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'applied': return <Badge variant="dark">New</Badge>;
            case 'interviewing': return <Badge variant="gold">Interviewing</Badge>;
            case 'offered': return <Badge variant="success">Offered</Badge>;
            case 'hired': return <Badge variant="success">Hired</Badge>;
            case 'rejected': return <Badge variant="danger">Rejected</Badge>;
            default: return <Badge variant="dark">{status}</Badge>;
        }
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', color: 'var(--color-text-muted)' }}>
                Loading applicants...
            </div>
        );
    }

    return (
        <div className={styles.container}>
            {/* Applicants List */}
            <div className={styles.listPanel}>
                <h2 className={styles.panelTitle}>All Applicants ({applicants.length})</h2>
                <div className={styles.applicantList}>
                    {applicants.map(app => (
                        <div
                            key={app.id}
                            className={`${styles.applicantRow} ${selectedId === app.id ? styles.activeRow : ''}`}
                            onClick={() => setSelectedId(app.id)}
                        >
                            <div className={styles.rowAvatar}>{app.name[0]}</div>
                            <div className={styles.rowInfo}>
                                <div className={styles.rowName}>{app.name}</div>
                                <div className={styles.rowRole}>{app.job_title}</div>
                            </div>
                            <div className={styles.rowMeta}>
                                <Badge variant="gold">{app.match_score}%</Badge>
                                {getStatusBadge(app.status)}
                            </div>
                        </div>
                    ))}

                    {applicants.length === 0 && (
                        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                            No applicants yet.
                        </div>
                    )}
                </div>
            </div>

            {/* Detail Panel */}
            {selected && (
                <div className={styles.detailPanel}>
                    <GlassCard glow style={{ padding: '2rem' }}>
                        <div className={styles.detailHeader}>
                            <div className={styles.detailAvatar}>{selected.name[0]}</div>
                            <div>
                                <h2 className={styles.detailName}>{selected.name}</h2>
                                <div className={styles.detailRole}>{selected.email}</div>
                                <div style={{ marginTop: '0.5rem' }}>
                                    {getStatusBadge(selected.status)}
                                    <span style={{ marginLeft: '0.5rem' }}>
                                        <Badge variant="gold">{selected.match_score}% Match</Badge>
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.detailSection}>
                            <h3 className={styles.detailSectionTitle}>Applied For</h3>
                            <p>{selected.job_title} at {selected.company}</p>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                                Applied on {new Date(selected.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </p>
                        </div>

                        <div className={styles.detailSection}>
                            <h3 className={styles.detailSectionTitle}>Skills</h3>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {allSkills.length > 0 ? (
                                    allSkills.map(s => <Badge key={s}>{s}</Badge>)
                                ) : (
                                    <span style={{ color: 'var(--color-text-muted)' }}>No skills on file.</span>
                                )}
                            </div>
                        </div>

                        <div className={styles.detailActions}>
                            {selected.status !== 'interviewing' && selected.status !== 'offered' && selected.status !== 'hired' && (
                                <GlassButton
                                    variant="primary"
                                    onClick={() => updateStatus(selected.id, 'interviewing')}
                                    style={{ opacity: updating === selected.id ? 0.7 : 1 }}
                                >
                                    {updating === selected.id ? 'Updating...' : '✅ Shortlist'}
                                </GlassButton>
                            )}
                            {selected.status === 'interviewing' && (
                                <GlassButton
                                    variant="primary"
                                    onClick={() => updateStatus(selected.id, 'offered')}
                                    style={{ backgroundColor: '#4ade80', borderColor: '#4ade80', color: '#052e16', opacity: updating === selected.id ? 0.7 : 1 }}
                                >
                                    {updating === selected.id ? 'Updating...' : '🎉 Make Offer'}
                                </GlassButton>
                            )}
                            {selected.status !== 'rejected' && selected.status !== 'hired' && (
                                <GlassButton
                                    variant="secondary"
                                    onClick={() => updateStatus(selected.id, 'rejected')}
                                    style={{ opacity: updating === selected.id ? 0.7 : 1 }}
                                >
                                    Reject
                                </GlassButton>
                            )}
                        </div>
                    </GlassCard>
                </div>
            )}
        </div>
    );
}
