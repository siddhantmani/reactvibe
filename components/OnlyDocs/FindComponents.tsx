"use client";

import { CSSProperties, ReactNode, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "@/components/HoverPrefetchLink";

export type LibraryPreview = "motion" | "blocks" | "text" | "components" | "chart" | "line" | "ring" | "grid";

export interface LibraryRow {
    title: string;
    description: string;
    href: string;
    badge?: string; // e.g. "New"
    preview?: LibraryPreview; // built-in preview shown on hover
    customPreview?: ReactNode; // or your own (replaces the built-in one)
    caption?: string; // small text at the bottom of the preview, e.g. "Cipher · Orbit · Agent Loop"
}

// One row per collection, in the order they appear
export const defaultRows: LibraryRow[] = [
    { title: "Backgrounds", description: "Flow Field, Dot Wave, Satin, Filaments, Light Beams and more", href: "#", preview: "grid", caption: "Grids · Streams · Lines" },
    { title: "Motion", description: "Network Globe, Cipher, Merge Graph, Agent Loop, Orbit, Cascade, Relay and more", href: "#", preview: "motion", caption: "Cipher · Orbit · Agent Loop" },
    { title: "Blocks", description: "404, 500, Hero, Call to Action, Pricing and more", href: "#", badge: "", preview: "blocks", caption: "Beam · Horizon · Nebula" },
    { title: "Text", description: "Scramble, typewriter, odometer, split flap and more", href: "#", badge: "", preview: "text", caption: "Scramble · Split Flap · Odometer" },
    { title: "Components", description: "Switches, badges, dropdowns, small details and more", href: "#", preview: "components", caption: "Switches · Badges · Dropdowns" },
    { title: "Dashboard UI", description: "Lists, charts, tables and widgets", href: "#", preview: "chart", caption: "KPI Stat Card · Goal Ring" },
];

export interface FindComponentsProps {
    id?: string;
    label?: string; // the small mono heading on the left
    hint?: string; // the line under it, "" to hide
    rows?: LibraryRow[];
    accentColor?: string; // the moving part of each preview (black in light mode, white in dark mode by default)
    showPreviews?: boolean;
    animate?: boolean;
}

const ROW_H = 76; // height of one row, the preview lines up with it
const PV_H = 150; // height of the preview window
const EASE = [0.22, 1, 0.36, 1] as const;


// Built-in hover previews

function Preview({ kind, uid }: { kind: LibraryPreview; uid: string }) {
    const anim = (name: string, rest: string) => `${name}-${uid} ${rest}`;
    const accent = "var(--fc-accent)";
    switch (kind) {
        case "motion":
            return (
                <span className="relative h-[84px] w-[84px]">
                    <span className="absolute inset-0 rounded-full border border-dashed border-neutral-300 dark:border-white/15" />
                    <span className="absolute inset-[18px] rounded-full border border-neutral-200 dark:border-white/10" />
                    <span className="absolute inset-0" style={{ animation: anim("spin", "4s linear infinite") }}>
                        <span className="absolute left-[38px] top-[-4px] h-2 w-2 rounded-full" style={{ background: accent, boxShadow: `0 0 10px ${accent}` }} />
                    </span>
                    <span className="absolute inset-[18px]" style={{ animation: anim("spin", "3s linear infinite reverse") }}>
                        <span className="absolute left-[-3px] top-[21px] h-1.5 w-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                    </span>
                    <span className="absolute left-[31px] top-[31px] h-[22px] w-[22px] rounded-[7px]" style={{ background: accent }} />
                </span>
            );
        case "blocks":
            return (
                <span className="flex h-24 w-44 flex-col items-center justify-center gap-1.5 rounded-[10px] border border-neutral-200 bg-white dark:border-white/[0.08] dark:bg-[#0b0b0b]">
                    <span className="h-[7px] w-[92px] rounded" style={{ background: accent }} />
                    <span className="h-1 w-[120px] rounded bg-neutral-200 dark:bg-white/15" />
                    <span className="relative mt-[7px] inline-block overflow-hidden rounded-full p-px">
                        <span
                            className="absolute left-1/2 top-1/2 -ml-[70px] -mt-[70px] h-[140px] w-[140px]"
                            style={{ background: `conic-gradient(transparent 0deg 280deg, ${accent} 350deg, ${accent} 360deg)`, animation: anim("spin", "2.6s linear infinite") }}
                        />
                        <span className="relative block rounded-full bg-white px-3 py-[5px] text-[10px] font-bold text-neutral-950 dark:bg-[#0b0b0b] dark:text-neutral-50">Get started</span>
                    </span>
                </span>
            );
        case "text":
            return (
                <span className="flex gap-[5px] [perspective:300px]">
                    {["V", "I", "B", "E"].map((ch, i) => (
                        <span
                            key={ch}
                            className="flex h-[42px] w-8 items-center justify-center rounded-md border border-neutral-200 bg-[linear-gradient(180deg,#f4f4f5_50%,#ffffff_50%)] text-2xl font-bold text-neutral-950 dark:border-white/[0.08] dark:bg-[linear-gradient(180deg,#171717_50%,#0b0b0b_50%)] dark:text-neutral-50"
                            style={{ animation: anim("flip", `3.2s ease-in-out ${i * 0.12}s infinite`) }}
                        >
                            {ch}
                        </span>
                    ))}
                </span>
            );
        case "components":
            return (
                <span className="flex items-center gap-2.5">
                    <span className="relative h-5 w-9 rounded-full" style={{ animation: anim("track", "2.4s ease infinite") }}>
                        <span className="absolute left-[3px] top-[3px] h-3.5 w-3.5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.35)] dark:bg-[#0a0a0a]" style={{ animation: anim("knob", "2.4s cubic-bezier(.65,0,.35,1) infinite") }} />
                    </span>
                    <span className="inline-flex h-[22px] items-center rounded-full border border-neutral-300 px-[9px] text-[10.5px] font-semibold text-neutral-950 dark:border-white/15 dark:text-neutral-50">Beta</span>
                    <span className="inline-flex h-[26px] items-center gap-1.5 rounded-[7px] border border-neutral-200 bg-white px-[9px] text-[10.5px] font-semibold text-neutral-950 dark:border-white/[0.08] dark:bg-[#0b0b0b] dark:text-neutral-50">
                        Status
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                    </span>
                </span>
            );
        case "chart":
            return (
                <span className="flex items-center gap-[18px]">
                    <span className="flex h-14 items-end gap-[5px]">
                        {[40, 70, 55, 100].map((h, i) => (
                            <span
                                key={i}
                                className={`w-[9px] origin-bottom rounded-[3px] ${i === 3 ? "" : "bg-neutral-200 dark:bg-white/15"}`}
                                style={{ height: `${h}%`, background: i === 3 ? accent : undefined, animation: anim("bars", `${2.2 + i * 0.2}s ease-in-out ${i * 0.25}s infinite`) }}
                            />
                        ))}
                    </span>
                    <RingSvg uid={uid} size={56} />
                </span>
            );
        case "ring":
            return <RingSvg uid={uid} size={64} />;
        case "line":
            return (
                <svg width="176" height="80" viewBox="0 0 176 80" fill="none" aria-hidden="true">
                    <path d="M0 79.5 H176" className="stroke-neutral-200 dark:stroke-white/10" />
                    <path d="M0 40 H176" strokeDasharray="2 4" className="stroke-neutral-200 dark:stroke-white/10" />
                    <path
                        d="M4 64 C 24 60, 30 44, 48 46 S 74 60, 92 40 S 124 18, 140 26 S 162 12, 172 8"
                        pathLength={1}
                        stroke={accent}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray="1"
                        style={{ animation: anim("draw", "3.6s cubic-bezier(.65,0,.35,1) infinite") }}
                    />
                </svg>
            );
        case "grid":
            return (
                <span className={`grid-${uid} relative block h-24 w-44 overflow-hidden rounded-[10px] border border-neutral-200 dark:border-white/[0.08]`} style={{ backgroundSize: "18px 18px", animation: anim("gridmv", "1.6s linear infinite") }}>
                    <span className="absolute left-0 top-[46px] h-[1.5px] w-[60px]" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)`, animation: anim("stream", "2.2s linear infinite") }} />
                    <span className="absolute left-0 top-[22px] h-[1.5px] w-[50px] bg-[linear-gradient(90deg,transparent,#a1a1aa,transparent)]" style={{ animation: anim("stream", "2.8s linear .8s infinite") }} />
                </span>
            );
    }
}

function RingSvg({ uid, size }: { uid: string; size: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 56 56" className="-rotate-90" aria-hidden="true">
            <circle cx="28" cy="28" r="22" fill="none" strokeWidth="5" className="stroke-neutral-200 dark:stroke-white/15" />
            <circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke="var(--fc-accent)"
                strokeWidth="5"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                style={{ animation: `ring-${uid} 3.6s cubic-bezier(.65,0,.35,1) infinite` }}
            />
        </svg>
    );
}

// Component

export default function FindComponents({
    id = "library",
    label = "01 — The library",
    hint = "Seven collections. Hover a row to preview what is inside.",
    rows = defaultRows,
    accentColor,
    showPreviews = true,
    animate = true,
}: FindComponentsProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;

    // Which row is hovered (-1 = none), and the last one, so the preview fades out where it was
    const [hi, setHi] = useState(-1);
    const [last, setLast] = useState(0);
    const enter = (i: number) => {
        setHi(i);
        setLast(i);
    };
    const leave = () => setHi(-1);

    const cur = hi >= 0 ? hi : last;
    const open = showPreviews && hi >= 0;
    const previewTop = Math.max(0, Math.min(rows.length * ROW_H - PV_H, cur * ROW_H + ROW_H / 2 - PV_H / 2));

    // Each part fades up and sharpens from a soft blur when it scrolls into view
    const fade = (delay: number) =>
        motionOn
            ? {
                initial: { opacity: 0, y: 12, filter: "blur(4px)" },
                whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 0.8, delay, ease: EASE },
            }
            : {};

    // Hairlines draw themselves in from the left
    const draw = (delay: number) =>
        motionOn
            ? {
                initial: { scaleX: 0 },
                whileInView: { scaleX: 1 },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] as const },
            }
            : {};

    const accentStyle: CSSProperties = accentColor ? { ["--fc-accent" as string]: accentColor } : {};
    const smooth = "cubic-bezier(.22,1,.36,1)";

    return (
        <section
            id={id}
            style={accentStyle}
            className="grid scroll-mt-24 gap-x-10 gap-y-6 text-neutral-950 [--fc-accent:#0a0a0a] [--fc-track:#d4d4d8] md:grid-cols-[220px_minmax(0,1fr)] dark:text-neutral-50 dark:[--fc-accent:#fafafa] dark:[--fc-track:#3f3f46]"
        >
            <style>{`
                @keyframes spin-${uid} { to { transform: rotate(360deg); } }
                @keyframes flip-${uid} { 0%, 62% { transform: rotateX(0); } 74% { transform: rotateX(-90deg); } 75% { transform: rotateX(90deg); } 88%, 100% { transform: rotateX(0); } }
                @keyframes knob-${uid} { 0%, 40%, 100% { transform: translateX(0); } 50%, 90% { transform: translateX(16px); } }
                @keyframes track-${uid} { 0%, 40%, 100% { background: var(--fc-track); } 50%, 90% { background: var(--fc-accent); } }
                @keyframes bars-${uid} { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
                @keyframes ring-${uid} { 0% { stroke-dashoffset: 1; } 55%, 85% { stroke-dashoffset: .3; } 100% { stroke-dashoffset: 1; } }
                @keyframes draw-${uid} { 0% { stroke-dashoffset: 1; } 60%, 88% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 0; opacity: 0; } }
                @keyframes gridmv-${uid} { to { background-position: 18px 18px, 18px 18px; } }
                @keyframes stream-${uid} { 0% { transform: translateX(-120%); } 100% { transform: translateX(220%); } }
                .grid-${uid} { background-image: linear-gradient(#e4e4e7 1px, transparent 1px), linear-gradient(90deg, #e4e4e7 1px, transparent 1px); }
                .dark .grid-${uid} { background-image: linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px); }
                @media (prefers-reduced-motion: reduce) { [class*="-${uid}"], [style*="-${uid}"] { animation: none !important; } }
            `}</style>

            {/* Left column: label, hint, and the preview window that follows the hovered row */}
            <div className="relative flex flex-col gap-2.5">
                {/* Label and hint step aside while the preview is showing */}
                <div className="flex flex-col gap-2.5 transition-opacity duration-300" style={{ opacity: open ? 0 : 1 }}>
                    <motion.h2 className="m-0 font-mono text-[13px] font-medium text-neutral-500 dark:text-neutral-400" {...fade(0)}>
                        {label}
                    </motion.h2>
                    {hint && (
                        <motion.p className="m-0 hidden text-[13.5px] leading-relaxed text-neutral-500 md:block dark:text-neutral-400" {...fade(0.05)}>
                            {hint}
                        </motion.p>
                    )}
                </div>

                {showPreviews && (
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 z-10 hidden w-[220px] overflow-hidden rounded-2xl border border-neutral-300 bg-neutral-50 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.25)] md:block dark:border-white/15 dark:bg-[#101010] dark:shadow-[0_24px_60px_-10px_rgba(0,0,0,0.7)]"
                        style={{
                            top: previewTop,
                            height: PV_H,
                            opacity: open ? 1 : 0,
                            transform: open ? "scale(1) rotate(0deg)" : "scale(.9) rotate(-3deg)",
                            filter: open ? "blur(0px)" : "blur(8px)",
                            transition: reduceMotion
                                ? "opacity .2s ease"
                                : `top .55s ${smooth}, opacity .3s ease, transform .5s ${smooth}, filter .35s ease`,
                        }}
                    >
                        {/* All previews stacked; the strip slides to the hovered one */}
                        <div
                            style={{
                                transform: `translateY(${-cur * PV_H}px)`,
                                transition: reduceMotion ? "none" : "transform .65s cubic-bezier(.65,0,.35,1)",
                            }}
                        >
                            {rows.map((row) => (
                                <div key={row.title} className="relative flex items-center justify-center" style={{ height: PV_H }}>
                                    <span className="-mt-3 flex items-center justify-center">
                                        {row.customPreview ?? (row.preview ? <Preview kind={row.preview} uid={uid} /> : null)}
                                    </span>
                                    {row.caption && (
                                        <span className="absolute bottom-2.5 left-3 font-mono text-[10.5px] text-neutral-500 dark:text-neutral-400">{row.caption}</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* The list */}
            <ul className="relative m-0 flex min-w-0 list-none flex-col p-0" onMouseLeave={leave}>
                <motion.span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-neutral-200 dark:bg-white/10" {...draw(0.04)} />
                {rows.map((row, i) => {
                    const on = hi === i;
                    return (
                        <li key={row.title} className="relative" style={{ opacity: hi < 0 || on ? 1 : 0.38, transition: "opacity .35s ease" }}>
                            <Link
                                href={row.href}
                                onMouseEnter={() => enter(i)}
                                onFocus={() => enter(i)}
                                onBlur={leave}
                                className="relative flex items-center gap-4 px-3.5 no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-500"
                                style={{ height: ROW_H }}
                            >
                                {/* Background wipes in from the left */}
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-x-0 bottom-0 top-px origin-left bg-black/[0.035] dark:bg-white/[0.035]"
                                    style={{ transform: `scaleX(${on ? 1 : 0})`, transition: reduceMotion ? "none" : `transform .6s ${smooth}` }}
                                />
                                <motion.span className="relative min-w-0 flex-1" {...fade(0.12 + i * 0.055)}>
                                    <span
                                        className="flex min-w-0 items-baseline gap-3.5"
                                        style={{ transform: `translateX(${on ? 10 : 0}px)`, transition: reduceMotion ? "none" : `transform .5s ${smooth}` }}
                                    >
                                        <span className="flex-none whitespace-nowrap text-xl font-semibold tracking-[-0.03em] sm:text-[26px]">{row.title}</span>
                                        <span className="min-w-0 truncate text-sm text-neutral-500 dark:text-neutral-400">{row.description}</span>
                                    </span>
                                </motion.span>
                                <motion.span className="relative flex flex-none items-center gap-3.5" {...fade(0.12 + i * 0.055)}>
                                    {row.badge && (
                                        <span className="inline-flex h-[22px] items-center rounded-full border border-neutral-300 px-[9px] text-[11.5px] font-semibold dark:border-white/15">
                                            {row.badge}
                                        </span>
                                    )}
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        aria-hidden="true"
                                        className={on ? "text-neutral-950 dark:text-neutral-50" : "text-neutral-400 dark:text-neutral-500"}
                                        style={{
                                            transform: on ? "translateX(2px) rotate(-45deg)" : "none",
                                            transition: reduceMotion ? "none" : `transform .45s ${smooth}, color .3s ease`,
                                        }}
                                    >
                                        <path d="M5 12h14M13 6l6 6-6 6" />
                                    </svg>
                                </motion.span>
                            </Link>
                            {/* Hairline under each row draws in from the left */}
                            <motion.span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left bg-neutral-200 dark:bg-white/10" {...draw(0.06 + i * 0.055)} />
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}