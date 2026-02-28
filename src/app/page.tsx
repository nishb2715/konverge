"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./page.module.css";

/* ── Animated Counter Hook ── */
function useCountUp(target: number, duration = 2000) {
  const ref = useRef<HTMLDivElement>(null);
  const counted = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          let start = 0;
          const step = Math.ceil(target / (duration / 16));
          const tick = () => {
            start += step;
            if (start >= target) {
              el.textContent = target.toLocaleString() + "+";
              return;
            }
            el.textContent = start.toLocaleString() + "+";
            requestAnimationFrame(tick);
          };
          tick();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return ref;
}

/* ── FEATURED JOBS DATA ── */
const FEATURED_JOBS = [
  {
    logo: "N",
    logoBg: "#E50914",
    title: "Frontend Intern",
    company: "Netflix",
    location: "Remote",
    salary: "$8,000/mo",
    match: "95%",
  },
  {
    logo: "G",
    logoBg: "#4285F4",
    title: "Software Engineer",
    company: "Google",
    location: "Hybrid (NY)",
    salary: "$140k/yr",
    match: "88%",
  },
  {
    logo: "S",
    logoBg: "#635BFF",
    title: "Backend Developer",
    company: "Stripe",
    location: "Remote",
    salary: "$130k/yr",
    match: "92%",
  },
];

/* ── UNIVERSITIES ── */
const UNIVERSITIES = [
  "MIT", "Stanford", "Harvard", "IIT Delhi", "NIT Trichy",
  "UC Berkeley", "Georgia Tech", "Carnegie Mellon", "Oxford", "Cambridge",
  "IIT Bombay", "University of Toronto", "ETH Zurich", "NUS Singapore",
];

/* ── COMPANY LOGOS ── */
const COMPANIES = [
  { letter: "G", color: "#4285F4", name: "Google" },
  { letter: "M", color: "#00A4EF", name: "Microsoft" },
  { letter: "A", color: "#FF9900", name: "Amazon" },
  { letter: "M", color: "#0668E1", name: "Meta" },
  { letter: "A", color: "#A2AAAD", name: "Apple" },
  { letter: "S", color: "#1DB954", name: "Spotify" },
  { letter: "N", color: "#E50914", name: "Netflix" },
];

/* ══════════════════════════════
        HOMEPAGE COMPONENT
   ══════════════════════════════ */
