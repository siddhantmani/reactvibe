"use client";

import { ElementType, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export type OutlineFillTrigger = "loop" | "view" | "hover";
export type OutlineFillDirection = "right" | "left" | "up" | "down";

export interface OutlineFillProps {
    text?: string;
    as?: ElementType; // "h1", "h2", "p", "span"…
    className?: string;

    // Colours (light mode / dark mode)
    outlineColor?: string;
    fillColor?: string;
    outlineColorDark?: string;
    fillColorDark?: string;
    strokeWidth?: number; // outline thickness in px

    // Fill
    direction?: OutlineFillDirection; // which way the colour fills: "right" = left to right, "up" = bottom to top…
    progress?: number; // 0–1; set it to drive the fill yourself (e.g. a loading %), the trigger is then ignored
    trigger?: OutlineFillTrigger; // "loop" = fill, hold, empty, repeat; "view" = fill once when seen; "hover" = fill while hovered
    duration?: number; // seconds to fill
    holdTime?: number; // seconds it stays full before emptying (loop)

    animate?: boolean;
}

// Clip shapes for "p" filled (0–1), per direction
const clipFor = (dir: OutlineFillDirection, p: number) => {
    const rest = `${((1 - p) * 100).toFixed(2)}%`;
    if (dir === "right") return `inset(0 ${rest} 0 0)`;
    if (dir === "left") return `inset(0 0 0 ${rest})`;
    if (dir === "up") return `inset(${rest} 0 0 0)`;
    return `inset(0 0 ${rest} 0)`;
};
// When looping, the fill leaves through the far side, like a progress bar passing through
const exitFor = (dir: OutlineFillDirection) =>
    dir === "right" ? "inset(0 0 0 100%)" : dir === "left" ? "inset(0 100% 0 0)" : dir === "up" ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)";

export default function OutlineFill({
    text = "Loading brilliance",
    as: Tag = "h1",
    className = "text-6xl font-extrabold tracking-tight",

    outlineColor = "#a1a1aa",
    fillColor = "#0891b2",
    outlineColorDark = "#52525b",
    fillColorDark = "#22d3ee",
    strokeWidth = 1.5,

    direction = "right",
    progress,
    trigger = "loop",
    duration = 1.6,
    holdTime = 1.2,

    animate = true,
}: OutlineFillProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const rootRef = useRef<HTMLElement>(null);
    const inView = useInView(rootRef, { once: true, amount: 0.5 });
    const [hovered, setHovered] = useState(false);

    const controlled = typeof progress === "number";
    const ease = "cubic-bezier(.65,0,.35,1)";

    // One loop: fill → hold → empty out the far side → short rest
    const cycle = duration * 2 + holdTime + 0.4;
    const pct = (t: number) => ((t / cycle) * 100).toFixed(2);

    let fillStyle: { clipPath: string; transition?: string; animation?: string };
    if (!motionOn) {
        fillStyle = { clipPath: clipFor(direction, controlled ? Math.min(1, Math.max(0, progress!)) : 1) };
    } else if (controlled) {
        fillStyle = { clipPath: clipFor(direction, Math.min(1, Math.max(0, progress!))), transition: `clip-path 0.5s ${ease}` };
    } else if (trigger === "loop") {
        fillStyle = { clipPath: clipFor(direction, 0), animation: inView ? `outline-fill-${uid} ${cycle}s ${ease} infinite` : undefined };
    } else {
        const full = trigger === "view" ? inView : hovered;
        fillStyle = { clipPath: clipFor(direction, full ? 1 : 0), transition: `clip-path ${duration}s ${ease} ${trigger === "view" ? "0.2s" : "0s"}` };
    }

    return (
        <motion.div
            className="inline-block"
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <style>{`
                @keyframes outline-fill-${uid} {
                    0% { clip-path: ${clipFor(direction, 0)}; }
                    ${pct(duration)}%, ${pct(duration + holdTime)}% { clip-path: ${clipFor(direction, 1)}; }
                    ${pct(duration * 2 + holdTime)}%, 100% { clip-path: ${exitFor(direction)}; }
                }
                .outline-fill-${uid} { --o-line: ${outlineColor}; --o-fill: ${fillColor}; }
                .dark .outline-fill-${uid} { --o-line: ${outlineColorDark}; --o-fill: ${fillColorDark}; }
            `}</style>
            <Tag ref={rootRef} className={`outline-fill-${uid} ${className}`}>
                {/* Bottom padding gives letters like g, y and p room inside the fill */}
                <span className="relative -mb-[0.12em] inline-block pb-[0.12em]">
                    {/* The hollow outline */}
                    <span style={{ color: "transparent", WebkitTextStroke: `${strokeWidth}px var(--o-line)` }}>{text}</span>

                    {/* The same text, solid, revealed by the moving clip */}
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 pb-[0.12em]"
                        style={{
                            color: "var(--o-fill)",
                            WebkitTextStroke: `${strokeWidth}px var(--o-fill)`,
                            ...fillStyle,
                        }}
                    >
                        {text}
                    </span>
                </span>
            </Tag>
        </motion.div>
    );
}