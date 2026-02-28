"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
    const pathname = usePathname();
    const [role, setRole] = useState<"seeker" | "poster">("seeker");
    const [isOpen, setIsOpen] = useState(false);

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

    const links = role === "seeker" ? seekerLinks : posterLinks;

    return (
        <>
            <button className={styles.mobileToggle} onClick={() => setIsOpen(!isOpen)}>
                ☰
            </button>

            <aside className={`${styles.sidebar} glass-panel ${isOpen ? styles.open : ""}`}>
                <div className={styles.logo}>
                    <span className="text-gradient-gold">KonVerge</span> Jobs
                </div>

                <div className={styles.roleToggle}>
                    <button
                        className={role === "seeker" ? styles.activeRole : ""}
                        onClick={() => setRole("seeker")}
                    >
                        Student
                    </button>
                    <button
                        className={role === "poster" ? styles.activeRole : ""}
                        onClick={() => setRole("poster")}
                    >
                        Recruiter
                    </button>
                </div>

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
                    <Link href="/login" className={`${styles.navLink} hover-glow`} onClick={() => setIsOpen(false)}>
                        Login / Signup
                    </Link>
                </div>
            </aside>

            {isOpen && <div className={styles.overlay} onClick={() => setIsOpen(false)}></div>}
        </>
    );
}
