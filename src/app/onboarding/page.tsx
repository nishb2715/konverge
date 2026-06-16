"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import GlassButton from "@/components/GlassButton";
import styles from "./onboarding.module.css";

const SKILL_CATEGORIES = [
    { id: "technical", label: "Technical" },
    { id: "programming", label: "Programming" },
    { id: "tools", label: "Tools & Platforms" },
    { id: "soft", label: "Soft Skills" },
    { id: "domain", label: "Domain Knowledge" },
];

export default function ResumeSkillExtractor() {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [skills, setSkills] = useState<Record<string, string[]> | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [dragOver, setDragOver] = useState(false);
    const fileRef = useRef<HTMLInputElement>(null);

    const handleFile = (f: File | null) => {
        if (!f) return;
        const validTypes = ["application/pdf", "text/plain", "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
        if (!validTypes.includes(f.type) && !f.name.match(/\.(pdf|txt|doc|docx)$/i)) {
            setError("Please upload a PDF, TXT, DOC, or DOCX file.");
            return;
        }
        setFile(f);
        setSkills(null);
        setError(null);
    };

    const extractSkills = async () => {
        if (!file) return;
        setLoading(true);
        setError(null);

        try {
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch("/api/extract-skills", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to process resume");
            }

            const data = await response.json();
            setSkills(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to extract skills. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const totalSkills = skills
        ? Object.values(skills).reduce((acc, arr) => acc + (arr?.length || 0), 0)
        : 0;

    const onBrowseClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        fileRef.current?.click();
    };

    return (
        <div className={styles['onboarding-container']}>
            <div className={styles['onboarding-content']}>

                {/* Header */}
                <div>
                    <h1 className={styles.title}>
                        SKILL<span className={styles.highlight}>_</span>EXTRACTOR
                    </h1>
                    <p className={styles.subtitle}>
                        UPLOAD YOUR RESUME → AI EXTRACTS YOUR SKILLS
                    </p>
                </div>

                {/* Upload Zone */}
                {!skills && !loading && (
                    <div
                        className={`${styles['upload-zone']} ${dragOver ? styles['drag-over'] : ""}`}
                        onClick={onBrowseClick}
                        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={(e) => {
                            e.preventDefault();
                            setDragOver(false);
                            const droppedFile = e.dataTransfer.files[0];
                            if (droppedFile) handleFile(droppedFile);
                        }}
                    >
                        <input
                            id="resume-upload"
                            ref={fileRef}
                            type="file"
                            accept=".pdf,.txt,.doc,.docx"
                            style={{ display: "none" }}
                            onChange={(e) => handleFile(e.target.files?.[0] || null)}
                        />

                        {!file ? (
                            <>
                                <div className={styles['icon-large']}>📄</div>
                                <div style={{ color: "var(--color-text-primary)", fontSize: "1.2rem", marginBottom: "0.5rem" }}>
                                    Drop your resume here or
                                </div>
                                <button
                                    type="button"
                                    onClick={onBrowseClick}
                                    style={{
                                        background: "none",
                                        border: "none",
                                        color: "#D4A017",
                                        textDecoration: "underline",
                                        cursor: "pointer",
                                        fontSize: "1.1rem",
                                        fontWeight: "bold",
                                        marginBottom: "1rem",
                                        fontFamily: "inherit",
                                    }}
                                >
                                    Browse Files
                                </button>
                                <div className={styles['file-info']}>PDF, TXT, DOC, DOCX up to 10MB</div>
                            </>
                        ) : (
                            <>
                                <div className={styles['icon-large']} style={{ color: "var(--color-primary)" }}>✅</div>
                                <div className={styles['file-name']}>{file.name}</div>
                                <div className={styles['file-info']}>
                                    {(file.size / 1024).toFixed(1)} KB · Click to change
                                </div>
                            </>
                        )}
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className={styles['error-message']}>
                        ⚠ {error}
                    </div>
                )}

                {/* Actions (Extract / Clear) */}
                {!skills && !loading && file && (
                    <div className={styles.actions}>
                        <GlassButton
                            variant="primary"
                            onClick={(e) => { e.stopPropagation(); extractSkills(); }}
                        >
                            EXTRACT SKILLS →
                        </GlassButton>
                        <GlassButton
                            variant="secondary"
                            onClick={(e) => {
                                e.stopPropagation();
                                setFile(null);
                                setError(null);
                                if (fileRef.current) fileRef.current.value = "";
                            }}
                        >
                            CLEAR
                        </GlassButton>
                    </div>
                )}

                {/* Loading State */}
                {loading && (
                    <div className={styles['loading-container']}>
                        <div className={styles.spinner}></div>
                        <div className={styles['loading-text']}>ANALYZING RESUME...</div>
                    </div>
                )}

                {/* Results */}
                {skills && !loading && (
                    <div className={styles['fade-in']}>
                        <div className={styles['results-header']}>
                            <h2 className={styles['results-title']}>SKILLS FOUND</h2>
                            <span className={styles['results-count']}>{totalSkills} skills</span>
                        </div>

                        {SKILL_CATEGORIES.map(cat => {
                            const items = skills[cat.id] || [];
                            if (items.length === 0) return null;
                            return (
                                <div key={cat.id} className={styles['category-group']}>
                                    <div className={styles['category-header']}>
                                        <span className={styles['category-name']}>{cat.label}</span>
                                        <span className={styles['category-count']}>{items.length} skills</span>
                                    </div>
                                    <div className={styles['skills-grid']}>
                                        {items.map((skill, i) => (
                                            <span key={i} className={styles['skill-chip']}>
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}

                        <div className={styles['continue-section']}>
                            <GlassButton
                                variant="primary"
                                onClick={async () => {
                                    // Save skills to profile
                                    if (skills) {
                                        await fetch('/api/profile', {
                                            method: 'PUT',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify({ skills }),
                                        });
                                    }
                                    router.push('/dashboard');
                                }}
                            >
                                CONTINUE TO DASHBOARD →
                            </GlassButton>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}