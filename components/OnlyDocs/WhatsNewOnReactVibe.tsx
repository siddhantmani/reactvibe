"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "@/components/HoverPrefetchLink";

// Types and default values

export interface WhatsNewItem {
    title: string;
    description: string;
    category: string; // small mono text on the right, e.g. "Text"
    href: string;
    badge?: string; // e.g. "New", "" to hide
}

export const defaultItems: WhatsNewItem[] = [
    { title: "Backgrounds", description: "Flow Field, Dot Wave, Satin, Filaments, Particle Drape, Wrap Burst and more.", category: "", href: "#", badge: "11 New" },
    { title: "Motion", description: "Network Globe, Orbit, Cascade, Relay, Edge Rotues, and more.", category: "", href: "#", badge: "9 New" },
    { title: "Blocks", description: "Limelight, Drift, Broken Path, Not Found Radar, Glitch, Search and more.", category: "", href: "#", badge: "26 New" },
    { title: "Dashboard UI", description: "Plan Status, Server Health, Live Visitors, Storage Usage, Uptime Monitors, Goal Ring and  more.", category: "", href: "#", badge: "14 New" },
    { title: "Text animations", description: "Flip, Outline Fill, Lantern, Meld, Mask Rise, Odometer and more.", category: "", href: "#", badge: "13 New" },
];

export interface WhatsNewOnReactVibeProps {
    id?: string;
    label?: string; // the small mono heading on the left
    items?: WhatsNewItem[];
    animate?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const SMOOTH = "cubic-bezier(.22,1,.36,1)";

// Component

export default function WhatsNewOnReactVibe({
    id = "whats-new",
    label = "03 — What's new",
    items = defaultItems,
    animate = true,
}: WhatsNewOnReactVibeProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [hi, setHi] = useState(-1);

    // Each part fades up and sharpens from a soft blur when it scrolls into view
    const fade = (delay: number) =>
        motionOn
            ? {
                initial: { opacity: 0, y: 12, filter: "blur(4px)" },
                whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 0.8, delay, ease: EASE },
            }
            : {};

    // Hairlines draw themselves in from the left
    const draw = (delay: number) =>
        motionOn
            ? {
                initial: { scaleX: 0 },
                whileInView: { scaleX: 1 },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] as const },
            }
            : {};

    return (
        <section id={id} className="grid scroll-mt-24 gap-x-10 gap-y-6 text-neutral-950 md:grid-cols-[220px_minmax(0,1fr)] dark:text-neutral-50">
            <motion.h2 className="m-0 font-mono text-[13px] font-medium text-neutral-500 dark:text-neutral-400" {...fade(0)}>
                {label}
            </motion.h2>

            <ul className="relative m-0 flex min-w-0 list-none flex-col p-0" onMouseLeave={() => setHi(-1)}>
                <motion.span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-neutral-200 dark:bg-white/10" {...draw(0.04)} />
                {items.map((item, i) => {
                    const on = hi === i;
                    return (
                        <li key={`${item.title}-${i}`} className="relative" style={{ opacity: hi < 0 || on ? 1 : 0.45, transition: "opacity .35s ease" }}>
                            <Link
                                href={item.href}
                                onMouseEnter={() => setHi(i)}
                                onFocus={() => setHi(i)}
                                onBlur={() => setHi(-1)}
                                className="relative flex items-center gap-4 px-3.5 py-5 no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-500"
                            >
                                {/* Background wipes in from the left */}
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-x-0 bottom-0 top-px origin-left bg-black/[0.035] dark:bg-white/[0.035]"
                                    style={{ transform: `scaleX(${on ? 1 : 0})`, transition: reduceMotion ? "none" : `transform .6s ${SMOOTH}` }}
                                />

                                <motion.span className="relative min-w-0 flex-1" {...fade(0.12 + i * 0.08)}>
                                    <span
                                        className="flex min-w-0 flex-col gap-1"
                                        style={{ transform: `translateX(${on ? 8 : 0}px)`, transition: reduceMotion ? "none" : `transform .5s ${SMOOTH}` }}
                                    >
                                        <span className="flex flex-wrap items-center gap-2.5">
                                            <span className="text-[17px] font-semibold tracking-[-0.015em]">{item.title}</span>
                                            {item.badge && (
                                                <span className="inline-flex h-5 items-center rounded-full border border-neutral-300 px-2 text-[11px] font-semibold dark:border-white/15">
                                                    {item.badge}
                                                </span>
                                            )}
                                        </span>
                                        <span className="text-sm text-neutral-600 dark:text-neutral-400">{item.description}</span>
                                    </span>
                                </motion.span>

                                <motion.span className="relative flex flex-none items-center gap-3.5" {...fade(0.12 + i * 0.08)}>
                                    <span className="hidden font-mono text-xs text-neutral-500 sm:inline dark:text-neutral-400">{item.category}</span>
                                    <svg
                                        width="15"
                                        height="15"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        aria-hidden="true"
                                        className={on ? "text-neutral-950 dark:text-neutral-50" : "text-neutral-400 dark:text-neutral-500"}
                                        style={{
                                            transform: on ? "translateX(2px) rotate(-45deg)" : "none",
                                            transition: reduceMotion ? "none" : `transform .45s ${SMOOTH}, color .3s ease`,
                                        }}
                                    >
                                        <path d="M5 12h14M13 6l6 6-6 6" />
                                    </svg>
                                </motion.span>
                            </Link>

                            {/* Hairline under each row draws in from the left */}
                            <motion.span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left bg-neutral-200 dark:bg-white/10" {...draw(0.06 + i * 0.08)} />
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}