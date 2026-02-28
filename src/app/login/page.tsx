"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "../auth.module.css";
import GlassCard from "@/components/GlassCard";
import Input from "@/components/Input";
import GlassButton from "@/components/GlassButton";

export default function Login() {
    const [role, setRole] = useState<"seeker" | "poster">("seeker");

    return (
        <div className={styles.container}>
            <GlassCard className={styles.authCard} glow>
                <div>
                    <h1 className={styles.title}>Welcome Back</h1>
                    <p className={styles.subtitle}>Sign in to your KonVerge account</p>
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
                    <Input type="email" label="Email Address" placeholder="you@example.com" required />
                    <Input type="password" label="Password" placeholder="••••••••" required />
                    <Link href="#" className={styles.forgotPassword}>Forgot Password?</Link>

                    <Link href={role === "seeker" ? "/onboarding" : "/recruiter/dashboard"} style={{ width: '100%', marginTop: '1rem' }}>
                        <GlassButton variant="primary" style={{ width: '100%' }}>Sign In</GlassButton>
                    </Link>
                </form>

                <div className={styles.footer}>
                    Don&apos;t have an account?
                    <Link href="/signup" className={styles.footerLink}>Sign up</Link>
                </div>
            </GlassCard>
        </div>
    );
}
