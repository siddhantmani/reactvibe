"use client";

import { CSSProperties, ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

// The burst on the line: [x, y] steps from where it starts, y up is negative
export const defaultSpike: [number, number][] = [
    [0, 0],
    [14, 0],
    [21, -36],
    [29, 48],
    [37, -62],
    [47, 70],
    [55, -22],
    [62, 18],
    [70, 0],
];

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

export interface FaultLineProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string;

    // Line
    spike?: [number, number][];
    lineSpeed?: number; // seconds for the burst to cross once
    lineWidth?: number;

    // Glitch
    showGlitch?: boolean;
    glitchEvery?: number;
    glitchColors?: [string, string];

    // Error details
    errorId?: string;
    errorLabel?: string;
    showCopy?: boolean;

    // Actions
    onRetry?: () => void; // Next.js error.tsx `reset`; defaults to reloading the page
    retryLabel?: string;
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Page
    minHeight?: string | number;
    height?: string | number;
    animate?: boolean;
    preview?: boolean;
}

export default function FaultLine({
    code = "500",
    eyebrow = "ERROR 500",
    title = "Something broke on our end",
    description = "Our servers hit an unexpected error. We’ve been alerted and are already looking into it.",
    accentColor = "#f87171",

    spike = defaultSpike,
    lineSpeed = 4.5,
    lineWidth = 2,

    showGlitch = true,
    glitchEvery = 3.4,
    glitchColors = ["#f43f5e", "#22d3ee"],

    errorId = "7f3a-92c1",
    errorLabel = "Incident ID",
    showCopy = true,

    onRetry,
    retryLabel = "Try again",
    secondaryAction = { label: "Go home", href: "/" },
    links = defaultLinks,

    minHeight = "100dvh",
    height,
    animate = true,
    preview = false,
}: FaultLineProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [copied, setCopied] = useState(false);

    const retry = () => (onRetry ? onRetry() : window.location.reload());
    const copyId = async () => {
        if (!errorId) return;
        try {
            await navigator.clipboard.writeText(errorId);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
        } catch {
            /* clipboard not available */
        }
    };

    // Two copies of the line side by side, so sliding left by one width loops seamlessly
    const burst = (offset: number) => spike.map(([x, y]) => `L ${200 + offset + x} ${80 + y}`).join(" ");
    const linePath = `M 0 80 ${burst(0)} L 600 80 ${burst(600)} L 1200 80`;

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
    const ring = { "--tw-ring-color": accentColor } as CSSProperties;

    const digitSize = preview ? "clamp(90px, 20vw, 130px)" : "clamp(120px, 26vw, 200px)";
    const digit = (extra: CSSProperties, className: string) => (
        <span
            aria-hidden="true"
            className={`select-none font-extralight leading-none tracking-[-0.06em] text-transparent ${className}`}
            style={{ fontSize: digitSize, ...extra }}
        >
            {code}
        </span>
    );

    return (
        <section
            ref={sectionRef}
            className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100 ${preview ? "py-8" : "py-16"
                }`}
            style={height !== undefined ? { height, minHeight: 0 } : { minHeight: preview ? "100%" : minHeight }}
        >
            <style>{`
                @keyframes fault-scroll-${uid} { from { transform: translateX(0); } to { transform: translateX(-600px); } }
                @keyframes fault-glitch-a-${uid} {
                    0%, 82%, 100% { transform: translate(0, 0); clip-path: inset(0 0 0 0); }
                    84% { transform: translate(-7px, 2px); clip-path: inset(12% 0 55% 0); }
                    87% { transform: translate(6px, -3px); clip-path: inset(62% 0 6% 0); }
                    90% { transform: translate(-4px, 0); clip-path: inset(34% 0 38% 0); }
                    93% { transform: translate(3px, 1px); clip-path: inset(8% 0 80% 0); }
                }
                @keyframes fault-glitch-b-${uid} {
                    0%, 82%, 100% { transform: translate(0, 0); opacity: 0; }
                    84% { transform: translate(7px, -2px); opacity: 0.85; }
                    87% { transform: translate(-6px, 3px); opacity: 0.85; }
                    90% { transform: translate(4px, 0); opacity: 0.7; }
                    93% { transform: translate(-2px, 1px); opacity: 0; }
                }
                .fault-digit-${uid} { -webkit-text-stroke: 1.5px #d4d4d8; }
                .dark .fault-digit-${uid} { -webkit-text-stroke-color: #3f3f46; }
            `}</style>

            <div
                ref={contentRef}
                className={`relative flex w-full flex-col items-center ${preview ? "gap-5" : "gap-8"}`}
                style={fitScale < 1 ? { transform: `scale(${fitScale})`, transformOrigin: "center" } : undefined}
            >
                {/* Number with the monitoring line running through it */}
                <motion.div
                    aria-hidden="true"
                    className="relative flex w-full items-center justify-center"
                    style={{ maxWidth: preview ? 360 : 600, height: preview ? 140 : 220 }}
                    {...fade(0)}
                >
                    <span className="relative inline-block">
                        {digit(
                            motionOn && showGlitch ? { animation: `fault-glitch-a-${uid} ${glitchEvery}s steps(1) infinite` } : {},
                            `fault-digit-${uid} block`
                        )}
                        {motionOn && showGlitch && (
                            <>
                                {digit(
                                    { WebkitTextStroke: `1.5px ${glitchColors[0]}`, animation: `fault-glitch-b-${uid} ${glitchEvery}s steps(1) infinite` },
                                    "absolute inset-0"
                                )}
                                {digit(
                                    { WebkitTextStroke: `1.5px ${glitchColors[1]}`, animation: `fault-glitch-b-${uid} ${glitchEvery}s steps(1) infinite reverse` },
                                    "absolute inset-0"
                                )}
                            </>
                        )}
                    </span>

                    <svg
                        viewBox="0 0 600 160"
                        preserveAspectRatio="none"
                        className="absolute inset-x-0 top-1/2 h-[72%] w-full -translate-y-1/2"
                        style={{
                            WebkitMask: "linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent)",
                            mask: "linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent)",
                        }}
                    >
                        <g style={motionOn ? { animation: `fault-scroll-${uid} ${lineSpeed}s linear infinite` } : { transform: "translateX(-80px)" }}>
                            <path d={linePath} fill="none" stroke={accentColor} strokeWidth={lineWidth * 3} strokeLinejoin="round" opacity={0.25} style={{ filter: "blur(4px)" }} vectorEffect="non-scaling-stroke" />
                            <path d={linePath} fill="none" stroke={accentColor} strokeWidth={lineWidth} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                        </g>
                    </svg>
                </motion.div>

                {/* Text */}
                <motion.div className="relative flex max-w-[30rem] flex-col items-center gap-3.5 text-center" {...fade(0.1)}>
                    {eyebrow && (
                        <span className="font-mono text-xs tracking-[0.08em] text-red-600 dark:text-[var(--fault-accent)]" style={{ ["--fault-accent" as string]: accentColor }}>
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
                <motion.div className="relative flex flex-wrap justify-center gap-2.5" {...fade(0.2)}>
                    <button type="button" onClick={retry} className={actionClass(true)} style={ring}>
                        {retryLabel}
                    </button>
                    {secondaryAction && (
                        <a
                            href={secondaryAction.href ?? "#"}
                            onClick={(e) => {
                                if (!secondaryAction.href) e.preventDefault();
                                secondaryAction.onClick?.();
                            }}
                            className={actionClass(false)}
                            style={ring}
                        >
                            {secondaryAction.label}
                        </a>
                    )}
                </motion.div>

                {/* Incident ID */}
                {errorId && (
                    <motion.div className="relative flex items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-400" {...fade(0.25)}>
                        <span>
                            {errorLabel} <span className="text-neutral-700 dark:text-neutral-300">{errorId}</span>
                        </span>
                        {showCopy && (
                            <button
                                type="button"
                                onClick={copyId}
                                className="rounded-md px-1.5 py-0.5 font-sans text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 dark:text-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-neutral-100"
                                style={ring}
                                aria-live="polite"
                            >
                                {copied ? "Copied" : "Copy"}
                            </button>
                        )}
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