"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./Sidebar.module.css";
import { useAuth } from "@/context/AuthContext";

export default function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    // Auto-detect role from auth, fallback to seeker
    const role = user?.role || "seeker";

    const seekerLinks = [
        { name: "Home", path: "/" },
        { name: "Dashboard", path: "/dashboard" },
        { name: "Find Jobs", path: "/jobs" },
        { name: "My Profile", path: "/profile" },
    ];

    const posterLinks = [
        { name: "Home", path: "/" },
        { name: "Dashboard", path: "/recruiter/dashboard" },
        { name: "Post a Job", path: "/recruiter/post" },
        { name: "Review Applicants", path: "/recruiter/review" },
    ];

    const links = role === "poster" ? posterLinks : seekerLinks;

    return (
        <>
            <button className={styles.mobileToggle} onClick={() => setIsOpen(!isOpen)}>
                ☰
            </button>

            <aside className={`${styles.sidebar} glass-panel ${isOpen ? styles.open : ""}`}>
                <div className={styles.logo}>
                    <span className="text-gradient-gold">KonVerge</span> Jobs
                </div>

                {user && (
                    <div style={{
                        padding: '0.75rem 1rem',
                        background: 'rgba(212, 160, 23, 0.08)',
                        borderRadius: '0.5rem',
                        margin: '0 0.5rem 1rem',
                        fontSize: '0.8125rem',
                    }}>
                        <div style={{ fontWeight: 600, color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>
                            {user.name}
                        </div>
                        <div style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
                            {role === 'poster' ? '🏢 Recruiter' : '🎓 Job Seeker'}
                        </div>
                    </div>
                )}

                <nav className={styles.nav}>
                    {links.map((link) => (
                        <Link
                            key={link.path}
                            href={link.path}
                            className={`${styles.navLink} ${pathname === link.path ? styles.active : ""} hover-glow`}
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                <div className={styles.bottomNav}>
                    {user ? (
                        <button
                            className={`${styles.navLink} hover-glow`}
                            onClick={() => { setIsOpen(false); logout(); }}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left', color: 'inherit', font: 'inherit', padding: 'inherit' }}
                        >
                            Logout
                        </button>
                    ) : (
                        <Link href="/login" className={`${styles.navLink} hover-glow`} onClick={() => setIsOpen(false)}>
                            Login / Signup
                        </Link>
                    )}
                </div>
            </aside>

            {isOpen && <div className={styles.overlay} onClick={() => setIsOpen(false)}></div>}
        </>
    );
}
