"use client";

import { CSSProperties, ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface CtaAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

// The words that take turns at the start of the headline
export const defaultWords = ["Build", "Ship", "Scale"];

const Arrow = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
        <path d="M5 12h14 M13 6l6 6-6 6" />
    </svg>
);

export interface RotatingWordsProps {
    words?: string[];
    before?: ReactNode; // text before the rotating word
    after?: ReactNode; // text after the rotating word
    description?: ReactNode;
    accentColor?: string; // rotating word, button circle and focus ring

    // Rotation
    interval?: number; // seconds each word stays
    blurWords?: boolean; // words blur slightly as they slide in and out
    fitWidth?: boolean; // the space smoothly resizes to each word (no gap after short words)

    // Actions
    primaryAction?: CtaAction | null;
    secondaryAction?: CtaAction | null;

    // Layout
    maxWidth?: number;
    animate?: boolean;
}

export default function RotatingWords({
    words = defaultWords,
    before,
    after = "faster.",
    description = "Beautiful, animated React components you can copy in seconds. Free, forever.",
    accentColor = "#4f46e5",

    interval = 2.5,
    blurWords = true,
    fitWidth = true,

    primaryAction = { label: "Get started", href: "#" },
    secondaryAction = null,

    maxWidth = 1100,
    animate = true,
}: RotatingWordsProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [index, setIndex] = useState(0);
    const word = words[index % Math.max(1, words.length)] ?? "";

    // Next word every `interval` seconds
    useEffect(() => {
        if (!motionOn || words.length < 2) return;
        const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval * 1000);
        return () => clearInterval(id);
    }, [motionOn, words.length, interval]);

    // Measure every word once, so the slot can glide to the right width
    const measureRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const [widths, setWidths] = useState<number[]>([]);
    useIsoLayoutEffect(() => {
        const measure = () => setWidths(measureRefs.current.slice(0, words.length).map((el) => el?.offsetWidth ?? 0));
        measure();
        const ro = new ResizeObserver(measure);
        measureRefs.current.forEach((el) => el && ro.observe(el));
        return () => ro.disconnect();
    }, [words]);
    const slotWidth = fitWidth ? widths[index % Math.max(1, words.length)] : Math.max(0, ...widths);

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
    const blur = blurWords ? "blur(6px)" : "blur(0px)";

    return (
        <section className="relative w-full overflow-hidden bg-white px-6 py-24 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100">
            <div className="mx-auto flex flex-col items-center gap-8 text-center" style={{ maxWidth }}>
                <motion.h2 className="relative m-0 text-[clamp(44px,9vw,112px)] font-extrabold leading-[1.1] tracking-[-0.05em]" {...fade(0.05)}>
                    {/* Screen readers hear one steady sentence */}
                    <span className="sr-only">
                        {before} {words.join(", ")} {after}
                    </span>

                    <span aria-hidden="true">
                        {before && <>{before} </>}
                        <motion.span
                            className="relative inline-block h-[1.1em] overflow-hidden align-bottom"
                            initial={false}
                            animate={{ width: slotWidth || "auto" }}
                            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
                        >
                            <AnimatePresence mode="popLayout" initial={false}>
                                <motion.span
                                    key={word}
                                    className="absolute left-0 top-0 whitespace-nowrap"
                                    style={{ color: accentColor }}
                                    initial={motionOn ? { y: "100%", opacity: 0, filter: blur } : false}
                                    animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                                    exit={motionOn ? { y: "-100%", opacity: 0, filter: blur } : undefined}
                                    transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
                                >
                                    {word}
                                </motion.span>
                            </AnimatePresence>
                        </motion.span>
                        {after && <> {after}</>}
                    </span>

                    {/* Hidden copies, used only to measure each word's width */}
                    <span aria-hidden="true" className="pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap">
                        {words.map((w, i) => (
                            <span
                                key={w + i}
                                ref={(el) => {
                                    measureRefs.current[i] = el;
                                }}
                                className="inline-block"
                            >
                                {w}
                            </span>
                        ))}
                    </span>
                </motion.h2>

                {description && (
                    <motion.p className="m-0 max-w-[32rem] text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400" {...fade(0.15)}>
                        {description}
                    </motion.p>
                )}

                {(primaryAction || secondaryAction) && (
                    <motion.div className="flex flex-wrap items-center justify-center gap-3" {...fade(0.25)}>
                        {primaryAction && (
                            /* At rest the accent is a pill inside the button, with an 8px gap all round. On hover it
                               shrinks into a circle on the right, the arrow appears, and the label slides left. */
                            <a
                                href={primaryAction.href ?? "#"}
                                onClick={(e) => {
                                    if (!primaryAction.href) e.preventDefault();
                                    primaryAction.onClick?.();
                                }}
                                className="group relative inline-flex h-[60px] items-center overflow-hidden rounded-full bg-neutral-900 pl-[26px] pr-[62px] text-base font-semibold text-white no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:bg-neutral-100 dark:focus-visible:ring-offset-[#050505]"
                                style={ring}
                            >
                                {/* Accent layer: inner pill → circle, keeping the same 8px gap */}
                                <span
                                    aria-hidden="true"
                                    className="absolute rounded-full transition-[inset] duration-500 ease-[cubic-bezier(.65,0,.35,1)] [inset:0px] group-hover:[inset:8px_8px_8px_calc(100%-52px)] group-focus-visible:[inset:8px_8px_8px_calc(100%-52px)]"
                                    style={{ background: accentColor }}
                                />
                                {/* Arrow, revealed inside the circle */}
                                <span
                                    aria-hidden="true"
                                    className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:delay-200 group-focus-visible:opacity-100"
                                >
                                    <Arrow />
                                </span>
                                {/* Label: centred on the accent at rest, slides left on hover */}
                                <span className="relative translate-x-[18px] [transition-property:translate,transform,color] duration-500 ease-[cubic-bezier(.65,0,.35,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0 dark:group-hover:text-neutral-900 dark:group-focus-visible:text-neutral-900">
                                    {primaryAction.label}
                                </span>
                            </a>
                        )}
                        {secondaryAction && (
                            <a
                                href={secondaryAction.href ?? "#"}
                                onClick={(e) => {
                                    if (!secondaryAction.href) e.preventDefault();
                                    secondaryAction.onClick?.();
                                }}
                                className="inline-flex h-[60px] items-center rounded-full border border-neutral-300 px-6 text-base font-medium text-neutral-900 no-underline transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 dark:border-white/15 dark:text-neutral-100 dark:hover:bg-white/[0.06]"
                                style={ring}
                            >
                                {secondaryAction.label}
                            </a>
                        )}
                    </motion.div>
                )}
            </div>
        </section>
    );
}