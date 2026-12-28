"use client";

import { ElementType, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type GradientFlowTrigger = "loop" | "hover";

// Colours that flow through the text, in order. The loop is seamless, so the last
// colour blends back into the first.
export const defaultColors = ["#8b5cf6", "#22d3ee", "#f472b6", "#f59e0b"];

export interface GradientFlowProps {
    text?: string;
    as?: ElementType; // "h1", "h2", "p", "span"…
    className?: string;

    // Gradient
    colors?: string[]; // any number of colours (2 or more)
    darkColors?: string[]; // optional separate set for dark mode ([] = same as colors)
    angle?: number; // direction of the colour bands, in degrees (90 = left to right)
    spread?: number; // how stretched the colours are: 1.5 = tight bands, 4 = long, soft blends

    // Motion
    duration?: number; // seconds for the colours to travel one full loop
    direction?: "left" | "right"; // which way the colours flow
    trigger?: GradientFlowTrigger; // "loop" = always flowing, "hover" = flows only while hovered

    animate?: boolean;
}

export default function GradientFlow({
    text = "Colors in motion",
    as: Tag = "h1",
    className = "text-5xl font-bold tracking-tight",

    colors = defaultColors,
    darkColors = [],
    angle = 90,
    spread = 3,

    duration = 6,
    direction = "left",
    trigger = "loop",

    animate = true,
}: GradientFlowProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [hovered, setHovered] = useState(false);

    // Repeat the first colour at the end, so one full loop ends exactly where it began
    const gradient = (list: string[]) => {
        const c = list.length >= 2 ? list : [list[0] ?? "#8b5cf6", list[0] ?? "#8b5cf6"];
        return `linear-gradient(${angle}deg, ${[...c, c[0]].join(", ")})`;
    };
    const s = Math.max(1.5, spread);
    const size = s * 100; // background width as % of the text, one copy of the gradient
    // A percentage background-position moves the image by (text width − image width) × p.
    // To slide exactly one image width (a seamless loop), p = s / (s − 1).
    const shift = ((s / (s - 1)) * 100).toFixed(3);
    const running = motionOn && (trigger === "loop" || hovered);
    const [from, to] = direction === "left" ? ["0%", `${shift}%`] : [`${shift}%`, "0%"];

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
                @keyframes gradient-flow-${uid} { from { background-position: ${from} 50%; } to { background-position: ${to} 50%; } }
                .gradient-flow-${uid} { background-image: ${gradient(colors)}; }
                ${darkColors.length ? `.dark .gradient-flow-${uid} { background-image: ${gradient(darkColors)}; }` : ""}
            `}</style>
            <Tag
                // Bottom padding gives letters like g, y and p room: the gradient only paints inside the box
                className={`gradient-flow-${uid} ${className} -mb-[0.12em] pb-[0.12em]`}
                style={{
                    backgroundSize: `${size}% 100%`,
                    backgroundRepeat: "repeat-x",
                    backgroundPosition: `${from} 50%`,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    // Pausing (not removing) the animation on hover-out keeps the colours where they are
                    animation: motionOn ? `gradient-flow-${uid} ${duration}s linear infinite` : undefined,
                    animationPlayState: running ? "running" : "paused",
                }}
            >
                {text}
            </Tag>
        </motion.div>
    );
}