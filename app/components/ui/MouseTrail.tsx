"use client";

import { useEffect, useRef } from "react";

export default function MouseTrail() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const pointsRef = useRef<{ x: number; y: number; color: string; age: number }[]>([]);
    const mouseRef = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let hue = 0;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();

        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };

            // Add a new point with some jitter for "zig zag" effect
            const jitter = 5; // Amount of zig-zag
            const startX = e.clientX + (Math.random() - 0.5) * jitter;
            const startY = e.clientY + (Math.random() - 0.5) * jitter;

            pointsRef.current.push({
                x: startX,
                y: startY,
                color: `hsl(${hue}, 100%, 50%)`,
                age: 0,
            });

            hue = (hue + 5) % 360; // Cycle colors
        };

        window.addEventListener("mousemove", handleMouseMove);

        const animate = () => {
            if (!ctx || !canvas) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Filter dead points
            pointsRef.current = pointsRef.current.filter((p) => p.age < 50);

            // Draw trail
            ctx.lineWidth = 3;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";

            for (let i = 0; i < pointsRef.current.length - 1; i++) {
                const p1 = pointsRef.current[i];
                const p2 = pointsRef.current[i + 1];

                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);

                // Update age
                p1.age += 1;

                // Fade out
                const opacity = 1 - p1.age / 50;
                ctx.strokeStyle = p1.color.replace(")", `, ${opacity})`).replace("hsl", "hsla");

                ctx.stroke();
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            window.removeEventListener("mousemove", handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-[9998]"
            style={{ mixBlendMode: 'screen' }}
        />
    );
}
