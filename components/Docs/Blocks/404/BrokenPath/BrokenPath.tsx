"use client";

import { CSSProperties, ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* ------------------------------------------------------------------ */
/* Types & default data                                                */
/* ------------------------------------------------------------------ */

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export interface Crumb {
    label: string;
    href?: string;
    missing?: boolean; // the step that doesn't exist (drawn dashed)
}

// Shown before the real URL is read, in previews, or when you pass it yourself
export const defaultCrumbs: Crumb[] = [
    { label: "Home", href: "/" },
    { label: "Docs", href: "/docs" },
    { label: "Components", href: "/docs/components" },
    { label: "?", missing: true },
];

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

// "/docs/components/old-button" → Home › Docs › Components › old-button (missing)
const crumbsFromPath = (pathname: string): Crumb[] => {
    const parts = pathname.split("/").filter(Boolean);
    const crumbs: Crumb[] = [{ label: "Home", href: "/" }];
    parts.forEach((part, i) => {
        const label = decodeURIComponent(part).replace(/[-_]/g, " ");
        const nice = label.charAt(0).toUpperCase() + label.slice(1);
        const last = i === parts.length - 1;
        crumbs.push(last ? { label: nice, missing: true } : { label: nice, href: "/" + parts.slice(0, i + 1).join("/") });
    });
    if (crumbs.length === 1) crumbs.push({ label: "?", missing: true });
    return crumbs;
};

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export interface BrokenPathProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string;

    // Digits
    dashWeight?: number; // thickness of the dashed outline on hover
    dashLength?: number; // length of each dash on hover

    // Trail
    crumbs?: Crumb[]; // leave empty to build the trail from the real URL
    useRealPath?: boolean;
    walkSpeed?: number;
    showWalker?: boolean;

    // Actions
    primaryAction?: StatusAction | null; // defaults to "Go up one level" (the parent of the broken URL)
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Page
    showGrid?: boolean;
    minHeight?: string | number;
    height?: string | number;
    animate?: boolean;
    preview?: boolean;
}

