"use client";

import { CSSProperties, ReactNode, useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface CtaAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export interface HorizonFlame {
    color: string;
    x: number; // px from the centre of the planet (negative = left)
    width: number; // px
    style: 1 | 2 | 3; // three slightly different flicker motions
    duration: number; // seconds per flicker
    delay: number; // seconds
}

export interface HorizonStar {
    x: number; // 0–100, % across
    y: number; // 0–100, % down
    duration: number; // seconds per twinkle
    delay: number;
}

// The coloured fog rising off the planet's rim, like flames
export const defaultFlames: HorizonFlame[] = [
    { color: "#8b5cf6", x: -560, width: 260, style: 1, duration: 3.2, delay: 0 },
    { color: "#a855f7", x: -420, width: 180, style: 3, duration: 2.4, delay: 0.9 },
    { color: "#ec4899", x: -300, width: 220, style: 2, duration: 2.6, delay: 0.4 },
    { color: "#3b82f6", x: -60, width: 280, style: 3, duration: 3.6, delay: 0.2 },
    { color: "#f59e0b", x: 200, width: 200, style: 1, duration: 2.8, delay: 0.7 },
    { color: "#f43f5e", x: 320, width: 170, style: 1, duration: 3, delay: 0.5 },
    { color: "#22d3ee", x: 420, width: 240, style: 2, duration: 3.4, delay: 0.1 },
];

export const defaultStars: HorizonStar[] = [
    { x: 12, y: 18, duration: 3, delay: 0 },
    { x: 28, y: 8, duration: 2.4, delay: 0.8 },
    { x: 44, y: 22, duration: 3.4, delay: 1.3 },
    { x: 66, y: 12, duration: 2.8, delay: 0.4 },
    { x: 82, y: 26, duration: 3.1, delay: 1.7 },
    { x: 90, y: 10, duration: 2.6, delay: 0.9 },
    { x: 20, y: 34, duration: 3.6, delay: 2.1 },
    { x: 72, y: 36, duration: 2.2, delay: 0.2 },
];

const Arrow = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
        <path d="M5 12h14 M13 6l6 6-6 6" />
    </svg>
);

export interface HorizonProps {
    title?: ReactNode;
    description?: ReactNode;
    accentColor?: string; // rim glow and focus ring

    // Actions
    primaryAction?: CtaAction | null;
    secondaryAction?: CtaAction | null;
    showArrow?: boolean;

    // Planet & fire
    planetWidth?: number; // px
    rimVisible?: number; // px of the planet showing above the bottom edge
    flames?: HorizonFlame[];
    flameBlur?: number; // px, softness of the fog
    stars?: HorizonStar[];
    riseDuration?: number; // seconds for the planet to rise into place

    // Layout
    minHeight?: number;
    animate?: boolean;
}

