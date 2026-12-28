"use client";

import { CSSProperties, ReactNode, useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface CtaAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export interface MarqueeChip {
    label: string;
    icon?: ReactNode; // shown instead of the dot
}

// Each inner array is one row. Rows alternate direction, so add as many as you like.
export const defaultRows: MarqueeChip[][] = [
    [
        { label: "Animated charts" },
        { label: "Dark mode" },
        { label: "Copy & paste" },
        { label: "TypeScript" },
        { label: "Framer Motion" },
        { label: "Accessible" },
    ],
    [
        { label: "Tailwind" },
        { label: "Responsive" },
        { label: "Status pages" },
        { label: "Dashboard widgets" },
        { label: "Free forever" },
        { label: "No signup" },
    ],
];

const Arrow = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
        <path d="M5 12h14 M13 6l6 6-6 6" />
    </svg>
);

export interface MarqueeProps {
    title?: ReactNode;
    description?: ReactNode;
    accentColor?: string;

    // Actions
    primaryAction?: CtaAction | null;
    secondaryAction?: CtaAction | null;
    showArrow?: boolean;

    // Marquee
    rows?: MarqueeChip[][];
    speed?: number; // seconds for one full loop of a row
    rowGap?: number; // px between rows
    chipGap?: number; // px between chips
    pauseOnHover?: boolean;
    fadeEdges?: boolean;
    reverse?: boolean; // flip the starting direction
    repeat?: number; // copies of each row in one loop; raise it if short rows leave a gap on wide screens

    // Layout
    maxWidth?: number;
    animate?: boolean;
}

export default function Marquee({
    title = "Everything you need to launch, in one place",
    description,
    accentColor = "#f59e0b",

    primaryAction = { label: "Browse components", href: "#" },
    secondaryAction = { label: "View on GitHub", href: "#" },
    showArrow = true,

    rows = defaultRows,
    speed = 40,
    rowGap = 12,
    chipGap = 12,
    pauseOnHover = true,
    fadeEdges = true,
    reverse = false,
    repeat = 2,

    maxWidth = 1200,
    animate = true,
}: MarqueeProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;

    // Each part fades up and sharpens from a soft blur when it scrolls into view
    const fade = (delay: number) =>
        motionOn
            ? {
                initial: { opacity: 0, y: 12, filter: "blur(4px)" },
                whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                viewport: { once: true },
                transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
            }
            : {};

    const ring = { "--tw-ring-color": accentColor } as CSSProperties;
    const renderAction = (a: CtaAction, primary: boolean) => (
        <a
            key={a.label}
            href={a.href ?? "#"}
            onClick={(e) => {
                if (!a.href) e.preventDefault();
                a.onClick?.();
            }}
            className={`group inline-flex h-12 items-center gap-2 rounded-xl px-5 text-[15px] no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050505] ${primary
                ? "font-semibold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
                : "font-medium border border-neutral-300 text-neutral-900 hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-100 dark:hover:bg-white/[0.06]"
                }`}
            style={ring}
        >
            {a.label}
            {primary && showArrow && <Arrow />}
        </a>
    );

    const edgeMask = "linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent)";

    return (
        <section className="relative w-full overflow-hidden bg-white py-20 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100">
            <style>{`
                @keyframes marquee-left-${uid} { from { transform: translateX(0); } to { transform: translateX(-50%); } }
                @keyframes marquee-right-${uid} { from { transform: translateX(-50%); } to { transform: translateX(0); } }
                .marquee-row-${uid}:hover .marquee-track-${uid} { animation-play-state: ${pauseOnHover ? "paused" : "running"}; }
                .marquee-chip-${uid}:hover { border-color: ${accentColor}; }
            `}</style>

            <div className="mx-auto flex flex-col items-center gap-10 px-6" style={{ maxWidth }}>
                {/* Heading and actions */}
                <div className="flex max-w-[40rem] flex-col items-center gap-[18px] text-center">
                    <motion.h2 className="m-0 text-[clamp(32px,6vw,52px)] font-bold leading-[1.04] tracking-[-0.035em]" {...fade(0.05)}>
                        {title}
                    </motion.h2>
                    {description && (
                        <motion.p className="m-0 text-base leading-relaxed text-neutral-600 sm:text-[17px] dark:text-neutral-400" {...fade(0.15)}>
                            {description}
                        </motion.p>
                    )}
                    {(primaryAction || secondaryAction) && (
                        <motion.div className="flex flex-wrap justify-center gap-2.5" {...fade(0.25)}>
                            {primaryAction && renderAction(primaryAction, true)}
                            {secondaryAction && renderAction(secondaryAction, false)}
                        </motion.div>
                    )}
                </div>

                {/* Scrolling rows */}
                <motion.div
                    className="flex w-full flex-col overflow-hidden"
                    style={{ gap: rowGap, WebkitMask: fadeEdges ? edgeMask : undefined, mask: fadeEdges ? edgeMask : undefined }}
                    {...fade(0.35)}
                >
                    {rows.map((row, ri) => {
                        const goesLeft = (ri % 2 === 0) !== reverse;
                        // The track holds the row `repeat` times, twice over; sliding it by half loops seamlessly
                        const half = Array.from({ length: Math.max(1, repeat) }, () => row).flat();
                        const items = [...half, ...half];
                        return (
                            <div key={ri} className={`marquee-row-${uid} flex`} role="list" aria-label={`Features, row ${ri + 1}`}>
                                <div
                                    className={`marquee-track-${uid} flex w-max shrink-0`}
                                    style={{
                                        gap: chipGap,
                                        paddingRight: chipGap,
                                        animation: motionOn
                                            ? `marquee-${goesLeft ? "left" : "right"}-${uid} ${speed + ri * 4}s linear infinite`
                                            : undefined,
                                    }}
                                >
                                    {items.map((chip, ci) => (
                                        <span
                                            key={ci}
                                            role="listitem"
                                            aria-hidden={ci >= row.length ? true : undefined}
                                            className={`marquee-chip-${uid} inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full border border-neutral-200 bg-neutral-50 px-4 text-sm text-neutral-700 transition-colors duration-200 dark:border-white/[0.12] dark:bg-[#0c0c0e] dark:text-neutral-300`}
                                        >
                                            {chip.icon ?? <span className="h-1.5 w-1.5 rounded-full" style={{ background: accentColor }} />}
                                            {chip.label}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}