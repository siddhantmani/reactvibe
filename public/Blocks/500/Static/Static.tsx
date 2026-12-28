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

export interface StaticProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string;
    glitchColors?: [string, string];

    // Screen
    noiseOpacity?: number; // 0–1, how strong the static is
    noiseSpeed?: number; // seconds for one loop of static frames
    showScanlines?: boolean;
    showRollingBand?: boolean;
    glitchEvery?: number; // seconds between glitches on the number

    // Error details
    errorId?: string;
    errorLabel?: string;
    showCopy?: boolean;

    // Actions
    onRetry?: () => void;
    retryLabel?: string;
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Page
    minHeight?: string | number;
    height?: string | number;
    animate?: boolean;
    preview?: boolean;
}

export default function Static({
    code = "500",
    eyebrow = "ERROR 500",
    title = "We lost the signal on our end",
    description = "Something went wrong while loading this page. It’s not you, it’s us. Give it another try in a moment.",
    accentColor = "#f43f5e",
    glitchColors = ["#f43f5e", "#22d3ee"],

    noiseOpacity = 0.32,
    noiseSpeed = 0.5,
    showScanlines = true,
    showRollingBand = true,
    glitchEvery = 3.2,

    errorId,
    errorLabel = "Error ID",
    showCopy = true,

    onRetry,
    retryLabel = "Try again",
    secondaryAction = { label: "Go home", href: "/" },
    links = defaultLinks,

    minHeight = "100dvh",
    height,
    animate = true,
    preview = false,
}: StaticProps) {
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

    const digitSize = preview ? 72 : 120;
    const digit = (extra: CSSProperties, className = "") => (
        <span aria-hidden="true" className={`font-extrabold leading-none tracking-[-0.05em] ${className}`} style={{ fontSize: digitSize, ...extra }}>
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
                @keyframes static-tear-${uid} { from { top: -30px; } to { top: 100%; } }
                @keyframes static-jitter-${uid} { 0%, 88%, 100% { transform: translate(0, 0); } 90% { transform: translate(-4px, 1px); } 93% { transform: translate(3px, -1px); } 96% { transform: translate(-1px, 0); } }
                @keyframes static-glitch-a-${uid} {
                    0%, 82%, 100% { transform: translate(0, 0); clip-path: inset(0 0 0 0); }
                    84% { transform: translate(-7px, 2px); clip-path: inset(12% 0 55% 0); }
                    87% { transform: translate(6px, -3px); clip-path: inset(62% 0 6% 0); }
                    90% { transform: translate(-4px, 0); clip-path: inset(34% 0 38% 0); }
                    93% { transform: translate(3px, 1px); clip-path: inset(8% 0 80% 0); }
                }
                @keyframes static-glitch-b-${uid} {
                    0%, 82%, 100% { transform: translate(0, 0); opacity: 0; }
                    84% { transform: translate(7px, -2px); opacity: 0.85; }
                    87% { transform: translate(-6px, 3px); opacity: 0.85; }
                    90% { transform: translate(4px, 0); opacity: 0.7; }
                    93% { transform: translate(-2px, 1px); opacity: 0; }
                }
            `}</style>

            <div
                ref={contentRef}
                className={`relative flex w-full flex-col items-center ${preview ? "gap-5" : "gap-8"}`}
                style={fitScale < 1 ? { transform: `scale(${fitScale})`, transformOrigin: "center" } : undefined}
            >
                {/* The screen (dark in both themes, like a real screen) */}
                <motion.div
                    aria-hidden="true"
                    className="relative w-full overflow-hidden border border-black/10 bg-[#0a0a0b] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6),inset_0_0_60px_rgba(255,255,255,0.04)] dark:border-white/[0.12] dark:shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),inset_0_0_60px_rgba(255,255,255,0.04)]"
                    style={{ maxWidth: preview ? 300 : 440, height: preview ? 170 : 250, borderRadius: preview ? 16 : 22 }}
                    {...fade(0)}
                >
                    {/* Moving static */}
                    <svg className="absolute inset-0 h-full w-full" style={{ opacity: noiseOpacity }}>
                        <filter id={`static-noise-${uid}`}>
                            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={1}>
                                {motionOn && <animate attributeName="seed" values="1;2;3;4;5;6;7;8" dur={`${noiseSpeed}s`} repeatCount="indefinite" calcMode="discrete" />}
                            </feTurbulence>
                            <feColorMatrix type="saturate" values="0" />
                        </filter>
                        <rect width="100%" height="100%" filter={`url(#static-noise-${uid})`} />
                    </svg>

                    {/* Scanlines */}
                    {showScanlines && (
                        <div className="absolute inset-0" style={{ background: "repeating-linear-gradient(180deg, rgba(0,0,0,0.35) 0 2px, transparent 2px 4px)" }} />
                    )}

                    {/* Bright band rolling down */}
                    {showRollingBand && motionOn && (
                        <div
                            className="absolute inset-x-0 h-[26px]"
                            style={{ background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.12), transparent)", animation: `static-tear-${uid} 3.2s linear infinite` }}
                        />
                    )}

                    {/* The number: coloured edges, a jolt and a glitch */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="relative inline-block" style={motionOn ? { animation: `static-jitter-${uid} ${glitchEvery}s steps(1) infinite` } : undefined}>
                            {digit(
                                {
                                    display: "block",
                                    color: "#f4f4f5",
                                    textShadow: `-3px 0 ${glitchColors[0]}b3, 3px 0 ${glitchColors[1]}99`,
                                    ...(motionOn ? { animation: `static-glitch-a-${uid} ${glitchEvery}s steps(1) infinite` } : {}),
                                }
                            )}
                            {motionOn && (
                                <>
                                    {digit({ color: glitchColors[0], mixBlendMode: "screen", animation: `static-glitch-b-${uid} ${glitchEvery}s steps(1) infinite` }, "absolute inset-0")}
                                    {digit({ color: glitchColors[1], mixBlendMode: "screen", animation: `static-glitch-b-${uid} ${glitchEvery}s steps(1) infinite reverse` }, "absolute inset-0")}
                                </>
                            )}
                        </span>
                    </div>

                    {/* Dark corners, like an old screen */}
                    <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.6) 100%)" }} />
                </motion.div>

                {/* Text */}
                <motion.div className="relative flex max-w-[30rem] flex-col items-center gap-3.5 text-center" {...fade(0.1)}>
                    {eyebrow && (
                        <span className="font-mono text-xs tracking-[0.08em] text-rose-700 dark:text-[var(--static-accent)]" style={{ ["--static-accent" as string]: accentColor }}>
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

                {/* Optional error ID */}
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