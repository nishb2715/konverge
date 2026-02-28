"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const Antigravity = dynamic(() => import("@/components/ui/Antigravity"), {
    ssr: false,
});

export default function ParticleBackground() {
    const [show, setShow] = useState(false);
    const [mouse, setMouse] = useState({ x: 0, y: 0 });

    useEffect(() => {
        // 1. Handle Responsive Check
        const check = () => setShow(window.innerWidth > 768);
        check();

        // 2. Track Mouse Movement
        const handleMouseMove = (e: MouseEvent) => {
            setMouse({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener("resize", check);
        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("resize", check);
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    if (!show) return null;

    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                zIndex: 0,
                pointerEvents: "none", // Keeps the background from blocking clicks on your UI
                willChange: "transform",
            }}
        >
            <Antigravity
                count={400} // Slightly increased for a better "spread" feel
                color="#D4A017"
                particleSize={1.5}
                autoAnimate={true}
                waveSpeed={0.4}
                waveAmplitude={1}
                pulseSpeed={3}
                canvasBg="transparent"
                /* Add these interaction props. 
                   (Note: Ensure your Antigravity component is coded to accept mouse/hover props) 
                */
                mouseX={mouse.x}
                mouseY={mouse.y}
                interact={true}
                repelRadius={150} // Distance particles stay away from the cursor
            />
        </div>
    );
}