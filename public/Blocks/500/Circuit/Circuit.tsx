"use client";

import { CSSProperties, ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

export interface CircuitProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string;
    sparkColor?: string;

    // Circuit
    breakLabel?: string;
    pulseSpeed?: number; // seconds for the pulse to reach the break
    showSparks?: boolean;

    // Error details
    errorId?: string; // e.g. error.digest from Next.js
    showCopy?: boolean;

    // Actions
    onRetry?: () => void; // Next.js error.tsx `reset`; defaults to reloading the page
    retryLabel?: string;
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Page
    showGrid?: boolean;
    minHeight?: string | number;
    height?: string | number;
    animate?: boolean;
    preview?: boolean;
}

export default function Circuit({
    code = "500",
    eyebrow = "ERROR 500",
    title = "Something went wrong",
    description = "We hit an unexpected error on our side. Our team has been notified, and trying again usually works.",
    accentColor = "#ef4444",
    sparkColor = "#fca5a5",

    breakLabel = "connection lost",
    pulseSpeed = 2.2,
    showSparks = true,

    errorId = "7f3a-92c1",
    showCopy = true,

    onRetry,
    retryLabel = "Try again",
    secondaryAction = { label: "Go home", href: "/" },
    links = defaultLinks,

    showGrid = true,
    minHeight = "100dvh",
    height,
    animate = true,
    preview = false,
}: CircuitProps) {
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

    const left = "M 20 110 L 120 110 L 150 80 L 250 80";
    const right = "M 290 80 L 390 80 L 420 110 L 520 110";
    const sparkDelay = `${pulseSpeed * 0.78}s`;

    return (
        <section
            ref={sectionRef}
            className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100 ${preview ? "py-8" : "py-16"
                }`}
            style={height !== undefined ? { height, minHeight: 0 } : { minHeight: preview ? "100%" : minHeight }}
        >
            <style>{`
                @keyframes circuit-pulse-${uid} {
                    0% { stroke-dashoffset: 0.16; opacity: 0; }
                    10% { opacity: 1; }
                    80% { opacity: 1; }
                    100% { stroke-dashoffset: -0.92; opacity: 0; }
                }
                @keyframes circuit-spark-${uid} { 0%, 100% { opacity: 0; } 10% { opacity: 1; } 20% { opacity: 0.2; } 30% { opacity: 0.9; } 45% { opacity: 0; } }
                .circuit-${uid} { --c-wire: #d4d4d8; --c-dead: #e4e4e7; --c-floor: rgba(0,0,0,0.06); --c-node: #a1a1aa; --c-bg: #ffffff; }
                .dark .circuit-${uid} { --c-wire: #3f3f46; --c-dead: #27272a; --c-floor: rgba(255,255,255,0.08); --c-node: #52525b; --c-bg: #050505; }
            `}</style>

            {/* Dot grid */}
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
                {/* The broken circuit */}
                <motion.div aria-hidden="true" className={`circuit-${uid} w-full`} style={{ maxWidth: preview ? 340 : 540 }} {...fade(0)}>
                    <svg viewBox="0 0 540 200" className="block h-auto w-full" fill="none">
                        <path d="M 20 150 L 520 150" stroke="var(--c-floor)" strokeWidth={1.5} />
                        {/* Live side */}
                        <path d={left} stroke="var(--c-wire)" strokeWidth={2} strokeLinecap="round" />
                        {/* Dead side */}
                        <path d={right} stroke="var(--c-dead)" strokeWidth={2} strokeLinecap="round" strokeDasharray="4 6" />
                        {/* Pulse running toward the break */}
                        {motionOn && (
                            <path
                                d={left}
                                pathLength={1}
                                stroke={accentColor}
                                strokeWidth={2.5}
                                strokeLinecap="round"
                                strokeDasharray="0.16 1.2"
                                style={{ animation: `circuit-pulse-${uid} ${pulseSpeed}s ease-in infinite`, filter: `drop-shadow(0 0 4px ${accentColor})` }}
                            />
                        )}
                        <rect x={12} y={102} width={16} height={16} rx={3} fill="var(--c-bg)" stroke="var(--c-node)" strokeWidth={1.5} />
                        <rect x={512} y={102} width={16} height={16} rx={3} fill="var(--c-bg)" stroke="var(--c-dead)" strokeWidth={1.5} />
                        <circle cx={250} cy={80} r={4} fill={accentColor} />
                        <circle cx={290} cy={80} r={4} fill="var(--c-wire)" />
                        {/* Sparks at the gap */}
                        {showSparks && motionOn && (
                            <g style={{ opacity: 0, animation: `circuit-spark-${uid} ${pulseSpeed}s linear infinite`, animationDelay: sparkDelay }}>
                                <path d="M 256 76 L 266 66" stroke={accentColor} strokeWidth={2} strokeLinecap="round" />
                                <path d="M 258 84 L 270 90" stroke={accentColor} strokeWidth={2} strokeLinecap="round" />
                                <path d="M 262 80 L 276 78" stroke={sparkColor} strokeWidth={1.5} strokeLinecap="round" />
                                <circle cx={272} cy={64} r={1.5} fill={sparkColor} />
                                <circle cx={278} cy={94} r={1.5} fill={accentColor} />
                            </g>
                        )}
                        {breakLabel && (
                            <text x={270} y={140} textAnchor="middle" className="fill-neutral-500 dark:fill-neutral-400" style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 11 }}>
                                {breakLabel}
                            </text>
                        )}
                    </svg>
                </motion.div>

                {/* Text */}
                <motion.div className="relative flex max-w-[30rem] flex-col items-center gap-3.5 text-center" {...fade(0.1)}>
                    {eyebrow && (
                        <span className="font-mono text-xs tracking-[0.08em]" style={{ color: accentColor }}>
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

                {/* Error ID */}
                {errorId && (
                    <motion.div className="relative flex items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-400" {...fade(0.25)}>
                        <span>
                            Error ID: <span className="text-neutral-700 dark:text-neutral-300">{errorId}</span>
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