"use client";

import { CSSProperties, ElementType, ReactNode, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export type HighlightType = "marker" | "underline" | "circle" | "box" | "strike";
export type HighlightTrigger = "view" | "loop" | "hover";

export interface HighlightPart {
    text: string;
    type?: HighlightType; // leave out for plain text
    color?: string; // overrides the default colour for this highlight
}

// The sentence, split into plain parts and highlighted parts
export const defaultParts: HighlightPart[] = [
    { text: "Make your " },
    { text: "point", type: "marker" },
    { text: " " },
    { text: "clear", type: "underline" },
];

// Hand-drawn shapes, in a 100-wide box. Each is drawn as one stroke.
// Position is relative to the word, in em, so shapes scale with the text
const SHAPES: Record<Exclude<HighlightType, "marker">, { viewBox: string; d: string; box: CSSProperties }> = {
    underline: {
        viewBox: "0 0 100 20",
        d: "M2 12 C 25 6, 55 16, 98 8",
        box: { left: "-0.04em", top: "calc(100% - 0.14em)", width: "calc(100% + 0.08em)", height: "0.4em" },
    },
    strike: {
        viewBox: "0 0 100 20",
        d: "M2 11 C 30 8, 70 13, 98 9",
        box: { left: "-0.06em", top: "calc(50% - 0.2em)", width: "calc(100% + 0.12em)", height: "0.4em" },
    },
    circle: {
        viewBox: "0 0 100 40",
        d: "M52 3 C 85 2, 99 12, 97 22 C 95 34, 70 38, 46 37 C 18 36, 2 30, 3 19 C 4 8, 25 2, 62 5",
        box: { left: "-0.32em", top: "-0.22em", width: "calc(100% + 0.64em)", height: "calc(100% + 0.4em)" },
    },
    box: {
        viewBox: "0 0 100 40",
        d: "M3 4 L97 3 L96 37 L4 38 Z",
        box: { left: "-0.2em", top: "-0.12em", width: "calc(100% + 0.4em)", height: "calc(100% + 0.2em)" },
    },
};

export interface HighlightProps {
    children: ReactNode;
    type?: HighlightType;
    color?: string;
    thickness?: number; // stroke width in px (all types except marker)
    markerOpacity?: number; // 0–1; translucent like a real highlighter, readable on light and dark
    duration?: number; // seconds to draw
    delay?: number; // seconds before drawing
    trigger?: HighlightTrigger; // "view" = once when seen, "loop" = draw, hold, erase, repeat, "hover" = while hovered
    holdTime?: number; // seconds a drawn highlight stays before erasing (loop)
    animate?: boolean;
}

export function Highlight({
    children,
    type = "marker",
    color = "#facc15",
    thickness = 3,
    markerOpacity = 0.45,
    duration = 0.7,
    delay = 0,
    trigger = "view",
    holdTime = 2,
    animate = true,
}: HighlightProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.6 });
    const [hovered, setHovered] = useState(false);

    const active = trigger === "hover" ? hovered : inView;
    const ease = [0.65, 0, 0.35, 1] as const;

    // How far the highlight is drawn: 0 = hidden, 1 = fully drawn
    const total = duration * 2 + holdTime + 0.6;
    const progress = !motionOn
        ? { animate: 1, transition: { duration: 0 } }
        : trigger === "loop" && active
            ? {
                animate: [0, 1, 1, 0],
                transition: {
                    duration: total,
                    times: [0, duration / total, (duration + holdTime) / total, (duration * 2 + holdTime) / total],
                    ease,
                    delay,
                    repeat: Infinity,
                },
            }
            : { animate: active ? 1 : 0, transition: { duration, delay: active && trigger !== "hover" ? delay : 0, ease } };

    return (
        <span
            ref={ref}
            className="relative inline-block whitespace-nowrap"
            style={{ isolation: "isolate" }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {trigger === "loop" && (
                <style>{`@keyframes highlight-loop-${uid} {
                    0% { stroke-dashoffset: 1; }
                    ${((duration / total) * 100).toFixed(2)}%, ${(((duration + holdTime) / total) * 100).toFixed(2)}% { stroke-dashoffset: 0; }
                    ${(((duration * 2 + holdTime) / total) * 100).toFixed(2)}%, 100% { stroke-dashoffset: -1; }
                }`}</style>
            )}
            {type === "marker" ? (
                <motion.span
                    aria-hidden="true"
                    className="absolute rounded-[0.12em]"
                    style={{ inset: "0.12em -0.12em 0.02em", background: color, opacity: markerOpacity, transformOrigin: "left center", zIndex: -1 }}
                    initial={{ scaleX: motionOn ? 0 : 1 }}
                    animate={{ scaleX: progress.animate }}
                    transition={progress.transition}
                />
            ) : (
                <svg
                    aria-hidden="true"
                    viewBox={SHAPES[type].viewBox}
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute overflow-visible"
                    style={SHAPES[type].box}
                >
                    {/* Drawn with a dash offset: 1 = hidden, 0 = fully drawn */}
                    <path
                        d={SHAPES[type].d}
                        pathLength={1}
                        fill="none"
                        stroke={color}
                        strokeWidth={thickness}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                        strokeDasharray="1 1"
                        style={
                            !motionOn
                                ? { strokeDashoffset: 0 }
                                : trigger === "loop"
                                    ? {
                                        strokeDashoffset: 1,
                                        animation: active ? `highlight-loop-${uid} ${total}s cubic-bezier(.65,0,.35,1) ${delay}s infinite` : undefined,
                                    }
                                    : {
                                        strokeDashoffset: active ? 0 : 1,
                                        transition: `stroke-dashoffset ${duration}s cubic-bezier(.65,0,.35,1) ${active && trigger !== "hover" ? delay : 0}s`,
                                    }
                        }
                    />
                </svg>
            )}
            {children}
        </span>
    );
}

/* ------------------------------------------------------------------ */
/* A full sentence with highlights, drawn one after another             */
/* ------------------------------------------------------------------ */

export interface HighlighterProps {
    parts?: HighlightPart[];
    as?: ElementType;
    className?: string;
    color?: string; // default colour for every highlight
    thickness?: number;
    markerOpacity?: number;
    duration?: number;
    delay?: number; // seconds before the first highlight
    stagger?: number; // seconds between highlights
    trigger?: HighlightTrigger;
    holdTime?: number;
    animate?: boolean;
}

export default function Highlighter({
    parts = defaultParts,
    as: Tag = "h1",
    className = "text-5xl font-bold tracking-tight",
    color = "#facc15",
    thickness = 3,
    markerOpacity = 0.45,
    duration = 0.7,
    delay = 0.3,
    stagger = 0.4,
    trigger = "view",
    holdTime = 2,
    animate = true,
}: HighlighterProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    let order = 0;

    return (
        <motion.div
            className="inline-block"
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <Tag className={className}>
                {parts.map((p, i) =>
                    p.type ? (
                        <Highlight
                            key={i}
                            type={p.type}
                            color={p.color ?? color}
                            thickness={thickness}
                            markerOpacity={markerOpacity}
                            duration={duration}
                            delay={delay + order++ * stagger}
                            trigger={trigger}
                            holdTime={holdTime}
                            animate={animate}
                        >
                            {p.text}
                        </Highlight>
                    ) : (
                        <span key={i} className="whitespace-pre-wrap">
                            {p.text}
                        </span>
                    )
                )}
            </Tag>
        </motion.div>
    );
}