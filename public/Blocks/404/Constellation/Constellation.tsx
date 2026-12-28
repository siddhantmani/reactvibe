"use client";

import { CSSProperties, ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export interface BackgroundStar {
    x: number; // 0–100, % across the sky
    y: number; // 0–100, % down the sky
    r: number; // radius
    duration: number; // seconds per twinkle
    delay: number;
}

// How each digit is drawn: a line from star to star inside a 120 × 160 box.
// Every corner of a line becomes a star.
export const glyphs: Record<string, string> = {
    "0": "M 60 10 L 100 35 L 110 80 L 100 125 L 60 150 L 20 125 L 10 80 L 20 35 Z",
    "1": "M 40 30 L 60 10 L 60 150",
    "2": "M 15 40 L 35 15 L 85 15 L 105 40 L 105 65 L 15 150 L 110 150",
    "3": "M 15 25 L 100 25 L 55 75 L 95 95 L 100 125 L 75 150 L 20 145",
    "4": "M 80 150 L 80 10 L 10 110 L 110 110",
    "5": "M 100 10 L 25 10 L 20 70 L 80 65 L 105 95 L 95 135 L 60 150 L 15 140",
    "6": "M 95 20 L 55 10 L 20 50 L 15 110 L 40 150 L 85 150 L 105 120 L 95 85 L 55 75 L 20 100",
    "7": "M 10 10 L 110 10 L 45 150",
    "8": "M 60 10 L 95 25 L 95 60 L 60 75 L 25 60 L 25 25 Z M 60 75 L 105 95 L 105 130 L 60 150 L 15 130 L 15 95 Z",
    "9": "M 100 70 L 60 80 L 20 60 L 20 25 L 60 10 L 100 25 L 100 70 L 95 125 L 60 150 L 20 140",
};

// The faint stars in the background
export const defaultStars: BackgroundStar[] = [
    { x: 32, y: 41, r: 0.8, duration: 3.4, delay: 1.4 },
    { x: 13, y: 11, r: 0.8, duration: 2.8, delay: 2.8 },
    { x: 9, y: 31, r: 1.2, duration: 2.6, delay: 0.5 },
    { x: 15, y: 36, r: 1, duration: 3.9, delay: 0.1 },
    { x: 84, y: 36, r: 1.2, duration: 2.4, delay: 0.9 },
    { x: 82, y: 96, r: 1.2, duration: 2.2, delay: 1.8 },
    { x: 87, y: 52, r: 1, duration: 2.4, delay: 1.4 },
    { x: 13, y: 73, r: 1.2, duration: 2.0, delay: 0.9 },
    { x: 92, y: 42, r: 1, duration: 2.8, delay: 1.8 },
    { x: 57, y: 60, r: 1, duration: 2.5, delay: 0.8 },
    { x: 7, y: 13, r: 0.8, duration: 2.9, delay: 3.0 },
    { x: 68, y: 71, r: 1.4, duration: 3.4, delay: 0.4 },
    { x: 88, y: 28, r: 0.8, duration: 2.8, delay: 0.6 },
    { x: 82, y: 59, r: 1.2, duration: 2.4, delay: 1.3 },
    { x: 77, y: 44, r: 1, duration: 3.8, delay: 0.3 },
    { x: 9, y: 93, r: 1, duration: 2.6, delay: 1.7 },
    { x: 32, y: 18, r: 1.2, duration: 3.9, delay: 0.9 },
    { x: 5, y: 8, r: 1.2, duration: 3.4, delay: 2.7 },
    { x: 38, y: 97, r: 1.2, duration: 2.0, delay: 0.9 },
    { x: 21, y: 86, r: 1.4, duration: 3.7, delay: 2.6 },
    { x: 89, y: 12, r: 1.2, duration: 3.2, delay: 2.7 },
    { x: 39, y: 20, r: 1.2, duration: 2.8, delay: 2.9 },
    { x: 44, y: 76, r: 0.8, duration: 2.7, delay: 1.4 },
    { x: 48, y: 49, r: 1.2, duration: 3.1, delay: 1.3 },
    { x: 28, y: 57, r: 1, duration: 2.2, delay: 0.2 },
    { x: 96, y: 24, r: 1, duration: 3.2, delay: 1.6 },
    { x: 76, y: 34, r: 1.2, duration: 4.0, delay: 0.4 },
    { x: 69, y: 40, r: 1.4, duration: 3.3, delay: 0.6 },
];

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

// Every "x y" pair after M or L is a star
const pointsOf = (d: string) => {
    const nums = d.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
    const pts: [number, number][] = [];
    for (let i = 0; i + 1 < nums.length; i += 2) pts.push([nums[i], nums[i + 1]]);
    return pts.filter((p, i, a) => a.findIndex((q) => q[0] === p[0] && q[1] === p[1]) === i);
};

export interface ConstellationProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string;

    // Sky
    stars?: BackgroundStar[];
    drawSpeed?: number; // seconds for one draw → hold → fade cycle
    loop?: boolean; // keep redrawing, or draw once and stay
    lineWidth?: number;
    starSize?: number;

    // Actions
    primaryAction?: StatusAction | null;
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Page
    minHeight?: string | number;
    height?: string | number;
    animate?: boolean;
    preview?: boolean;
}