export default function Home() {
  const stat1 = useCountUp(10000);
  const stat2 = useCountUp(5000);
  const stat3 = useCountUp(500);

  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className={styles.hero}>
        {/* Animated gradient mesh */}
        <div className={styles.meshBg}>
          <div className={`${styles.orb} ${styles.orb1}`} />
          <div className={`${styles.orb} ${styles.orb2}`} />
          <div className={`${styles.orb} ${styles.orb3}`} />
        </div>




        {/* Grid lines overlay */}
        <div className={styles.gridOverlay} aria-hidden="true" />

        <div className={styles.heroInner}>
          {/* Mini badge */}
          <div className={styles.heroBadge}>
            <span className={styles.badgeDot} />
            Launching the future of hiring
          </div>

          {/* Tagline — simple visible h1 */}
          <h1 className={styles.tagline}>
            <span className={`${styles.taglineRow} ${styles.fadeRow1}`}>
              <span className="text-gradient-gold">Find Opportunities.</span>
            </span>
            <span className={`${styles.taglineRow} ${styles.fadeRow2}`}>
              Build Your Future.
            </span>
          </h1>

          {/* Accent line */}
          <div className={styles.accentLine} />

          <p className={styles.subtitle}>
            The smartest job platform for students. AI-matched. Deadline-aware.
            Built for you.
          </p>

          {/* CTAs */}
          <div className={styles.ctaRow}>
            <Link href="/signup">
              <button className={`${styles.ctaBtn} ${styles.ctaPrimary}`}>
                I&apos;m a Student →
              </button>
            </Link>
            <Link href="/recruiter/signup">
              <button className={`${styles.ctaBtn} ${styles.ctaSecondary}`}>
                I&apos;m a Recruiter →
              </button>
            </Link>
          </div>

          {/* Live ticker strip */}
          <div className={styles.tickerStrip}>
            <span className={styles.tickerItem}>🟢 3 new jobs posted in the last hour</span>
            <span className={styles.tickerDivider}>•</span>
            <span className={styles.tickerItem}>🎯 142 students matched today</span>
            <span className={styles.tickerDivider}>•</span>
            <span className={styles.tickerItem}>🔥 Netflix hiring — closes in 14h</span>
          </div>
        </div>
      </section>

      {/* ═══════ STATS ═══════ */}
      <section className={styles.section}>
        <p className={styles.sectionLabel}>The Numbers Speak</p>
        <h2 className={styles.sectionTitle}>Trusted by Thousands</h2>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statIcon}>💼</span>
            <div className={styles.statValue} ref={stat1}>0+</div>
            <div className={styles.statLabel}>Jobs Posted</div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statIcon}>🎓</span>
            <div className={styles.statValue} ref={stat2}>0+</div>
            <div className={styles.statLabel}>Students Placed</div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statIcon}>🏢</span>
            <div className={styles.statValue} ref={stat3}>0+</div>
            <div className={styles.statLabel}>Companies Hiring</div>
          </div>
        </div>
      </section>

      {/* ═══════ HOW IT WORKS ═══════ */}
      <section className={styles.section}>
        <p className={styles.sectionLabel}>How It Works</p>
        <h2 className={styles.sectionTitle}>Land Your Dream Role in 3 Steps</h2>

        <div className={styles.stepsRow}>
          <div className={styles.stepCard}>
            <div className={styles.stepBadge}>1</div>
            <span className={styles.stepIcon}>📄</span>
            <div className={styles.stepTitle}>Upload Your Resume</div>
            <div className={styles.stepDesc}>
              Drop your resume and our AI instantly extracts and categorizes your skills.
            </div>
          </div>

          <div className={styles.stepArrow}>→</div>

          <div className={styles.stepCard}>
            <div className={styles.stepBadge}>2</div>
            <span className={styles.stepIcon}>⚡</span>
            <div className={styles.stepTitle}>AI Matches You Instantly</div>
            <div className={styles.stepDesc}>
              Our engine scores your profile against open roles for the best fit.
            </div>
          </div>

          <div className={styles.stepArrow}>→</div>

          <div className={styles.stepCard}>
            <div className={styles.stepBadge}>3</div>
            <span className={styles.stepIcon}>✅</span>
            <div className={styles.stepTitle}>Apply in One Click</div>
            <div className={styles.stepDesc}>
              Hit apply and track your applications — all from one dashboard.
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ FEATURED OPPORTUNITIES ═══════ */}
      <section className={styles.section}>
        <p className={styles.sectionLabel}>Featured Opportunities</p>
        <h2 className={styles.sectionTitle}>Hot Roles Hiring Now</h2>

        <div className={styles.jobsGrid}>
          {FEATURED_JOBS.map((job) => (
            <div key={job.title} className={styles.jobCard}>
              <div className={styles.jobHeader}>
                <div
                  className={styles.jobLogo}
                  style={{ background: job.logoBg, color: "#fff" }}
                >
                  {job.logo}
                </div>
                <div>
                  <div className={styles.jobTitle}>{job.title}</div>
                  <div className={styles.jobCompany}>{job.company}</div>
                </div>
              </div>

              <div className={styles.jobMeta}>
                <span className={styles.metaPill}>{job.location}</span>
                <span className={styles.metaPill}>{job.salary}</span>
                <span className={`${styles.metaPill} ${styles.matchPill}`}>
                  {job.match} Match
                </span>
              </div>

              <button className={styles.applyBtn}>Quick Apply →</button>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ UNIVERSITIES MARQUEE ═══════ */}
      <div className={styles.marqueeSection}>
        <p className={styles.sectionLabel} style={{ marginBottom: "2rem" }}>
          Trusted by Students From
        </p>
        <div className={styles.marqueeTrack}>
          <div className={styles.marqueeList}>
            {UNIVERSITIES.map((u) => (
              <span key={u} className={styles.marqueeItem}>{u}</span>
            ))}
          </div>
          <div className={styles.marqueeList} aria-hidden="true">
            {UNIVERSITIES.map((u) => (
              <span key={u + "-dup"} className={styles.marqueeItem}>{u}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════ COMPANY LOGOS ═══════ */}
      <section className={styles.logosSection}>
        <p className={styles.sectionLabel}>Partnered With</p>
        <h2 className={styles.sectionTitle} style={{ marginBottom: "2.5rem" }}>
          Industry Leaders
        </h2>
        <div className={styles.logosRow}>
          {COMPANIES.map((c) => (
            <div
              key={c.name}
              className={styles.logoCircle}
              style={{ background: c.color }}
              title={c.name}
            >
              {c.letter}
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <div className={styles.footerLogo}>
              <span className="text-gradient-gold">KonVerge</span> Jobs
            </div>
            <p className={styles.footerTagline}>
              The premium, AI-powered job platform built for students and
              recruiters. Find your next opportunity today.
            </p>
          </div>

          <div>
            <div className={styles.footerHeading}>Platform</div>
            <Link href="/jobs" className={styles.footerLink}>Find Jobs</Link>
            <Link href="/dashboard" className={styles.footerLink}>Dashboard</Link>
            <Link href="/recruiter/post" className={styles.footerLink}>Post a Job</Link>
          </div>

          <div>
            <div className={styles.footerHeading}>Company</div>
            <Link href="#" className={styles.footerLink}>About Us</Link>
            <Link href="#" className={styles.footerLink}>Careers</Link>
            <Link href="#" className={styles.footerLink}>Blog</Link>
          </div>

          <div>
            <div className={styles.footerHeading}>Legal</div>
            <Link href="#" className={styles.footerLink}>Privacy Policy</Link>
            <Link href="#" className={styles.footerLink}>Terms of Service</Link>
            <Link href="#" className={styles.footerLink}>Cookie Policy</Link>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span className={styles.footerCopyright}>
            © 2026 KonVerge Jobs. All rights reserved.
          </span>
          <div className={styles.socialRow}>
            <span className={styles.socialIcon} title="Twitter">𝕏</span>
            <span className={styles.socialIcon} title="LinkedIn">in</span>
            <span className={styles.socialIcon} title="GitHub">⌘</span>
            <span className={styles.socialIcon} title="Instagram">◎</span>
          </div>
        </div>
      </footer>
    </>
  );
}
