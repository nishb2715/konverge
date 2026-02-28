import React from 'react';
import styles from './dashboard.module.css';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import Badge from '@/components/Badge';

export default function SeekerDashboard() {
  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1 className={styles.greeting}>Welcome back, <span className="text-gradient-gold">Alex!</span></h1>
        <p className={styles.subtitle}>Here&apos;s an overview of your job search progress.</p>
      </header>

      <div className={styles.gridTop}>
        <GlassCard className={styles.matchMeterCard} glow>
          <div className={styles.meterCircle}>
            <span className={styles.meterValue}>85%</span>
          </div>
          <div className={styles.meterText}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.75rem' }}>Outstanding Profile!</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>Your profile is highly optimized. You have an exceptional match rate with open roles across top tech companies.</p>
            <GlassButton variant="outline">Update Profile</GlassButton>
          </div>
        </GlassCard>

        <GlassCard className={styles.skillGapWidget} glow>
          <div className={styles.gapNumber}>2</div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, margin: '1rem 0' }}>Skills Missing</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem', lineHeight: 1.5 }}>
            Learn <strong style={{ color: 'var(--color-text-main)' }}>React Native</strong> &amp; <strong style={{ color: 'var(--color-text-main)' }}>GraphQL</strong> to unlock <br /><strong className="text-gradient-gold">14 more jobs</strong>!
          </p>
        </GlassCard>
      </div >

      <h2 className={styles.sectionTitle}>Application Tracker</h2>
      <div className={styles.kanban}>
        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <span>Applied</span>
            <span className={styles.cardCount}>2</span>
          </div>
          <div className={`${styles.kanbanCard} hover-glow`}>
            <div className={styles.jobRole}>Frontend Developer</div>
            <div className={styles.company}>Vercel</div>
            <Badge variant="dark">Applied 2d ago</Badge>
          </div>
          <div className={`${styles.kanbanCard} hover-glow`}>
            <div className={styles.jobRole}>UI Engineer</div>
            <div className={styles.company}>Figma</div>
            <Badge variant="dark">Applied 4d ago</Badge>
          </div>
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <span>Interviewing</span>
            <span className={styles.cardCount}>1</span>
          </div>
          <div className={`${styles.kanbanCard} hover-glow`}>
            <div className={styles.jobRole}>Software Engineer</div>
            <div className={styles.company}>Stripe</div>
            <Badge variant="gold">Round 2</Badge>
          </div>
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <span>Offers</span>
            <span className={styles.cardCount}>1</span>
          </div>
          <div className={`${styles.kanbanCard} hover-glow`} style={{ borderColor: 'rgba(34, 197, 94, 0.4)' }}>
            <div className={styles.jobRole}>React Developer</div>
            <div className={styles.company}>Airbnb</div>
            <Badge variant="success">$120k / yr</Badge>
          </div>
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <span>Rejected</span>
            <span className={styles.cardCount}>0</span>
          </div>
          <div style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
            No rejections yet! Keep going.
          </div>
        </div>
      </div>

      <h2 className={styles.sectionTitle}>Recommended Jobs for You</h2>
      <div className={styles.feed}>
        <GlassCard glow style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.25rem' }}>Senior React Dev</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Meta • Remote</p>
            </div>
            <Badge variant="gold">98% Match</Badge>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Badge>React</Badge>
            <Badge>TypeScript</Badge>
            <Badge>Next.js</Badge>
          </div>
          <GlassButton variant="primary" style={{ marginTop: 'auto', width: '100%' }}>1-Click Apply</GlassButton>
        </GlassCard>

        <GlassCard glow style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.25rem' }}>Frontend Engineer</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Spotify • New York</p>
            </div>
            <Badge variant="success">88% Match</Badge>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Badge>React</Badge>
            <Badge>Redux</Badge>
            <Badge>CSS</Badge>
          </div>
          <GlassButton variant="primary" style={{ marginTop: 'auto', width: '100%' }}>1-Click Apply</GlassButton>
        </GlassCard>
      </div>
    </div >
  );
}