export default function Constellation({
    code = "404",
    eyebrow = "ERROR 404",
    title = "Lost among the stars",
    description = "We traced every path we know, but this one doesn’t lead anywhere. Pick a familiar star to head home.",
    accentColor = "#a5b4fc",

    stars = defaultStars,
    drawSpeed = 8,
    loop = true,
    lineWidth = 1.2,
    starSize = 2.6,

    primaryAction = { label: "Back to home", href: "/" },
    secondaryAction = { label: "Browse docs", href: "/docs" },
    links = defaultLinks,

    minHeight = "100dvh",
    height,
    animate = true,
    preview = false,
}: ConstellationProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [hovered, setHovered] = useState<number | null>(null);

    const chars = code.split("").filter((c) => glyphs[c]);
    const STEP = 150;
    const VB_X = -60;
    const VB_Y = -30;
    const VB_W = chars.length * STEP - 30 + 120;
    const VB_H = 230;

    // fit to height 
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [fitScale, setFitScale] = useState(1);
    useIsoLayoutEffect(() => {
        const section = sectionRef.current;
        const content = contentRef.current;
        if (!section || !content || height === undefined) {
            setFitScale(1);
            return;
        }
        const measure = () => {
            const cs = getComputedStyle(section);
            const available = section.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
            const natural = content.offsetHeight;
            setFitScale(natural > 0 ? Math.min(1, available / natural) : 1);
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(section);
        ro.observe(content);
        return () => ro.disconnect();
    }, [height, preview]);

    // shared bits 
    const fade = (delay: number) =>
        motionOn
            ? {
                initial: { opacity: 0, y: 10, filter: "blur(4px)" },
                whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                viewport: { once: true },
                transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
            }
            : {};

    const actionClass = (primary: boolean) =>
        `inline-flex h-11 items-center rounded-[10px] px-[18px] text-sm no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050505] ${primary
            ? "font-semibold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
            : "font-medium border border-neutral-300 text-neutral-900 hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-100 dark:hover:bg-white/[0.06]"
        }`;
    const renderAction = (a: StatusAction, primary: boolean) => (
        <a
            key={a.label}
            href={a.href ?? "#"}
            onClick={(e) => {
                if (!a.href) e.preventDefault();
                a.onClick?.();
            }}
            className={actionClass(primary)}
            style={{ "--tw-ring-color": accentColor } as CSSProperties}
        >
            {a.label}
        </a>
    );

    const drawAnim = (i: number): CSSProperties =>
        motionOn
            ? {
                animation: loop
                    ? `const-loop-${uid} ${drawSpeed}s ease-in-out infinite`
                    : `const-once-${uid} ${drawSpeed * 0.4}s ease-out forwards`,
                animationDelay: `${i * 0.4}s`,
            }
            : { strokeDashoffset: 0 };

    return (
        <section
            ref={sectionRef}
            className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100 ${preview ? "py-8" : "py-16"
                }`}
            style={height !== undefined ? { height, minHeight: 0 } : { minHeight: preview ? "100%" : minHeight }}
        >
            <style>{`
                @keyframes const-loop-${uid} { 0% { stroke-dashoffset: 1; } 40%, 85% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -1; } }
                @keyframes const-once-${uid} { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
                @keyframes const-twinkle-${uid} { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
                .const-star-${uid} { fill: #1e293b; }
                .dark .const-star-${uid} { fill: #f8fafc; }
                .const-sky-${uid} { fill: #94a3b8; }
                .dark .const-sky-${uid} { fill: #cbd5e1; }
            `}</style>

            <div
                ref={contentRef}
                className={`relative flex w-full flex-col items-center ${preview ? "gap-5" : "gap-8"}`}
                style={fitScale < 1 ? { transform: `scale(${fitScale})`, transformOrigin: "center" } : undefined}
            >
                {/* The sky */}
                <motion.div aria-hidden="true" className="w-full" style={{ maxWidth: preview ? 340 : 540 }} {...fade(0)}>
                    <svg viewBox={`${VB_X} ${VB_Y} ${VB_W} ${VB_H}`} className="block h-auto w-full overflow-visible">
                        {/* Background stars */}
                        {stars.map((s, i) => (
                            <circle
                                key={i}
                                className={`const-sky-${uid}`}
                                cx={VB_X + (s.x / 100) * VB_W}
                                cy={VB_Y + (s.y / 100) * VB_H}
                                r={s.r}
                                style={
                                    motionOn
                                        ? { animation: `const-twinkle-${uid} ${s.duration}s ease-in-out infinite`, animationDelay: `${s.delay}s` }
                                        : { opacity: 0.5 }
                                }
                            />
                        ))}

                        {/* The digits as constellations */}
                        {chars.map((ch, i) => {
                            const d = glyphs[ch];
                            const lit = hovered === i;
                            return (
                                <g
                                    key={i}
                                    transform={`translate(${i * STEP} 0)`}
                                    onMouseEnter={() => setHovered(i)}
                                    onMouseLeave={() => setHovered(null)}
                                    style={{ cursor: "default" }}
                                >
                                    {/* Invisible hit area so hovering anywhere on the digit works */}
                                    <rect x={-10} y={-10} width={140} height={180} fill="transparent" />
                                    <path
                                        d={d}
                                        pathLength={1}
                                        fill="none"
                                        stroke={accentColor}
                                        strokeWidth={lit ? lineWidth + 0.8 : lineWidth}
                                        strokeLinejoin="round"
                                        strokeLinecap="round"
                                        strokeDasharray="1 1"
                                        strokeDashoffset={1}
                                        style={{
                                            ...drawAnim(i),
                                            opacity: lit ? 1 : 0.7,
                                            filter: lit ? `drop-shadow(0 0 4px ${accentColor})` : undefined,
                                            transition: "opacity 300ms ease, stroke-width 300ms ease",
                                        }}
                                    />
                                    {pointsOf(d).map(([x, y], j) => (
                                        <circle
                                            key={j}
                                            className={`const-star-${uid}`}
                                            cx={x}
                                            cy={y}
                                            r={j % 2 === 0 ? starSize : starSize * 0.77}
                                            style={{
                                                ...(motionOn && !lit
                                                    ? {
                                                        animation: `const-twinkle-${uid} ${2.2 + (j % 3) * 0.7}s ease-in-out infinite`,
                                                        animationDelay: `${j * 0.3}s`,
                                                    }
                                                    : { opacity: 1 }),
                                                filter: lit ? `drop-shadow(0 0 5px ${accentColor})` : undefined,
                                            }}
                                        />
                                    ))}
                                </g>
                            );
                        })}
                    </svg>
                </motion.div>

                {/* Text */}
                <motion.div className="relative flex max-w-[30rem] flex-col items-center gap-3.5 text-center" {...fade(0.1)}>
                    {eyebrow && (
                        <span className="font-mono text-xs tracking-[0.08em] text-indigo-700 dark:text-[var(--const-accent)]" style={{ ["--const-accent" as string]: accentColor }}>
                            {eyebrow}
                        </span>
                    )}
                    <h1 className={`m-0 font-bold leading-[1.1] tracking-tight ${preview ? "text-2xl" : "text-[clamp(28px,5vw,40px)]"}`}>
                        <span className="sr-only">Error {code}: </span>
                        {title}
                    </h1>
                    {description && (
                        <p className={`m-0 leading-relaxed text-neutral-600 dark:text-neutral-400 ${preview ? "text-sm" : "text-base"}`}>{description}</p>
                    )}
                </motion.div>

                {/* Actions */}
                {(primaryAction || secondaryAction) && (
                    <motion.div className="relative flex flex-wrap justify-center gap-2.5" {...fade(0.2)}>
                        {primaryAction && renderAction(primaryAction, true)}
                        {secondaryAction && renderAction(secondaryAction, false)}
                    </motion.div>
                )}

                {/* Footer links */}
                {links.length > 0 && !preview && (
                    <motion.nav className="relative flex gap-5 text-[13px]" aria-label="Help" {...fade(0.3)}>
                        {links.map((l) => (
                            <a
                                key={l.label}
                                href={l.href ?? "#"}
                                onClick={l.onClick}
                                className="text-neutral-500 no-underline transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                            >
                                {l.label}
                            </a>
                        ))}
                    </motion.nav>
                )}
            </div>
        </section>
    );
}