export default function Horizon({
    title = "Your next launch starts here",
    description = "Motion-first components that make a landing page feel finished on day one.",
    accentColor = "#a855f7",

    primaryAction = { label: "Get started", href: "#" },
    secondaryAction = { label: "See examples", href: "#" },
    showArrow = true,

    planetWidth = 1400,
    rimVisible = 140,
    flames = defaultFlames,
    flameBlur = 28,
    stars = defaultStars,
    riseDuration = 1.8,

    minHeight = 600,
    animate = true,
}: HorizonProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;

    const planetHeight = planetWidth * 0.64;
    const textStart = motionOn ? riseDuration * 0.5 : 0; // text appears once the planet is mostly up

    // Each part fades up and sharpens from a soft blur when it scrolls into view
    const fade = (delay: number) =>
        motionOn
            ? {
                initial: { opacity: 0, y: 12, filter: "blur(4px)" },
                whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                viewport: { once: true },
                transition: { duration: 0.7, delay: textStart + delay, ease: [0.22, 1, 0.36, 1] as const },
            }
            : {};

    const ring = { "--tw-ring-color": accentColor } as CSSProperties;
    const renderAction = (a: CtaAction, primary: boolean) => (
        <a
            key={a.label}
            href={a.href ?? "#"}
            onClick={(e) => {
                if (!a.href) e.preventDefault();
                a.onClick?.();
            }}
            className={`group inline-flex h-12 items-center gap-2 rounded-xl px-5 text-[15px] no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050505] ${primary
                ? "font-semibold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
                : "font-medium border border-neutral-300 bg-white/60 text-neutral-900 backdrop-blur hover:bg-white dark:border-white/15 dark:bg-transparent dark:text-neutral-100 dark:hover:bg-white/[0.06]"
                }`}
            style={ring}
        >
            {a.label}
            {primary && showArrow && <Arrow />}
        </a>
    );

    return (
        <section
            className={`horizon-${uid} relative flex w-full items-center justify-center overflow-hidden px-6 py-16 text-neutral-900 transition-colors duration-300 dark:text-neutral-100`}
            style={{ minHeight }}
        >
            <style>{`
                @keyframes horizon-twinkle-${uid} { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
                @keyframes horizon-flame1-${uid} { 0%, 100% { transform: translateY(0) scaleY(1); opacity: 0.75; } 50% { transform: translateY(-34px) scaleY(1.35); opacity: 1; } }
                @keyframes horizon-flame2-${uid} { 0%, 100% { transform: translateY(-10px) scaleY(1.2); opacity: 0.9; } 50% { transform: translateY(12px) scaleY(0.85); opacity: 0.6; } }
                @keyframes horizon-flame3-${uid} { 0%, 100% { transform: translateY(6px) scaleX(1); opacity: 0.7; } 50% { transform: translateY(-26px) scaleX(1.15); opacity: 1; } }
                .horizon-${uid} { background: #ffffff; --h-planet: radial-gradient(ellipse at 50% 0%, #f4f4f5 0%, #ffffff 60%); --h-rim: rgba(0,0,0,0.18); --h-star: #a1a1aa; --h-flame-blend: normal; --h-flame-opacity: 0.55; }
                .dark .horizon-${uid} { background: #050505; --h-planet: radial-gradient(ellipse at 50% 0%, #121019 0%, #050505 60%); --h-rim: rgba(255,255,255,0.65); --h-star: #ffffff; --h-flame-blend: screen; --h-flame-opacity: 1; }
            `}</style>

            {/* Twinkling stars */}
            {stars.length > 0 && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                    {stars.map((s, i) => (
                        <span
                            key={i}
                            className="absolute h-0.5 w-0.5 rounded-full"
                            style={{
                                left: `${s.x}%`,
                                top: `${s.y}%`,
                                background: "var(--h-star)",
                                opacity: motionOn ? undefined : 0.5,
                                animation: motionOn ? `horizon-twinkle-${uid} ${s.duration}s ease-in-out infinite` : undefined,
                                animationDelay: `${s.delay}s`,
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Planet and fire, rising from the bottom when the section comes into view */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                initial={motionOn ? { y: 260, opacity: 0 } : false}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: riseDuration, ease: [0.22, 1, 0.36, 1] }}
            >
                {/* Fog flames along the rim */}
                <div className="absolute left-1/2" style={{ bottom: rimVisible - 240, width: 0, height: 300 }}>
                    {flames.map((f, i) => (
                        <span
                            key={i}
                            className="absolute rounded-full"
                            style={{
                                left: f.x,
                                bottom: 120,
                                width: f.width,
                                height: 160,
                                background: `radial-gradient(ellipse at 50% 70%, ${f.color}, transparent 70%)`,
                                filter: `blur(${flameBlur}px)`,
                                mixBlendMode: "var(--h-flame-blend)" as CSSProperties["mixBlendMode"],
                                opacity: "var(--h-flame-opacity)",
                                transformOrigin: "50% 100%",
                                animation: motionOn ? `horizon-flame${f.style}-${uid} ${f.duration}s ease-in-out infinite` : undefined,
                                animationDelay: `${f.delay}s`,
                            }}
                        />
                    ))}
                </div>

                {/* The planet with its bright rim */}
                <div
                    className="absolute left-1/2 rounded-[50%]"
                    style={{
                        width: planetWidth,
                        height: planetHeight,
                        marginLeft: -planetWidth / 2,
                        bottom: rimVisible - planetHeight,
                        background: "var(--h-planet)",
                        boxShadow: `0 -2px 0 0 var(--h-rim), 0 -20px 80px -20px ${accentColor}`,
                    }}
                />
            </motion.div>

            {/* Text */}
            <div className="relative -mt-16 flex max-w-[40rem] flex-col items-center gap-5 text-center">
                <motion.h2 className="m-0 text-[clamp(34px,6.5vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]" {...fade(0)}>
                    {title}
                </motion.h2>
                {description && (
                    <motion.p className="m-0 text-base leading-relaxed text-neutral-600 sm:text-[17px] dark:text-neutral-400" {...fade(0.15)}>
                        {description}
                    </motion.p>
                )}
                {(primaryAction || secondaryAction) && (
                    <motion.div className="flex flex-wrap justify-center gap-2.5" {...fade(0.3)}>
                        {primaryAction && renderAction(primaryAction, true)}
                        {secondaryAction && renderAction(secondaryAction, false)}
                    </motion.div>
                )}
            </div>
        </section>
    );
}