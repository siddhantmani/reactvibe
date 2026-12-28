"use client";

import { ElementType, PointerEvent as ReactPointerEvent, useEffect, useId, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type LanternMode = "auto" | "cursor" | "both";

export interface LanternProps {
    text?: string;
    as?: ElementType; // "h1", "h2", "p", "span"…
    className?: string;

    // Colours (light mode / dark mode)
    dimColor?: string; // the text in the dark, light mode
    litColor?: string; // the text where the light falls, light mode
    dimColorDark?: string;
    litColorDark?: string;

    // Light
    mode?: LanternMode; // "auto" = glides on its own, "cursor" = follows the pointer, "both" = glides, and follows while hovered
    radius?: number; // size of the light, in px
    softness?: number; // 0 = hard edge, 1 = very soft fade
    speed?: number; // seconds for one glide across and back (auto)
    follow?: number; // how quickly the light catches up to the pointer, 0.05 (lazy) to 0.4 (snappy)

    animate?: boolean;
}

export default function Lantern({
    text = "Find what matters",
    as: Tag = "h1",
    className = "text-6xl font-bold tracking-tight",

    dimColor = "#e4e4e7",
    litColor = "#0a0a0a",
    dimColorDark = "#1f1f23",
    litColorDark = "#fafafa",

    mode = "both",
    radius = 140,
    softness = 0.6,
    speed = 5,
    follow = 0.15,

    animate = true,
}: LanternProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const boxRef = useRef<HTMLSpanElement>(null);
    const pointer = useRef<{ x: number; y: number } | null>(null);

    // Move the light by writing two CSS variables every frame (no React re-renders)
    useEffect(() => {
        const el = boxRef.current;
        if (!el || !motionOn) return;
        let raf = 0;
        let x = -radius;
        let y = el.offsetHeight / 2;
        const started = performance.now();

        const tick = (now: number) => {
            const w = el.offsetWidth;
            const h = el.offsetHeight;
            let tx: number;
            let ty: number;
            if (pointer.current && mode !== "auto") {
                tx = pointer.current.x;
                ty = pointer.current.y;
            } else if (mode === "cursor") {
                // Cursor-only: rest just off the left edge until the pointer arrives
                tx = -radius;
                ty = h / 2;
            } else {
                // Glide across and back along a gentle curve, slightly past both ends
                const t = ((now - started) / 1000 / speed) * Math.PI * 2;
                tx = w / 2 + Math.sin(t - Math.PI / 2) * (w / 2 + radius * 0.3);
                ty = h / 2 + Math.sin(t * 2) * h * 0.15;
            }
            const k = pointer.current && mode !== "auto" ? follow : 0.08;
            x += (tx - x) * k;
            y += (ty - y) * k;
            el.style.setProperty("--lx", `${x.toFixed(1)}px`);
            el.style.setProperty("--ly", `${y.toFixed(1)}px`);
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [motionOn, mode, radius, speed, follow]);

    const onMove = (e: ReactPointerEvent) => {
        const r = boxRef.current?.getBoundingClientRect();
        if (!r || !boxRef.current) return;
        // Convert from screen pixels to the element's own size, so it works inside scaled previews too
        const sx = boxRef.current.offsetWidth / (r.width || 1);
        const sy = boxRef.current.offsetHeight / (r.height || 1);
        pointer.current = { x: (e.clientX - r.left) * sx, y: (e.clientY - r.top) * sy };
    };

    const hard = Math.round(radius * (1 - Math.min(1, Math.max(0, softness))));
    const mask = `radial-gradient(circle at var(--lx, -999px) var(--ly, 50%), #000 0px, #000 ${hard}px, transparent ${radius}px)`;

    return (
        <motion.div
            className="inline-block"
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <style>{`
                .lantern-${uid} { --l-dim: ${dimColor}; --l-lit: ${litColor}; }
                .dark .lantern-${uid} { --l-dim: ${dimColorDark}; --l-lit: ${litColorDark}; }
            `}</style>
            <Tag className={`lantern-${uid} ${className}`}>
                <span
                    ref={boxRef}
                    // Bottom padding gives letters like g, y and p room inside the light
                    className="relative -mb-[0.12em] inline-block pb-[0.12em]"
                    onPointerMove={mode !== "auto" && motionOn ? onMove : undefined}
                    onPointerLeave={() => (pointer.current = null)}
                >
                    {/* The text in the dark (without motion it's shown fully lit, so it's always readable) */}
                    <span style={{ color: motionOn ? "var(--l-dim)" : "var(--l-lit)" }}>{text}</span>

                    {/* The same text, lit, visible only inside the light */}
                    {motionOn && (
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0"
                            style={{ color: "var(--l-lit)", WebkitMaskImage: mask, maskImage: mask }}
                        >
                            {text}
                        </span>
                    )}
                </span>
            </Tag>
        </motion.div>
    );
}