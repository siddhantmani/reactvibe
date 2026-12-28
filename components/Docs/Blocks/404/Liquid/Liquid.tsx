"use client";

import { CSSProperties, ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export interface LiquidBubble {
    x: number; // 0–100, % across the number
    size: number; // radius in px (at full size)
    duration: number; // seconds to rise to the surface
    delay: number; // seconds before it first appears
}

// Little bubbles rising through the water
export const defaultBubbles: LiquidBubble[] = [
    { x: 18, size: 3, duration: 3.2, delay: 0 },
    { x: 34, size: 2, duration: 2.6, delay: 1.4 },
    { x: 52, size: 3.5, duration: 3.8, delay: 0.7 },
    { x: 68, size: 2, duration: 2.9, delay: 2.1 },
    { x: 84, size: 2.5, duration: 3.4, delay: 1 },
];

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

export interface LiquidProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string; // colour at the water's surface
    deepColor?: string; // colour at the bottom

    // Water
    level?: number; // 0–1, how full the number is
    hoverRise?: number; // how much the water rises on hover (0–1)
    waveHeight?: number; // px
    waveSpeed?: number; // seconds for the front wave to travel one cycle
    bubbles?: LiquidBubble[];

    // Actions
    primaryAction?: StatusAction | null;
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Page
    showGrid?: boolean;
    minHeight?: string | number;
    height?: string | number;
    animate?: boolean;
    preview?: boolean;
}

