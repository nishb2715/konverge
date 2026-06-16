"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import styles from "../auth.module.css";
import GlassCard from "@/components/GlassCard";
import Input from "@/components/Input";
import GlassButton from "@/components/GlassButton";
import { useAuth } from "@/context/AuthContext";

function LoginForm() {
    const [role, setRole] = useState<"seeker" | "poster">("seeker");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const result = await login(email, password);

        if (result.error) {
            setError(result.error);
            setLoading(false);
            return;
        }

        const redirect = searchParams.get("redirect");
        if (redirect) {
            router.push(redirect);
        } else if (role === "seeker") {
            router.push("/dashboard");
        } else {
            router.push("/recruiter/dashboard");
        }
    };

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

                {error && (
                    <div style={{
                        background: 'rgba(239, 68, 68, 0.15)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        borderRadius: '0.5rem',
                        padding: '0.75rem 1rem',
                        color: '#ef4444',
                        fontSize: '0.875rem',
                        marginBottom: '0.5rem',
                    }}>
                        {error}
                    </div>
                )}

                <form className={styles.form} onSubmit={handleSubmit}>
                    <Input
                        type="email"
                        label="Email Address"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Input
                        type="password"
                        label="Password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <Link href="#" className={styles.forgotPassword}>Forgot Password?</Link>

                    <GlassButton
                        variant="primary"
                        type="submit"
                        style={{ width: '100%', marginTop: '1rem', opacity: loading ? 0.7 : 1 }}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </GlassButton>
                </form>

                <div className={styles.footer}>
                    Don&apos;t have an account?
                    <Link href="/signup" className={styles.footerLink}>Sign up</Link>
                </div>

                <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(212, 160, 23, 0.1)', borderRadius: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    <strong style={{ color: 'var(--color-text-main)' }}>Demo accounts:</strong><br />
                    Seeker: alex@example.com / password123<br />
                    Recruiter: recruiter@netflix.com / password123
                </div>
            </GlassCard>
        </div>
    );
}

export default function Login() {
    return (
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
            <LoginForm />
        </Suspense>
    );
}
