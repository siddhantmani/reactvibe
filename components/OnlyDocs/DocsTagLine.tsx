"use client";

import { ReactNode, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Manrope } from "next/font/google";
import Link from "@/components/HoverPrefetchLink";

// Same font as the landing page, so the docs feel like the same product
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"] });

// Types and default values

export interface TagLineAction {
    label: string;
    href: string;
}

export interface TagLineStat {
    value: string; // e.g. "120"
    label: string; // e.g. "components"
}

export const defaultStats: TagLineStat[] = [
    { value: "100+", label: "components" },
    { value: "6", label: "collections" },
];

export interface DocsTagLineProps {
    breadcrumb?: string;
    version?: string;
    title?: string; // first line of the headline, rises in word by word
    titleMuted?: string; // second line, in the muted colour
    lead?: ReactNode; // the bright first sentence
    description?: ReactNode; // the rest, in the muted colour
    primaryAction?: TagLineAction | null;
    secondaryAction?: TagLineAction | null;

    // Search (opens your existing docs search)
    showSearch?: boolean;
    searchPlaceholder?: string;
    shortcutKey?: string; // the letter after ⌘ / Ctrl, e.g. "K" or "J"
    onSearchClick?: () => void;

    // Stats line
    stats?: TagLineStat[];
    note?: string; // the plain text at the end of the stats line, "" to hide

    animate?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

// Component

export default function DocsTagLine({
    breadcrumb = "React Vibe / Introduction",
    version = "v2026.12",
    title = "Components that move.",
    titleMuted = "Code that's yours.",
    lead = "A free library of motion-first React components, blocks and dashboards.",
    description = "Copy a file, paste it in, ship it today.",
    primaryAction = { label: "Browse components", href: "/docs/explore-components" },
    secondaryAction = { label: "How it works", href: "#how-it-works" },

    showSearch = true,
    searchPlaceholder = "Search components, blocks, motions…",
    shortcutKey = "K",
    onSearchClick,

    stats = defaultStats,
    note = "Light and dark · Free, no signup",

    animate = true,
}: DocsTagLineProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;

    // ⌘ on Mac, Ctrl elsewhere (read after load, so server and browser match)
    const [isMac, setIsMac] = useState(false);
    useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)), []);

    // Each part fades up and sharpens from a soft blur, one after another
    const fade = (delay: number) =>
        motionOn
            ? {
                initial: { opacity: 0, y: 12, filter: "blur(4px)" },
                animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                transition: { duration: 0.8, delay, ease: EASE },
            }
            : {};

    // Headline words rise out of a mask, one after another
    const words = (text: string, startDelay: number, muted = false) =>
        text.split(" ").map((word, i, all) => (
            <span key={`${word}-${i}`}>
                <span
                    className={`-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-top ${muted ? "text-[#8b8b94] dark:text-[#6b6b73]" : ""
                        }`}
                >
                    <motion.span
                        className="inline-block"
                        {...(motionOn
                            ? {
                                initial: { y: "110%", filter: "blur(4px)" },
                                animate: { y: "0%", filter: "blur(0px)" },
                                transition: { duration: 1, delay: startDelay + i * 0.07, ease: EASE },
                            }
                            : {})}
                    >
                        {word}
                    </motion.span>
                </span>
                {i < all.length - 1 ? " " : null}
            </span>
        ));

    const titleWords = title ? title.split(" ").length : 0;
    const mutedStart = 0.08 + titleWords * 0.07 + 0.01;
    const afterHeadline = mutedStart + (titleMuted ? titleMuted.split(" ").length * 0.07 : 0) + 0.08;

    const focusRing =
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-neutral-500 dark:focus-visible:ring-offset-[#0a0a0a]";

    // Works for the hover lift in both Tailwind v3 (transform) and v4 (translate)
    const lift = "[transition-property:translate,transform,background-color,color,border-color] duration-200 hover:-translate-y-px";

    return (
        <header className={`${manrope.className} flex w-full flex-col gap-7 text-neutral-950 dark:text-neutral-50`}>
            {/* Breadcrumb row, with a hairline that draws itself in */}
            {(breadcrumb || version) && (
                <div className="relative flex justify-between gap-4 pb-4 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    <motion.span {...fade(0)}>{breadcrumb}</motion.span>
                    <motion.span {...fade(0.06)}>{version}</motion.span>
                    <motion.span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px origin-left bg-neutral-200 dark:bg-white/10"
                        {...(motionOn
                            ? {
                                initial: { scaleX: 0 },
                                animate: { scaleX: 1 },
                                transition: { duration: 1.1, ease: [0.65, 0, 0.35, 1] as const },
                            }
                            : {})}
                    />
                </div>
            )}

            {/* Headline */}
            <h1 className="m-0 mt-9 text-[clamp(46px,7.2vw,86px)] font-semibold leading-[0.98] tracking-[-0.052em]">
                {title && words(title, 0.08)}
                {titleMuted && (
                    <>
                        <br />
                        {words(titleMuted, mutedStart, true)}
                    </>
                )}
            </h1>

            {/* Description and actions */}
            <div className="grid items-end gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))]">
                <motion.p
                    className="m-0 max-w-[32rem] text-base leading-relaxed text-neutral-600 sm:text-[17px] sm:leading-[1.65] dark:text-neutral-400"
                    {...fade(afterHeadline)}
                >
                    {lead && <span className="text-neutral-950 dark:text-neutral-50">{lead}</span>} {description}
                </motion.p>
                {(primaryAction || secondaryAction) && (
                    <motion.div className="flex flex-wrap gap-2 sm:justify-end" {...fade(afterHeadline + 0.08)}>
                        {primaryAction && (
                            <Link
                                href={primaryAction.href}
                                className={`inline-flex h-11 items-center gap-[7px] rounded-full bg-neutral-950 px-[18px] text-sm font-semibold text-white no-underline hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-white ${lift} ${focusRing}`}
                            >
                                {primaryAction.label}
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </Link>
                        )}
                        {secondaryAction && (
                            <Link
                                href={secondaryAction.href}
                                className={`inline-flex h-11 items-center rounded-full border border-neutral-300 px-[18px] text-sm font-semibold text-neutral-950 no-underline hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-50 dark:hover:bg-white/[0.06] ${lift} ${focusRing}`}
                            >
                                {secondaryAction.label}
                            </Link>
                        )}
                    </motion.div>
                )}
            </div>         

            {/* Stats line */}
            {(stats.length > 0 || note) && (
                <motion.ul
                    className="m-0 flex list-none flex-wrap gap-x-[18px] gap-y-2 p-0 font-mono text-[12.5px] text-neutral-500 dark:text-neutral-400"
                    {...fade(afterHeadline + 0.16)}
                >
                    {stats.map((s) => (
                        <li key={s.label}>
                            <span className="font-semibold text-neutral-950 dark:text-neutral-50">{s.value}</span> {s.label}
                        </li>
                    ))}
                    {note && <li>{note}</li>}
                </motion.ul>
            )}
        </header>
    );
}