export default function Liquid({
    code = "404",
    eyebrow = "ERROR 404",
    title = "This page went under",
    description = "It sank somewhere between the last update and now. Let’s get you back on dry land.",
    accentColor = "#38bdf8",
    deepColor = "#1e3a8a",

    level = 0.45,
    hoverRise = 0.18,
    waveHeight = 14,
    waveSpeed = 3.4,
    bubbles = defaultBubbles,

    primaryAction = { label: "Back to home", href: "/" },
    secondaryAction = { label: "Search docs", href: "/docs" },
    links = defaultLinks,

    showGrid = false,
    minHeight = "100dvh",
    height,
    animate = true,
    preview = false,
}: LiquidProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [hovered, setHovered] = useState(false);

    // geometry (SVG units) 
    const VB_W = 520;
    const baseline = 190; // bottom of the digits
    const capHeight = 165; // height of the digits
    const fill = Math.min(1, Math.max(0, level + (hovered ? hoverRise : 0)));
    const waterY = baseline - fill * capHeight;

    // A wave two cycles wider than needed, so sliding it left loops seamlessly
    const wavePath = (amp: number) => {
        let d = "M 0 0";
        for (let x = 0; x < 1080; x += 60) d += ` Q ${x + 30} ${(x / 60) % 2 === 0 ? -amp : amp} ${x + 60} 0`;
        return `${d} L 1080 260 L 0 260 Z`;
    };

    // Bubbles rise from the bottom of the digits to the water's surface
    const rise = Math.max(10, baseline - waterY - 6);
    const bubbleKeyframes = bubbles
        .map(
            (_, i) => `@keyframes liquid-bubble-${uid}-${i} {
                0% { transform: translateY(0); opacity: 0; }
                15% { opacity: 0.9; }
                85% { opacity: 0.7; }
                100% { transform: translateY(-${rise}px); opacity: 0; }
            }`
        )
        .join("\n");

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

    const textStyle: CSSProperties = { fontFamily: "inherit", fontSize: 230, fontWeight: 800, letterSpacing: -14 };

    return (
        <section
            ref={sectionRef}
            className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100 ${preview ? "py-8" : "py-16"
                }`}
            style={height !== undefined ? { height, minHeight: 0 } : { minHeight: preview ? "100%" : minHeight }}
        >
            <style>{`
                ${bubbleKeyframes}
                @keyframes liquid-wave-${uid} { from { transform: translateX(0); } to { transform: translateX(-240px); } }
                .liquid-glass-${uid} { fill: #f4f4f5; stroke: rgba(0,0,0,0.14); }
                .dark .liquid-glass-${uid} { fill: #0c0c0e; stroke: rgba(255,255,255,0.14); }
            `}</style>

            {/* Optional dot grid */}
            {showGrid && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 text-black/[0.08] dark:text-white/[0.09]"
                    style={{
                        backgroundImage: "radial-gradient(currentColor 1px, transparent 1.2px)",
                        backgroundSize: "18px 18px",
                        WebkitMask: "radial-gradient(ellipse 55% 55% at 50% 42%, #000 30%, transparent 100%)",
                        mask: "radial-gradient(ellipse 55% 55% at 50% 42%, #000 30%, transparent 100%)",
                    }}
                />
            )}

            <div
                ref={contentRef}
                className={`relative flex w-full flex-col items-center ${preview ? "gap-5" : "gap-8"}`}
                style={fitScale < 1 ? { transform: `scale(${fitScale})`, transformOrigin: "center" } : undefined}
            >
                {/* The number, filled with moving water */}
                <motion.div
                    aria-hidden="true"
                    className="w-full"
                    style={{ maxWidth: preview ? 320 : VB_W }}
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    {...fade(0)}
                >
                    <svg viewBox={`0 0 ${VB_W} 220`} className="block h-auto w-full">
                        <defs>
                            <clipPath id={`liquid-clip-${uid}`}>
                                <text x={VB_W / 2} y={baseline} textAnchor="middle" style={textStyle}>
                                    {code}
                                </text>
                            </clipPath>
                            <linearGradient id={`liquid-fill-${uid}`} x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0" stopColor={accentColor} />
                                <stop offset="1" stopColor={deepColor} />
                            </linearGradient>
                        </defs>

                        {/* The empty "glass" */}
                        <text x={VB_W / 2} y={baseline} textAnchor="middle" className={`liquid-glass-${uid}`} strokeWidth={1.5} style={textStyle}>
                            {code}
                        </text>

                        <g clipPath={`url(#liquid-clip-${uid})`}>
                            {/* Water level rises on hover */}
                            <motion.g initial={false} animate={{ y: waterY }} transition={{ type: "spring", stiffness: 60, damping: 12 }}>
                                {/* Back wave: slower, lighter */}
                                <g transform="translate(-60 -6)">
                                    <g style={{ animation: motionOn ? `liquid-wave-${uid} ${waveSpeed * 1.5}s linear infinite` : undefined }}>
                                        <path d={wavePath(waveHeight * 0.8)} fill={`url(#liquid-fill-${uid})`} opacity={0.5} />
                                    </g>
                                </g>
                                {/* Front wave */}
                                <g transform="translate(-30 0)">
                                    <g style={{ animation: motionOn ? `liquid-wave-${uid} ${waveSpeed}s linear infinite` : undefined }}>
                                        <path d={wavePath(waveHeight)} fill={`url(#liquid-fill-${uid})`} />
                                    </g>
                                </g>
                            </motion.g>

                            {/* Bubbles rising to the surface */}
                            {motionOn &&
                                bubbles.map((b, i) => {
                                    return (
                                        <circle
                                            key={i}
                                            cx={(b.x / 100) * VB_W}
                                            cy={baseline - 4}
                                            r={b.size}
                                            fill="rgba(255,255,255,0.55)"
                                            style={{
                                                opacity: 0,
                                                animation: `liquid-bubble-${uid}-${i} ${b.duration}s ease-in infinite`,
                                                animationDelay: `${b.delay}s`,
                                            }}
                                        />

                                    );
                                })}
                        </g>
                    </svg>
                </motion.div>

                {/* Text */}
                <motion.div className="relative flex max-w-[30rem] flex-col items-center gap-3.5 text-center" {...fade(0.1)}>
                    {eyebrow && (
                        <span className="font-mono text-xs tracking-[0.08em] text-[#10b981] dark:text-[var(--liquid-accent)]" style={{ ["--liquid-accent" as string]: accentColor }}>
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