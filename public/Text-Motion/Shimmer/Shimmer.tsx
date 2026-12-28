"use client";

import { CSSProperties, ElementType, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type ShimmerTrigger = "loop" | "view" | "hover";

export interface ShimmerProps {
    text?: string;
    as?: ElementType; // "h1", "h2", "p", "span"…
    className?: string;

    // Colours (light mode / dark mode)
    baseColor?: string; // the resting text colour, light mode
    shineColor?: string; // the band of light, light mode
    baseColorDark?: string;
    shineColorDark?: string;

    // Motion
    duration?: number; // seconds for one sweep
    pause?: number; // seconds between sweeps
    bandWidth?: number; // width of the band of light, in % of the text (5–40)
    angle?: number; // tilt of the band, in degrees
    direction?: "left" | "right"; // which way the light travels to
    trigger?: ShimmerTrigger; // "loop" = keeps sweeping, "view" = once when seen, "hover" = while hovered

    animate?: boolean;
}

export default function Shimmer({
    text = "Shimmering headline",
    as: Tag = "h1",
    className = "text-5xl font-bold tracking-tight",

    baseColor = "#a1a1aa",
    shineColor = "#0a0a0a",
    baseColorDark = "#3f3f46",
    shineColorDark = "#ffffff",

    duration = 2,
    pause = 0.8,
    bandWidth = 15,
    angle = 110,
    direction = "right",
    trigger = "loop",

    animate = true,
}: ShimmerProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [hovered, setHovered] = useState(false);

    const band = Math.min(40, Math.max(5, bandWidth)) / 2;
    const cycle = duration + pause;
    const sweepEnd = Math.round((duration / cycle) * 100); // % of the cycle spent sweeping
    const from = direction === "right" ? "150%" : "-50%";
    const to = direction === "right" ? "-50%" : "150%";

    const running = motionOn && (trigger !== "hover" || hovered);
    const animation =
        trigger === "view"
            ? `shimmer-${uid} ${duration}s ease-in-out 0.3s 1 both`
            : `shimmer-${uid} ${cycle}s ease-in-out infinite`;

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
                @keyframes shimmer-${uid} {
                    0% { background-position: ${from} 0; }
                    ${trigger === "view" ? "100%" : `${sweepEnd}%, 100%`} { background-position: ${to} 0; }
                }
                .shimmer-${uid} { --s-base: ${baseColor}; --s-shine: ${shineColor}; }
                .dark .shimmer-${uid} { --s-base: ${baseColorDark}; --s-shine: ${shineColorDark}; }
            `}</style>
            <Tag
                // Bottom padding gives letters like g, y and p room: the gradient only paints inside the box
                className={`shimmer-${uid} ${className} -mb-[0.12em] pb-[0.12em]`}
                style={
                    // Without motion, show the text plainly in the bright colour (dim grey alone is hard to read)
                    !motionOn
                        ? ({ color: "var(--s-shine)" } as CSSProperties)
                        : ({
                            backgroundImage: `linear-gradient(${angle}deg, var(--s-base) 0%, var(--s-base) ${50 - band}%, var(--s-shine) 50%, var(--s-base) ${50 + band}%, var(--s-base) 100%)`,
                            backgroundSize: "250% 100%",
                            backgroundPosition: `${from} 0`,
                            WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                            color: "transparent",
                            animation: running ? animation : undefined,
                        } as CSSProperties)
                }
            >
                {text}
            </Tag>
        </motion.div>
    );
}