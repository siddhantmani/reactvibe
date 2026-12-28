"use client";

import { CSSProperties, ReactNode, useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface RadarBlip {
    angle: number; // 0–360, clockwise from the top; the blip flashes when the beam passes here
    distance: number; // 0–1, from the centre to the edge
    size?: number; // px
}

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

// Where the "found something?" blips appear on the radar
export const defaultBlips: RadarBlip[] = [
    { angle: 60, distance: 0.62, size: 8 },
    { angle: 220, distance: 0.48, size: 6 },
    { angle: 310, distance: 0.78, size: 5 },
];

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

export interface NotFoundRadarProps {
    code?: string; // the number shown, e.g. "404"
    radarIndex?: number; // which character the radar replaces (default: the middle one)
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string;

    // Actions
    primaryAction?: StatusAction | null;
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Radar
    sweepSpeed?: number;
    blips?: RadarBlip[];
    showRings?: boolean;

    // Page
    showGrid?: boolean;
    minHeight?: string;
    animate?: boolean;
    preview?: boolean; // compact version for previews and cards
}

export default function NotFoundRadar({
    code = "404",
    radarIndex,
    eyebrow = "ERROR 404",
    title = "Page not found",
    description = "The page you’re looking for doesn’t exist or has moved. Check the address, or head back home.",
    accentColor = "#8b5cf6",

    primaryAction = { label: "Back to home", href: "/" },
    secondaryAction = { label: "Search docs", href: "/docs" },
    links = defaultLinks,

    sweepSpeed = 3,
    blips = defaultBlips,
    showRings = true,

    showGrid = true,
    minHeight = "100dvh",
    animate = true,
    preview = false,
}: NotFoundRadarProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;

    const chars = code.split("");
    const radarAt = radarIndex ?? Math.floor(chars.length / 2);

    // Sizes scale with the screen, and shrink further in previews
    const digitSize = preview ? "clamp(56px, 13vw, 96px)" : "clamp(88px, 22vw, 168px)";
    const radarSize = preview ? "clamp(52px, 12vw, 86px)" : "clamp(80px, 20vw, 150px)";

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

    const fade = (delay: number) =>
        motionOn
            ? { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const } }
            : {};

    return (
        <section
            className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100 ${preview ? "gap-5 py-8" : "gap-8 py-16"
                }`}
            style={{ minHeight: preview ? "100%" : minHeight, ["--accent" as string]: accentColor } as CSSProperties}
        >
            <style>{`
                @keyframes nf-spin-${uid} { to { transform: rotate(360deg); } }
                @keyframes nf-blip-${uid} {
                    0%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.4); }
                    6% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    30% { opacity: 0; transform: translate(-50%, -50%) scale(1.8); }
                }
                .nf-digit-${uid} { -webkit-text-stroke: 1.5px #d4d4d8; }
                .dark .nf-digit-${uid} { -webkit-text-stroke-color: #3f3f46; }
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

            {/* Code with the radar in place of one character */}
            <motion.div className="relative flex items-center" aria-hidden="true" {...fade(0)}>
                {chars.map((ch, i) =>
                    i === radarAt ? (
                        <div key={i} className="relative mx-[0.4vw] shrink-0" style={{ width: radarSize, height: radarSize }}>
                            {/* Rings */}
                            <div className="absolute inset-0 rounded-full border-[1.5px] border-neutral-300 dark:border-neutral-700" />
                            {showRings && (
                                <>
                                    <div className="absolute inset-[16.6%] rounded-full border border-dashed border-black/10 dark:border-white/[0.12]" />
                                    <div className="absolute inset-[33.3%] rounded-full border border-dashed border-black/10 dark:border-white/[0.12]" />
                                </>
                            )}

                            {/* Sweep: a fading cone with a bright leading edge */}
                            {motionOn && (
                                <div className="absolute inset-0" style={{ animation: `nf-spin-${uid} ${sweepSpeed}s linear infinite` }}>
                                    <div
                                        className="absolute inset-0 rounded-full opacity-45"
                                        style={{ background: `conic-gradient(from 0deg, transparent 0deg, transparent 290deg, ${accentColor} 360deg)` }}
                                    />
                                    <div className="absolute left-1/2 top-0 h-1/2 w-[2px] -translate-x-1/2" style={{ background: accentColor }} />
                                </div>
                            )}

                            {/* Blips flash exactly when the beam passes them */}
                            {motionOn &&
                                blips.map((b, bi) => {
                                    const rad = ((b.angle - 90) * Math.PI) / 180;
                                    const d = Math.min(1, Math.max(0, b.distance)) * 50;
                                    const size = b.size ?? 6;
                                    return (
                                        <span
                                            key={bi}
                                            className="absolute rounded-full"
                                            style={{
                                                left: `${50 + d * Math.cos(rad)}%`,
                                                top: `${50 + d * Math.sin(rad)}%`,
                                                width: size,
                                                height: size,
                                                background: accentColor,
                                                opacity: 0,
                                                animation: `nf-blip-${uid} ${sweepSpeed}s ease-out infinite`,
                                                animationDelay: `${(((b.angle % 360) + 360) % 360 / 360) * sweepSpeed}s`,
                                            }}
                                        />
                                    );
                                })}

                            {/* Centre */}
                            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-900 dark:bg-neutral-100" />
                        </div>
                    ) : (
                        <span
                            key={i}
                            className={`nf-digit-${uid} font-bold leading-none tracking-[-0.04em] text-transparent`}
                            style={{ fontSize: digitSize }}
                        >
                            {ch}
                        </span>
                    )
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