export default function BrokenPath({
    code = "404",
    eyebrow = "ERROR 404",
    title = "The trail ends here",
    description = "The last step of this link doesn’t exist anymore. Try a page one level up, or start again from home.",
    accentColor = "#f97316",

    dashWeight = 2,
    dashLength = 4,

    crumbs,
    useRealPath = true,
    walkSpeed = 3.6,
    showWalker = true,

    primaryAction,
    secondaryAction = { label: "Back to home", href: "/" },
    links = defaultLinks,

    showGrid = true,
    minHeight = "100dvh",
    height,
    animate = true,
    preview = false,
}: BrokenPathProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;

    /* ---------- trail: passed in, or built from the real URL after load ---------- */
    const [realCrumbs, setRealCrumbs] = useState<Crumb[] | null>(null);
    useEffect(() => {
        if (crumbs || !useRealPath || preview) return;
        if (window.location.pathname !== "/") setRealCrumbs(crumbsFromPath(window.location.pathname));
    }, [crumbs, useRealPath, preview]);
    const trail = crumbs ?? realCrumbs ?? defaultCrumbs;

    // "Go up one level" points at the last step that still exists
    const parent = [...trail].reverse().find((c) => !c.missing && c.href);
    const primary = primaryAction === undefined ? { label: "Go up one level", href: parent?.href ?? "/" } : primaryAction;

    /* ---------- measure crumb centres so the walker follows the real trail ---------- */
    const rowRef = useRef<HTMLDivElement>(null);
    const crumbRefs = useRef<(HTMLElement | null)[]>([]);
    const [stops, setStops] = useState<number[]>([]);
    useIsoLayoutEffect(() => {
        const row = rowRef.current;
        if (!row) return;
        const measure = () => {
            const base = row.getBoundingClientRect().left;
            const centres = trail.map((_, i) => {
                const r = crumbRefs.current[i]?.getBoundingClientRect();
                return r ? r.left - base + r.width / 2 : 0;
            });
            const lastReal = trail.length - 2;
            if (lastReal < 0) return setStops([]);
            const gap = (centres[lastReal] + centres[lastReal + 1]) / 2; // middle of the broken link
            setStops([...centres.slice(0, lastReal + 1), gap]);
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(row);
        return () => ro.disconnect();
    }, [trail]);

    // Walk along each step, pause at the gap, then fall
    const walkKeys = stops.length > 1 ? [...stops, stops[stops.length - 1]] : [];
    const n = walkKeys.length;
    const times = n ? walkKeys.map((_, i) => (i < n - 1 ? (i / (n - 2 || 1)) * 0.72 : 1)) : [];

    /* ---------- fit to height ----------
       min-height can only make the page taller. When `height` is smaller than the
       content needs, the content is scaled down to fit instead of being cut off. */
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
            const natural = content.offsetHeight; // unaffected by the scale transform
            setFitScale(natural > 0 ? Math.min(1, available / natural) : 1);
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(section);
        ro.observe(content);
        return () => ro.disconnect();
    }, [height, preview]);

    /* ---------- shared bits ---------- */
    const fade = (delay: number) =>
        motionOn
            ? {
                initial: { opacity: 0, y: 10, filter: "blur(4px)" },
                whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                viewport: { once: true },
                transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
            }
            : {};

    const actionClass = (isPrimary: boolean) =>
        `inline-flex h-11 items-center rounded-[10px] px-[18px] text-sm no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050505] ${isPrimary
            ? "font-semibold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
            : "font-medium border border-neutral-300 text-neutral-900 hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-100 dark:hover:bg-white/[0.06]"
        }`;
    const renderAction = (a: StatusAction, isPrimary: boolean) => (
        <a
            key={a.label}
            href={a.href ?? "#"}
            onClick={(e) => {
                if (!a.href) e.preventDefault();
                a.onClick?.();
            }}
            className={actionClass(isPrimary)}
            style={{ "--tw-ring-color": accentColor } as CSSProperties}
        >
            {a.label}
        </a>
    );

    const digitBox = preview ? 150 : 240;
    const chars = code.split("");

    return (
        <section
            ref={sectionRef}
            className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100 ${preview ? "py-8" : "py-16"
                }`}
            style={height !== undefined ? { height, minHeight: 0 } : { minHeight: preview ? "100%" : minHeight }}
        >
            <style>{`
                .bp-digit-${uid} { fill: none; stroke: #d4d4d8; stroke-width: 1.5; stroke-linecap: round; transition: stroke 200ms ease, stroke-width 200ms ease; }
                .dark .bp-digit-${uid} { stroke: #3f3f46; }
                .bp-digit-${uid}:hover { stroke: #71717a; stroke-width: ${dashWeight}; stroke-dasharray: ${dashLength} 5; }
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

            {/* Everything is in one wrapper, so it can shrink as a whole to fit a fixed height */}
            <div
                ref={contentRef}
                className={`relative flex flex-col items-center ${preview ? "gap-5" : "gap-8"}`}
                style={fitScale < 1 ? { transform: `scale(${fitScale})`, transformOrigin: "center" } : undefined}
            >
                {/* Number + trail */}
                <motion.div className={`relative flex flex-col items-center ${preview ? "gap-3" : "gap-5"}`} {...fade(0)}>
                    {/* Each digit gets a dashed outline when hovered */}
                    <svg
                        viewBox={`0 0 ${chars.length * 76 + 12} 120`}
                        aria-hidden="true"
                        className="overflow-visible"
                        style={{ width: `min(${digitBox}px, 60vw)`, fontSize: 120, fontWeight: 800, fontFamily: "inherit" }}
                    >
                        {chars.map((ch, i) => (
                            <text key={i} className={`bp-digit-${uid}`} x={44 + i * 76} y={104} textAnchor="middle" style={{ pointerEvents: "all" }}>
                                {ch}
                            </text>
                        ))}
                    </svg>

                    {/* Breadcrumb trail (scrolls sideways if long) */}
                    <div className="max-w-[92vw] overflow-x-auto pb-24 -mb-24">
                        <div ref={rowRef} className="relative flex items-center">
                            <nav aria-label="Where this link was going" className="flex items-center">
                                {trail.map((c, i) => {
                                    const last = i === trail.length - 1;
                                    const nextMissing = trail[i + 1]?.missing;
                                    const common = "inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium";
                                    return (
                                        <span key={`${c.label}-${i}`} className="flex items-center">
                                            {c.missing ? (
                                                <span
                                                    ref={(el) => {
                                                        crumbRefs.current[i] = el;
                                                    }}
                                                    className={`${common} border border-dashed`}
                                                    style={{ borderColor: accentColor, color: accentColor }}
                                                    aria-label={`${c.label} (not found)`}
                                                >
                                                    {c.label}
                                                </span>
                                            ) : (
                                                <a
                                                    ref={(el) => {
                                                        crumbRefs.current[i] = el;
                                                    }}
                                                    href={c.href ?? "#"}
                                                    className={`${common} border border-neutral-200 bg-white text-neutral-900 no-underline transition-colors hover:border-neutral-400 dark:border-white/[0.14] dark:bg-[#0c0c0e] dark:text-neutral-100 dark:hover:border-white/30`}
                                                >
                                                    {c.label}
                                                </a>
                                            )}
                                            {!last &&
                                                (nextMissing ? (
                                                    <span aria-hidden="true" className="w-10 shrink-0 border-t-[1.5px] border-dashed" style={{ borderColor: accentColor }} />
                                                ) : (
                                                    <span aria-hidden="true" className="h-[1.5px] w-10 shrink-0 bg-neutral-200 dark:bg-white/[0.18]" />
                                                ))}
                                        </span>
                                    );
                                })}
                            </nav>

                            {/* The walker: follows the trail, reaches the gap and falls */}
                            {motionOn && showWalker && n > 1 && (
                                <motion.span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute left-0 top-1/2 -ml-[4.5px] -mt-[4.5px] h-[9px] w-[9px] rounded-full"
                                    style={{ background: accentColor, boxShadow: `0 0 12px 2px ${accentColor}` }}
                                    animate={{
                                        x: walkKeys,
                                        y: walkKeys.map((_, i) => (i === n - 1 ? 80 : 0)),
                                        opacity: walkKeys.map((_, i) => (i === 0 ? 0 : i === n - 1 ? 0 : 1)),
                                    }}
                                    transition={{ duration: walkSpeed, times, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.3 }}
                                />
                            )}
                        </div>
                    </div>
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
                {(primary || secondaryAction) && (
                    <motion.div className="relative flex flex-wrap justify-center gap-2.5" {...fade(0.2)}>
                        {primary && renderAction(primary, true)}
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