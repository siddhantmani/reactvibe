"use client";

import { CSSProperties, ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface CtaAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

const Arrow = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
        <path d="M5 12h14 M13 6l6 6-6 6" />
    </svg>
);

export interface BeamProps {
    badge?: string; // small pill above the title, "" to hide
    title?: ReactNode;
    description?: ReactNode;
    accentColor?: string; // beam, badge dot, glow and focus ring

    // Actions
    primaryAction?: CtaAction | null;
    secondaryAction?: CtaAction | null;
    showArrow?: boolean;

    // Beam
    beamSpeed?: number; // seconds per lap around the border
    beamLength?: number; // share of the border the beam covers, in % (5–50)
    beamColors?: string[]; // colours from the tail to the tip; [] uses the accent with a bright tip
    borderWidth?: number; // px
    speedUpOnHover?: boolean; // the beam races when the card is hovered
    showGlow?: boolean; // soft accent glow at the top of the card

    // Layout
    maxWidth?: number;
    radius?: number;
    animate?: boolean;
}

export default function Beam({
    badge = "New in v2.0",
    title = "Ship your next idea this weekend",
    description = "Copy a component, paste it in, and it already moves. Spend your time on the product, not the animations.",
    accentColor = "#8b5cf6",

    primaryAction = { label: "Start building", href: "#" },
    secondaryAction = { label: "Read the docs", href: "#" },
    showArrow = true,

    beamSpeed = 5,
    beamLength = 18,
    beamColors = [],
    borderWidth = 1,
    speedUpOnHover = true,
    showGlow = true,

    maxWidth = 880,
    radius = 24,
    animate = true,
}: BeamProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [hovered, setHovered] = useState(false);

    const length = Math.min(50, Math.max(5, beamLength));

    // measure the card so the beam follows its real border, at any size 
    const frameRef = useRef<HTMLDivElement>(null);
    const [size, setSize] = useState({ w: 0, h: 0 });
    useIsoLayoutEffect(() => {
        const el = frameRef.current;
        if (!el) return;
        // offsetWidth/offsetHeight are the real layout size. getBoundingClientRect would include any
        // CSS scale on a parent (like a scaled-down preview) or the entrance scale, and shrink the border.
        const measure = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    /* move the beam: a head position (0–100 % of the border) advanced every frame.
       Speed eases toward its target, so hovering speeds it up smoothly with no jump. */
    // One layer per colour, tail first. Each layer is shorter than the one before and they all end
    // at the same leading point, so together they read as one beam fading from tail to tip.
    const colors = beamColors.length
        ? beamColors
        : [`color-mix(in srgb, ${accentColor} 35%, transparent)`, accentColor, "var(--beam-tip)"];
    const layerLengths = colors.map((_, i) => Math.max(1.2, (length * (colors.length - i)) / colors.length));
    const layerRefs = useRef<(SVGRectElement | null)[]>([]);
    const hoverRef = useRef(false);
    hoverRef.current = hovered;
    useEffect(() => {
        let head = 0;
        let factor = 1;
        let last = performance.now();
        let raf = 0;
        // Read the refs on every frame: the SVG only appears once the card has been measured,
        // so the elements don't exist yet when this effect first runs.
        const place = () =>
            layerLengths.forEach((len, i) =>
                layerRefs.current[i]?.setAttribute("stroke-dashoffset", String(-(((head - len) % 100) + 100) % 100))
            );
        if (!motionOn) {
            head = 30;
            place();
            return;
        }
        const tick = (now: number) => {
            const dt = (now - last) / 1000;
            last = now;
            const target = speedUpOnHover && hoverRef.current ? 2.5 : 1;
            factor += (target - factor) * Math.min(1, dt * 4);
            head = (head + (100 / beamSpeed) * factor * dt) % 100;
            place();
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [motionOn, beamSpeed, speedUpOnHover, size.w > 0, layerLengths.join(",")]);

    const bw = borderWidth;
    const rx = Math.max(0, Math.min(radius - bw / 2, size.h / 2 - bw / 2, size.w / 2 - bw / 2));
    const rect = { x: bw / 2, y: bw / 2, width: Math.max(0, size.w - bw), height: Math.max(0, size.h - bw), rx, ry: rx };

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
    const renderAction = (a: CtaAction, primary: boolean) => (
        <a
            key={a.label}
            href={a.href ?? "#"}
            onClick={(e) => {
                if (!a.href) e.preventDefault();
                a.onClick?.();
            }}
            className={`group inline-flex h-12 items-center gap-2 rounded-xl px-5 text-[15px] no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0a0a0b] ${primary
                ? "font-semibold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
                : "font-medium border border-neutral-300 text-neutral-900 hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-100 dark:hover:bg-white/[0.06]"
                }`}
            style={ring}
        >
            {a.label}
            {primary && showArrow && <Arrow />}
        </a>
    );

    return (
        <section className="beam-cta flex w-full justify-center px-4 py-16 sm:px-6">
            <style>{`
                .beam-${uid} { --beam-tip: color-mix(in srgb, ${accentColor} 55%, #000); --beam-card: #ffffff; --beam-glow: color-mix(in srgb, ${accentColor} 10%, #ffffff); }
                .dark .beam-${uid} { --beam-tip: #ffffff; --beam-card: #0a0a0b; --beam-glow: color-mix(in srgb, ${accentColor} 18%, #0a0a0b); }
            `}</style>

            <motion.div
                ref={frameRef}
                className={`beam-${uid} relative w-full`}
                style={{ maxWidth, borderRadius: radius, padding: borderWidth }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                initial={motionOn ? { opacity: 0, scale: 0.97, filter: "blur(4px)" } : false}
                whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
                {/* The border and the beam, drawn as an SVG outline of the card's real shape */}
                {size.w > 0 && (
                    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-visible" width={size.w} height={size.h}>
                        <rect {...rect} fill="none" strokeWidth={bw} className="stroke-neutral-200 dark:stroke-white/10" />
                        {colors.map((color, i) => {
                            const len = layerLengths[i];
                            const isTip = i === colors.length - 1;
                            return (
                                <rect
                                    key={i}
                                    ref={(el) => {
                                        layerRefs.current[i] = el;
                                    }}
                                    {...rect}
                                    fill="none"
                                    pathLength={100}
                                    strokeWidth={isTip ? bw + 0.5 : bw}
                                    strokeLinecap="round"
                                    strokeDasharray={`${len} ${100 - len}`}
                                    style={{
                                        stroke: color,
                                        // the front half of the layers glow
                                        filter: i >= colors.length / 2 ? `drop-shadow(0 0 ${isTip ? 6 : 4}px ${color})` : undefined,
                                    }}
                                />
                            );
                        })}
                    </svg>
                )}

                {/* The card */}
                <div
                    className="relative flex flex-col items-center gap-5 px-6 py-14 text-center text-neutral-900 sm:px-10 sm:py-16 dark:text-neutral-100"
                    style={{
                        borderRadius: Math.max(0, radius - borderWidth),
                        background: showGlow
                            ? "radial-gradient(ellipse 60% 80% at 50% 0%, var(--beam-glow), var(--beam-card) 70%)"
                            : "var(--beam-card)",
                    }}
                >
                    {badge && (
                        <motion.span
                            className="inline-flex h-7 items-center gap-2 rounded-full border border-neutral-200 px-3 text-xs text-neutral-700 dark:border-white/[0.14] dark:text-neutral-300"
                            {...fade(0.15)}
                        >
                            <span className="h-1.5 w-1.5 rounded-full" style={{ background: accentColor }} />
                            {badge}
                        </motion.span>
                    )}

                    <motion.h2 className="m-0 max-w-[14ch] text-[clamp(32px,6vw,48px)] font-bold leading-[1.05] tracking-[-0.03em]" {...fade(0.25)}>
                        {title}
                    </motion.h2>

                    {description && (
                        <motion.p className="m-0 max-w-[34rem] text-base leading-relaxed text-neutral-600 sm:text-[17px] dark:text-neutral-400" {...fade(0.35)}>
                            {description}
                        </motion.p>
                    )}

                    {(primaryAction || secondaryAction) && (
                        <motion.div className="mt-2 flex flex-wrap justify-center gap-2.5" {...fade(0.45)}>
                            {primaryAction && renderAction(primaryAction, true)}
                            {secondaryAction && renderAction(secondaryAction, false)}
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </section>
    );
}