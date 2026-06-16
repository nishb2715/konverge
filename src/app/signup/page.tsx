"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "../auth.module.css";
import GlassCard from "@/components/GlassCard";
import Input from "@/components/Input";
import GlassButton from "@/components/GlassButton";
import { useAuth } from "@/context/AuthContext";

export default function Signup() {
    const [role, setRole] = useState<"seeker" | "poster">("seeker");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { signup } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const result = await signup(name, email, password, role);

        if (result.error) {
            setError(result.error);
            setLoading(false);
            return;
        }

        if (role === "seeker") {
            router.push("/onboarding");
        } else {
            router.push("/recruiter/dashboard");
        }
    };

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
                        type="text"
                        label="Full Name"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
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

                    <GlassButton
                        variant="primary"
                        type="submit"
                        style={{ width: '100%', marginTop: '1rem', opacity: loading ? 0.7 : 1 }}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </GlassButton>
                </form>

                <div className={styles.footer}>
                    Already have an account?
                    <Link href="/login" className={styles.footerLink}>Sign in</Link>
                </div>
            </GlassCard>
        </div>
    );
}
