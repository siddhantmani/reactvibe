"use client";

import { CSSProperties, ReactNode, useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export interface DustParticle {
    x: number; // 0–100, % across the eclipse area
    bottom: number; // 0–100, % up from the bottom where it starts
    size: number; // px
    duration: number; // seconds to drift up and fade
    delay: number; // seconds before it first appears
}

// The golden specks that drift up through the light
export const defaultDust: DustParticle[] = [
    { x: 12, bottom: 12, size: 2, duration: 9, delay: 0 },
    { x: 26, bottom: 3, size: 1.5, duration: 11, delay: 2.5 },
    { x: 44, bottom: 9, size: 2, duration: 10, delay: 5 },
    { x: 62, bottom: 0, size: 1.5, duration: 12, delay: 1.2 },
    { x: 76, bottom: 15, size: 2, duration: 9.5, delay: 3.8 },
    { x: 88, bottom: 6, size: 1.5, duration: 11, delay: 6.2 },
    { x: 35, bottom: 18, size: 1.5, duration: 10.5, delay: 7.4 },
    { x: 70, bottom: 4, size: 2, duration: 12.5, delay: 8.6 },
];

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

export interface DriftProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string;

    // Actions
    primaryAction?: StatusAction | null;
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Eclipse
    eclipseSize?: number;
    rimSpeed?: number;
    showGlow?: boolean;
    showHorizon?: boolean;
    dust?: DustParticle[];

    // Page
    showGrid?: boolean;
    minHeight?: string | number; // the section is at least this tall (grows if the content needs more)
    height?: string | number; // fixed height; use this to make it shorter than its content
    animate?: boolean;
    preview?: boolean;
}

export default function Drift({
    code = "404",
    eyebrow = "ERROR 404",
    title = "This page drifted out of orbit",
    description = "It may have moved, been renamed, or never existed. Let’s get you back on course.",
    accentColor = "#f4b860",

    primaryAction = { label: "Back to home", href: "/" },
    secondaryAction = { label: "Browse docs", href: "/docs" },
    links = defaultLinks,

    eclipseSize = 244,
    rimSpeed = 14,
    showGlow = true,
    showHorizon = true,
    dust = defaultDust,

    showGrid = false,
    minHeight = "100dvh",
    height,
    animate = true,
    preview = false,
}: DriftProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;

    // The eclipse scales down on small screens and in previews
    const size = preview ? `min(${Math.round(eclipseSize * 0.62)}px, 40vw)` : `min(${eclipseSize}px, 62vw)`;

    // Each part fades up and sharpens from a soft blur when it scrolls into view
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

    // The thin bright rim: a ring cut out of a conic gradient
    const ringMask = "radial-gradient(circle closest-side, transparent calc(100% - 3px), #000 calc(100% - 2.5px), #000 calc(100% - 0.5px), transparent 100%)";

    return (
        <section
            className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100 ${preview ? "gap-5 py-8" : "gap-8 py-16"
                }`}
            style={height !== undefined ? { height, minHeight: 0 } : { minHeight: preview ? "100%" : minHeight }}
        >
            <style>{`
                @keyframes drift-spin-${uid} { to { transform: rotate(360deg); } }
                @keyframes drift-breathe-${uid} { 0%, 100% { opacity: 0.16; transform: scale(0.96); } 50% { opacity: 0.28; transform: scale(1.04); } }
                @keyframes drift-rise-${uid} {
                    0% { transform: translateY(0); opacity: 0; }
                    15% { opacity: 0.7; }
                    85% { opacity: 0.5; }
                    100% { transform: translateY(-240px); opacity: 0; }
                }
            `}</style>

            {/* Optional dot grid */}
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

            {/* Eclipse */}
            <motion.div
                aria-hidden="true"
                className="relative flex items-center justify-center"
                style={{ width: `calc(${size} * 1.4)`, height: `calc(${size} * 1.23)` }}
                {...fade(0)}
            >
                {/* Breathing glow behind */}
                {showGlow && (
                    <div
                        className="absolute left-1/2 top-1/2 rounded-full blur-[30px]"
                        style={{
                            width: `calc(${size} * 1.72)`,
                            height: `calc(${size} * 1.72)`,
                            transform: "translate(-50%, -50%)",
                            background: `radial-gradient(circle, ${accentColor} 0%, transparent 58%)`,
                            opacity: 0.22,
                            animation: motionOn ? `drift-breathe-${uid} 6s ease-in-out infinite` : undefined,
                        }}
                    />
                )}

                {/* Faint outer ring */}
                <div
                    className="absolute rounded-full border border-black/[0.06] dark:border-white/[0.06]"
                    style={{ width: `calc(${size} * 1.033)`, height: `calc(${size} * 1.033)` }}
                />

                {/* Rim light travelling around the edge */}
                <div
                    className="absolute rounded-full"
                    style={{
                        width: size,
                        height: size,
                        background: `conic-gradient(from 0deg, transparent 0deg, transparent 150deg, ${accentColor} 230deg, #fff7e6 285deg, ${accentColor} 320deg, transparent 360deg)`,
                        WebkitMask: ringMask,
                        mask: ringMask,
                        filter: `drop-shadow(0 0 6px ${accentColor})`,
                        animation: motionOn ? `drift-spin-${uid} ${rimSpeed}s linear infinite` : undefined,
                    }}
                />

                {/* The dark disc */}
                <div
                    className="absolute rounded-full"
                    style={{
                        width: `calc(${size} * 0.975)`,
                        height: `calc(${size} * 0.975)`,
                        background: "radial-gradient(circle at 50% 30%, #131313 0%, #050505 70%)",
                        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
                    }}
                />

                {/* The code, in a silver gradient */}
                <span
                    className="relative font-semibold leading-none tracking-[-0.04em] text-transparent"
                    style={{
                        fontSize: `calc(${size} * 0.3)`,
                        background: "linear-gradient(180deg, #f4f4f5 0%, #52525b 100%)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                    }}
                >
                    {code}
                </span>

                {/* Dust drifting up */}
                {motionOn && dust.length > 0 && (
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        {dust.map((p, i) => (
                            <span
                                key={i}
                                className="absolute rounded-full"
                                style={{
                                    left: `${p.x}%`,
                                    bottom: `${p.bottom}%`,
                                    width: p.size,
                                    height: p.size,
                                    background: accentColor,
                                    opacity: 0,
                                    animation: `drift-rise-${uid} ${p.duration}s linear infinite`,
                                    animationDelay: `${p.delay}s`,
                                }}
                            />
                        ))}
                    </div>
                )}

                {/* Horizon */}
                {showHorizon && (
                    <>
                        <div
                            className="absolute -left-[18%] -right-[18%] bottom-[2%] h-px opacity-60"
                            style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }}
                        />
                        <div
                            className="absolute inset-x-[6%] -bottom-[2%] h-6 opacity-25 blur-[8px]"
                            style={{ background: `radial-gradient(ellipse at 50% 0%, ${accentColor}, transparent 70%)` }}
                        />
                    </>
                )}
            </motion.div>

            {/* Text */}
            <motion.div className="relative flex max-w-[30rem] flex-col items-center gap-3.5 text-center" {...fade(0.1)}>
                {eyebrow && (
                    <span className="font-mono text-xs tracking-[0.08em] text-amber-700 dark:text-[var(--drift-accent)]" style={{ ["--drift-accent" as string]: accentColor }}>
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