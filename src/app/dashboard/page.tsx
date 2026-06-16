"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './dashboard.module.css';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import Badge from '@/components/Badge';
import { useAuth } from '@/context/AuthContext';

interface Application {
  id: number;
  status: string;
  match_score: number;
  created_at: string;
  job_id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  logo: string;
  logo_bg: string;
}

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  skills: string[];
  matchScore?: number;
}

export default function SeekerDashboard() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [recommendedJobs, setRecommendedJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/applications').then(r => r.ok ? r.json() : []),
      fetch('/api/jobs').then(r => r.ok ? r.json() : []),
    ]).then(([apps, jobs]) => {
      setApplications(apps);
      // Filter to jobs user hasn't applied to, take top 2
      const appliedJobIds = new Set(apps.map((a: Application) => a.job_id));
      const recommended = jobs.filter((j: Job) => !appliedJobIds.has(j.id)).slice(0, 2);
      setRecommendedJobs(recommended);
    }).finally(() => setLoading(false));
  }, []);

  const applied = applications.filter(a => a.status === 'applied');
  const interviewing = applications.filter(a => a.status === 'interviewing');
  const offers = applications.filter(a => a.status === 'offered' || a.status === 'hired');
  const rejected = applications.filter(a => a.status === 'rejected');

  const profileStrength = user?.skills ? Math.min(99, Object.values(user.skills).flat().length * 5 + 50) : 50;

  // Skills gap analysis
  const userSkillsFlat = user?.skills ? Object.values(user.skills).flat().map(s => s.toLowerCase()) : [];
  const allJobSkills = recommendedJobs.flatMap(j => j.skills || []).map(s => s.toLowerCase());
  const missingSkills = [...new Set(allJobSkills.filter(s => !userSkillsFlat.includes(s)))].slice(0, 2);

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
        <h1 className={styles.greeting}>Welcome back, <span className="text-gradient-gold">{user?.name || 'User'}!</span></h1>
        <p className={styles.subtitle}>Here&apos;s an overview of your job search progress.</p>
      </header>

      <div className={styles.gridTop}>
        <GlassCard className={styles.matchMeterCard} glow>
          <div className={styles.meterCircle}>
            <span className={styles.meterValue}>{profileStrength}%</span>
          </div>
          <div className={styles.meterText}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              {profileStrength >= 80 ? 'Outstanding Profile!' : profileStrength >= 60 ? 'Good Profile!' : 'Build Your Profile'}
            </h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              {profileStrength >= 80
                ? 'Your profile is highly optimized. You have an exceptional match rate with open roles.'
                : 'Upload your resume and add more skills to improve your match rate.'}
            </p>
            <Link href="/profile"><GlassButton variant="outline">Update Profile</GlassButton></Link>
          </div>
        </GlassCard>

        <GlassCard className={styles.skillGapWidget} glow>
          <div className={styles.gapNumber}>{missingSkills.length}</div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, margin: '1rem 0' }}>Skills Missing</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem', lineHeight: 1.5 }}>
            {missingSkills.length > 0
              ? <>Learn <strong style={{ color: 'var(--color-text-main)' }}>{missingSkills.join(' & ')}</strong> to unlock more jobs!</>
              : 'Your skills are well-matched! Keep exploring new opportunities.'}
          </p>
        </GlassCard>
      </div>

      <h2 className={styles.sectionTitle}>Application Tracker</h2>
      <div className={styles.kanban}>
        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <span>Applied</span>
            <span className={styles.cardCount}>{applied.length}</span>
          </div>
          {applied.map(app => (
            <div key={app.id} className={`${styles.kanbanCard} hover-glow`}>
              <div className={styles.jobRole}>{app.title}</div>
              <div className={styles.company}>{app.company}</div>
              <Badge variant="dark">Applied {new Date(app.created_at).toLocaleDateString()}</Badge>
            </div>
          ))}
          {applied.length === 0 && (
            <div style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
              No applications yet. <Link href="/jobs" className="text-gradient-gold">Browse jobs</Link>
            </div>
          )}
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <span>Interviewing</span>
            <span className={styles.cardCount}>{interviewing.length}</span>
          </div>
          {interviewing.map(app => (
            <div key={app.id} className={`${styles.kanbanCard} hover-glow`}>
              <div className={styles.jobRole}>{app.title}</div>
              <div className={styles.company}>{app.company}</div>
              <Badge variant="gold">Interview Stage</Badge>
            </div>
          ))}
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <span>Offers</span>
            <span className={styles.cardCount}>{offers.length}</span>
          </div>
          {offers.map(app => (
            <div key={app.id} className={`${styles.kanbanCard} hover-glow`} style={{ borderColor: 'rgba(34, 197, 94, 0.4)' }}>
              <div className={styles.jobRole}>{app.title}</div>
              <div className={styles.company}>{app.company}</div>
              <Badge variant="success">Offered!</Badge>
            </div>
          ))}
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <span>Rejected</span>
            <span className={styles.cardCount}>{rejected.length}</span>
          </div>
          {rejected.length === 0 && (
            <div style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
              No rejections yet! Keep going.
            </div>
          )}
          {rejected.map(app => (
            <div key={app.id} className={`${styles.kanbanCard} hover-glow`}>
              <div className={styles.jobRole}>{app.title}</div>
              <div className={styles.company}>{app.company}</div>
              <Badge variant="danger">Rejected</Badge>
            </div>
          ))}
        </div>
      </div>

      <h2 className={styles.sectionTitle}>Recommended Jobs for You</h2>
      <div className={styles.feed}>
        {recommendedJobs.map(job => (
          <GlassCard key={job.id} glow style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.25rem' }}>{job.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>{job.company} • {job.location}</p>
              </div>
              <Badge variant="gold">{job.matchScore || 90}% Match</Badge>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {(job.skills || []).map((s: string) => <Badge key={s}>{s}</Badge>)}
            </div>
            <Link href={`/jobs/${job.id}`} style={{ marginTop: 'auto', width: '100%' }}>
              <GlassButton variant="primary" style={{ width: '100%' }}>View & Apply</GlassButton>
            </Link>
          </GlassCard>
        ))}
        {recommendedJobs.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '2rem' }}>
            <Link href="/jobs" className="text-gradient-gold">Browse all jobs →</Link>
          </div>
        )}
      </div>
    </div>
  );
}
