"use client";

import { CSSProperties, ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export interface FractureSlice {
    from: number; // 0–100, top of the slice (% of the number's height)
    to: number; // 0–100, bottom of the slice
    offset: number; // px the slice slides sideways (negative = left)
    delay: number; // seconds, so slices don't move in lockstep
}

// How the number splits apart
export const defaultSlices: FractureSlice[] = [
    { from: 0, to: 20, offset: -34, delay: 0 },
    { from: 20, to: 40, offset: 22, delay: 0.1 },
    { from: 40, to: 60, offset: -14, delay: 0.2 },
    { from: 60, to: 80, offset: 30, delay: 0.05 },
    { from: 80, to: 100, offset: -24, delay: 0.15 },
];

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

export interface FractureProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string; // seam glow, label and focus ring

    // Fracture
    slices?: FractureSlice[];
    splitSpeed?: number; // seconds for one split → hold → rejoin cycle
    showSeams?: boolean;
    splitOnHover?: boolean; // hovering holds the number apart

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

export default function Fracture({
    code = "500",
    eyebrow = "ERROR 500",
    title = "Something came apart on our side",
    description = "An unexpected error split this request in two. We’ve been alerted and are putting it back together.",
    accentColor = "#f43f5e",

    slices = defaultSlices,
    splitSpeed = 5,
    showSeams = true,
    splitOnHover = true,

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
}: FractureProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [hovered, setHovered] = useState(false);
    const [copied, setCopied] = useState(false);
    const held = splitOnHover && hovered && !reduceMotion;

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

    const digitSize = preview ? "clamp(90px, 20vw, 130px)" : "clamp(120px, 26vw, 190px)";
    const scale = preview ? 0.6 : 1;
    const seams = slices.slice(0, -1).map((s) => s.to);

    return (
        <section
            ref={sectionRef}
            className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100 ${preview ? "py-8" : "py-16"
                }`}
            style={height !== undefined ? { height, minHeight: 0 } : { minHeight: preview ? "100%" : minHeight }}
        >
            <style>{`
                @keyframes fracture-slide-${uid} { 0%, 20%, 100% { transform: translateX(0); } 45%, 70% { transform: translateX(var(--dx)); } }
                @keyframes fracture-seam-${uid} { 0%, 20%, 100% { opacity: 0; } 45%, 70% { opacity: 0.9; } }
                .fracture-slice-${uid} { background-image: linear-gradient(180deg, #18181b 0%, #52525b 55%, #a1a1aa 100%); }
                .dark .fracture-slice-${uid} { background-image: linear-gradient(180deg, #fafafa 0%, #a1a1aa 60%, #3f3f46 100%); }
            `}</style>

            <div
                ref={contentRef}
                className={`relative flex w-full flex-col items-center ${preview ? "gap-5" : "gap-8"}`}
                style={fitScale < 1 ? { transform: `scale(${fitScale})`, transformOrigin: "center" } : undefined}
            >
                {/* The splitting number */}
                <motion.div
                    aria-hidden="true"
                    className="relative"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    {...fade(0)}
                >
                    {/* Invisible copy gives the block its size. The side padding leaves room for the
                        last digit, which the tight letter-spacing pushes past the edge of the box. */}
                    <span className="invisible block px-[0.1em] font-extrabold leading-none tracking-[-0.06em]" style={{ fontSize: digitSize }}>
                        {code}
                    </span>

                    {slices.map((s, i) => (
                        <span
                            key={i}
                            className={`fracture-slice-${uid} absolute inset-0 bg-clip-text px-[0.1em] text-center font-extrabold leading-none tracking-[-0.06em] text-transparent`}
                            style={{
                                fontSize: digitSize,
                                WebkitBackgroundClip: "text",
                                clipPath: `inset(${s.from}% 0 ${100 - s.to}% 0)`,
                                // CSS variable read by the slide animation
                                ["--dx" as string]: `${s.offset * scale}px`,
                                ...(held
                                    ? { transform: `translateX(${s.offset * scale}px)`, transition: "transform 500ms cubic-bezier(.65,0,.35,1)" }
                                    : motionOn
                                        ? { animation: `fracture-slide-${uid} ${splitSpeed}s cubic-bezier(.65,0,.35,1) infinite`, animationDelay: `${s.delay}s` }
                                        : {}),
                            }}
                        >
                            {code}
                        </span>
                    ))}

                    {/* Glowing seams in the gaps */}
                    {showSeams &&
                        (motionOn || held) &&
                        seams.map((y, i) => (
                            <span
                                key={i}
                                className="absolute h-px"
                                style={{
                                    left: "-6%",
                                    right: "-6%",
                                    top: `${y}%`,
                                    background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
                                    boxShadow: `0 0 10px ${accentColor}`,
                                    ...(held ? { opacity: 0.9, transition: "opacity 400ms ease" } : { opacity: 0, animation: `fracture-seam-${uid} ${splitSpeed}s ease-in-out infinite` }),
                                }}
                            />
                        ))}
                </motion.div>

                {/* Text */}
                <motion.div className="relative flex max-w-[30rem] flex-col items-center gap-3.5 text-center" {...fade(0.1)}>
                    {eyebrow && (
                        <span className="font-mono text-xs tracking-[0.08em] text-rose-700 dark:text-[var(--fracture-accent)]" style={{ ["--fracture-accent" as string]: accentColor }}>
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