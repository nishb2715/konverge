"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "../auth.module.css";
import GlassCard from "@/components/GlassCard";
import Input from "@/components/Input";
import GlassButton from "@/components/GlassButton";

export default function Signup() {
    const [role, setRole] = useState<"seeker" | "poster">("seeker");

    return (
        <div className={styles.container}>
            <GlassCard className={styles.authCard} glow>
                <div>
                    <h1 className={styles.title}>Create Account</h1>
                    <p className={styles.subtitle}>Join KonVerge to find your future</p>
                </div>

                <div className={styles.roleToggle}>
                    <button
                        className={role === "seeker" ? styles.activeRole : ""}
                        onClick={() => setRole("seeker")}
                    >
                        Job Seeker
                    </button>
                    <button
                        className={role === "poster" ? styles.activeRole : ""}
                        onClick={() => setRole("poster")}
                    >
                        Job Poster
                    </button>
                </div>

                <div className={styles.socialButtons}>
                    <GlassButton variant="secondary" style={{ width: '100%' }}>Google</GlassButton>
                    <GlassButton variant="secondary" style={{ width: '100%' }}>LinkedIn</GlassButton>
                </div>

                <div className={styles.divider}>or</div>

                <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                    <Input type="text" label="Full Name" placeholder="John Doe" required />
                    <Input type="email" label="Email Address" placeholder="you@example.com" required />
                    <Input type="password" label="Password" placeholder="••••••••" required />

                    <Link href={role === "seeker" ? "/onboarding" : "/recruiter/dashboard"} style={{ width: '100%', marginTop: '1rem' }}>
                        <GlassButton variant="primary" style={{ width: '100%' }}>Create Account</GlassButton>
                    </Link>
                </form>

                <div className={styles.footer}>
                    Already have an account?
                    <Link href="/login" className={styles.footerLink}>Sign in</Link>
                </div>
            </GlassCard>
        </div>
    );
}
