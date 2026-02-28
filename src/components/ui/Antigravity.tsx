"use client";

import { useEffect, useRef, useCallback } from "react";

interface Particle {
    x: number;
    y: number;
    baseX: number;
    baseY: number;
    vx: number;
    vy: number;
    size: number;
    alpha: number;
    phase: number;
}

interface AntigravityProps {
    count?: number;
    color?: string;
    particleSize?: number;
    autoAnimate?: boolean;
    waveSpeed?: number;
    waveAmplitude?: number;
    pulseSpeed?: number;
    canvasBg?: string;
    mouseX?: number;
    mouseY?: number;
    interact?: boolean;
    repelRadius?: number;
}

export default function Antigravity({
    count = 300,
    color = "#D4A017",
    particleSize = 1.5,
    autoAnimate = true,
    waveSpeed = 0.4,
    waveAmplitude = 1,
    pulseSpeed = 3,
    canvasBg = "transparent",
    mouseX = 0,
    mouseY = 0,
    interact = false,
    repelRadius = 150,
}: AntigravityProps) {
    const mouseRef = useRef({ x: mouseX, y: mouseY });
    mouseRef.current = { x: mouseX, y: mouseY };
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const animFrameRef = useRef<number>(0);
    const timeRef = useRef(0);

    /* Parse the hex color once */
    const parseHex = useCallback((hex: string) => {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return { r, g, b };
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const { r, g, b } = parseHex(color);

        const resize = () => {
            const w = canvas.parentElement?.clientWidth || window.innerWidth;
            const h = canvas.parentElement?.clientHeight || window.innerHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const initParticles = () => {
            const w = canvas.width / dpr;
            const h = canvas.height / dpr;
            particlesRef.current = Array.from({ length: count }, () => {
                const x = Math.random() * w;
                const y = Math.random() * h;
                return {
                    x,
                    y,
                    baseX: x,
                    baseY: y,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: (Math.random() - 0.5) * 0.3,
                    size: particleSize * (0.5 + Math.random()),
                    alpha: 0.15 + Math.random() * 0.45,
                    phase: Math.random() * Math.PI * 2,
                };
            });
        };

        resize();
        initParticles();

        const draw = () => {
            const w = canvas.width / dpr;
            const h = canvas.height / dpr;

            if (canvasBg === "transparent") {
                ctx.clearRect(0, 0, w, h);
            } else {
                ctx.fillStyle = canvasBg;
                ctx.fillRect(0, 0, w, h);
            }

            timeRef.current += 0.016;
            const t = timeRef.current;

            for (const p of particlesRef.current) {
                if (autoAnimate) {
                    p.x += p.vx + Math.sin(t * waveSpeed + p.phase) * waveAmplitude * 0.15;
                    p.y += p.vy + Math.cos(t * waveSpeed + p.phase) * waveAmplitude * 0.15;
                }

                /* Cursor repulsion */
                if (interact && mouseRef.current.x > 0) {
                    const dx = p.x - mouseRef.current.x;
                    const dy = p.y - mouseRef.current.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < repelRadius && dist > 0) {
                        const force = (repelRadius - dist) / repelRadius;
                        p.x += (dx / dist) * force * 3;
                        p.y += (dy / dist) * force * 3;
                    }
                }

                /* Wrap around edges */
                if (p.x < -10) p.x = w + 10;
                if (p.x > w + 10) p.x = -10;
                if (p.y < -10) p.y = h + 10;
                if (p.y > h + 10) p.y = -10;

                /* Pulse alpha */
                const pulse = 0.5 + 0.5 * Math.sin(t * pulseSpeed + p.phase);
                const a = p.alpha * (0.6 + pulse * 0.4);

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a})`;
                ctx.fill();
            }

            animFrameRef.current = requestAnimationFrame(draw);
        };

        draw();
        window.addEventListener("resize", () => {
            resize();
            initParticles();
        });

        return () => {
            cancelAnimationFrame(animFrameRef.current);
            window.removeEventListener("resize", resize);
        };
    }, [count, color, particleSize, autoAnimate, waveSpeed, waveAmplitude, pulseSpeed, canvasBg, parseHex, interact, repelRadius]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                display: "block",
                width: "100%",
                height: "100%",
            }}
        />
    );
}
