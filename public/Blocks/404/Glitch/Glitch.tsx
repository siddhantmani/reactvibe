"use client";

import { CSSProperties, ReactNode, useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

export interface GlitchProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string;
    glitchColors?: [string, string];

    // Address bar
    showAddressBar?: boolean;
    host?: string; // leave empty to use the real host
    path?: string; // leave empty to use the real path of the missing page
    showCopy?: boolean;

    // Actions
    primaryAction?: StatusAction | null;
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Glitch
    glitchEvery?: number;
    glitchOnHover?: boolean;

    // Page
    showGrid?: boolean;
    minHeight?: string;
    animate?: boolean;
    preview?: boolean;
}

export default function Glitch({
    code = "404",
    eyebrow = "ERROR 404",
    title = "This page broke off",
    description = "The link you followed is out of date or was typed wrong. Everything else is still where you left it.",
    accentColor = "#ec4899",
    glitchColors = ["#ec4899", "#22d3ee"],

    showAddressBar = true,
    host,
    path,
    showCopy = true,

    primaryAction = { label: "Back to home", href: "/" },
    secondaryAction = { label: "Report broken link" },
    links = defaultLinks,

    glitchEvery = 3.4,
    glitchOnHover = true,

    showGrid = true,
    minHeight = "100dvh",
    animate = true,
    preview = false,
}: GlitchProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [hovered, setHovered] = useState(false);
    const [copied, setCopied] = useState(false);

    // The real broken URL, read in the browser after load (no hydration mismatch)
    const [live, setLive] = useState<{ host: string; path: string } | null>(null);
    useEffect(() => {
        setLive({ host: window.location.host, path: window.location.pathname.replace(/^\//, "") });
    }, []);
    const shownHost = host ?? live?.host ?? "example.com";
    const shownPath = path ?? (live?.path || "docs/old-pricing");

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(`https://${shownHost}/${shownPath}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
        } catch {
            /* clipboard not available */
        }
    };

    // Glitch runs every `glitchEvery` seconds, and constantly while hovered
    const cycle = glitchOnHover && hovered ? 0.9 : glitchEvery;
    const digitSize = preview ? "clamp(64px, 16vw, 112px)" : "clamp(100px, 24vw, 180px)";

    const layer = (extra: CSSProperties, className = "") => (
        <span
            aria-hidden="true"
            className={`absolute inset-0 select-none text-center font-extrabold leading-none tracking-[-0.05em] ${className}`}
            style={{ fontSize: digitSize, ...extra }}
        >
            {code}
        </span>
    );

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

    // Each part fades up and sharpens from a soft blur when it scrolls into view
    const fade = (delay: number) =>
        motionOn
            ? {
                initial: { opacity: 0, y: 4, filter: "blur(4px)" },
                whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                viewport: { once: true },
                transition: { duration: 1.5, delay, ease: [0.22, 1, 0.36, 1] as const },
            }
            : {};

    return (
        <section
            className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100 ${preview ? "gap-5 py-8" : "gap-8 py-16"
                }`}
            style={{ minHeight: preview ? "100%" : minHeight }}
        >
            <style>{`
                @keyframes nf-glitch-a-${uid} {
                    0%, 86%, 100% { transform: translate(0, 0); clip-path: inset(0 0 0 0); }
                    88% { transform: translate(-6px, 2px); clip-path: inset(10% 0 55% 0); }
                    91% { transform: translate(5px, -3px); clip-path: inset(60% 0 8% 0); }
                    94% { transform: translate(-3px, 0); clip-path: inset(35% 0 40% 0); }
                }
                @keyframes nf-glitch-b-${uid} {
                    0%, 86%, 100% { transform: translate(0, 0); opacity: 0; }
                    88% { transform: translate(6px, -2px); opacity: 0.85; }
                    91% { transform: translate(-5px, 3px); opacity: 0.85; }
                    94% { transform: translate(2px, 1px); opacity: 0; }
                }
                @keyframes nf-caret-${uid} { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
                @keyframes nf-strike-${uid} { 0%, 30% { transform: scaleX(0); } 45%, 100% { transform: scaleX(1); } }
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

            {/* Glitching number + address bar */}
            <motion.div className={`relative flex flex-col items-center ${preview ? "gap-4" : "gap-7"}`} {...fade(0)}>
                <div
                    className="relative"
                    style={{ width: `calc(${digitSize} * 2.1)`, height: digitSize }}
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    aria-hidden="true"
                >
                    {layer(
                        motionOn ? { animation: `nf-glitch-a-${uid} ${cycle}s steps(1) infinite` } : {},
                        "text-neutral-900 dark:text-neutral-100"
                    )}
                    {motionOn && (
                        <>
                            {layer(
                                { color: glitchColors[0], animation: `nf-glitch-b-${uid} ${cycle}s steps(1) infinite` },
                                "mix-blend-multiply dark:mix-blend-screen"
                            )}
                            {layer(
                                { color: glitchColors[1], animation: `nf-glitch-b-${uid} ${cycle}s steps(1) infinite reverse` },
                                "mix-blend-multiply dark:mix-blend-screen"
                            )}
                        </>
                    )}
                </div>

                {showAddressBar && (
                    <div className="flex h-10 max-w-[90vw] items-center gap-2.5 rounded-[10px] border border-neutral-200 bg-white pl-3.5 pr-2 font-mono text-[13px] text-neutral-500 dark:border-white/[0.12] dark:bg-[#0c0c0e] dark:text-neutral-400">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true">
                            <path d="M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4" />
                        </svg>
                        <span className="flex min-w-0 items-center">
                            <span className="shrink-0">{shownHost}/</span>
                            <span className="relative truncate text-neutral-900 dark:text-neutral-100">
                                {shownPath}
                                {/* A line strikes through the broken path */}
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-x-0 top-1/2 h-[1.5px] origin-left"
                                    style={{
                                        background: accentColor,
                                        animation: motionOn ? `nf-strike-${uid} ${glitchEvery}s ease-out infinite` : undefined,
                                    }}
                                />
                            </span>
                            {motionOn && (
                                <span aria-hidden="true" className="ml-0.5 h-4 w-px shrink-0 bg-neutral-900 dark:bg-neutral-100" style={{ animation: `nf-caret-${uid} 1s steps(1) infinite` }} />
                            )}
                        </span>
                        {showCopy && (
                            <button
                                type="button"
                                onClick={copy}
                                className="ml-1 flex h-7 shrink-0 items-center rounded-md px-2 font-sans text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 dark:text-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-neutral-100"
                                style={{ "--tw-ring-color": accentColor } as CSSProperties}
                                aria-live="polite"
                            >
                                {copied ? "Copied" : "Copy link"}
                            </button>
                        )}
                    </div>
                )}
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
        </section>
    );
}