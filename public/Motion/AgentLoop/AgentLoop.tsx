"use client";

import { CSSProperties, ReactNode, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const Icon = ({ d, className = "w-[18px] h-[18px]" }: { d: string; className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
    >
        <path d={d} />
    </svg>
);

const icons = {
    sparkle: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z",
    plan: "M9 6h11 M9 12h11 M9 18h11 M4 6h.01 M4 12h.01 M4 18h.01",
    search: "M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14 M21 21l-4.3-4.3",
    write: "M12 20h9 M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4",
    check: "M20 6L9 17l-5-5",
    file: "M6 3h9l4 4v14H6z M14 3v5h5 M9 13h6 M9 17h6",
    play: "M7 4l13 8-13 8z",
    flask: "M9 3h6 M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3 M7 15h10",
    globe: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",
    braces: "M8 3H7a2 2 0 0 0-2 2v4l-2 3 2 3v4a2 2 0 0 0 2 2h1 M16 3h1a2 2 0 0 1 2 2v4l2 3-2 3v4a2 2 0 0 1-2 2h-1",
    database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
};

export interface AgentStep {
    id: string;
    label: string;
    description?: string; // small mono line under the label (cards only)
    icon?: ReactNode;
}

export interface AgentCore {
    title: string;
    icon?: ReactNode;
}

export interface AgentLoopRing {
    id: string;
    steps: AgentStep[];
    radius?: number; // overrides innerRadius + ringGap
    speed?: number; // seconds per lap, overrides the automatic speed
    direction?: "clockwise" | "counterclockwise"; // overrides cometDirection
    compact?: boolean; // icon tiles instead of cards (default: every ring except the outermost)
}

export const defaultCore: AgentCore = {
    title: "Research agent",
    icon: <Icon d={icons.sparkle} className="w-9 h-9" />,
};

export const defaultSteps: AgentStep[] = [
    { id: "plan", label: "Plan", description: "split the task", icon: <Icon d={icons.plan} /> },
    { id: "search", label: "Search", description: "read 3 sources", icon: <Icon d={icons.search} /> },
    { id: "write", label: "Write", description: "draft the answer", icon: <Icon d={icons.write} /> },
    { id: "verify", label: "Verify", description: "check every claim", icon: <Icon d={icons.shield} /> },
];

// Inner → outer. The outer loop is the main agent, the middle a sub-agent, the inner its tool calls.
export const defaultLoops: AgentLoopRing[] = [
    {
        id: "tools",
        steps: [
            { id: "fetch", label: "Fetch", icon: <Icon d={icons.globe} /> },
            { id: "parse", label: "Parse", icon: <Icon d={icons.braces} /> },
            { id: "cache", label: "Cache", icon: <Icon d={icons.database} /> },
        ],
    },
    {
        id: "sub-agent",
        steps: [
            { id: "read", label: "Read", icon: <Icon d={icons.file} /> },
            { id: "run", label: "Run", icon: <Icon d={icons.play} /> },
            { id: "test", label: "Test", icon: <Icon d={icons.flask} /> },
        ],
    },
    { id: "main", steps: defaultSteps },
];

export interface AgentLoopProps {
    steps?: AgentStep[];
    loops?: AgentLoopRing[];
    core?: AgentCore;
    accentColor?: string;

    // Layout
    radius?: number;
    innerRadius?: number;
    ringGap?: number;
    cardWidth?: number;
    cardHeight?: number;
    cardRadius?: number;
    tileSize?: number;

    // Track
    trackStyle?: "solid" | "dashed" | "dotted";
    trackColor?: string;
    trackWidth?: number;

    // Comet
    showComet?: boolean;
    cometColor?: string;
    loopSpeed?: number;
    innerSpeedStep?: number;
    cometLength?: number;
    cometWidth?: number;
    cometDirection?: "clockwise" | "counterclockwise";
    cometHeadSize?: number;
    cometGlow?: boolean;

    // Steps
    activeSpan?: number;
    showProgress?: boolean;
    markCompleted?: boolean;

    // Core
    coreSize?: number;
    coreGlow?: boolean;
    showStatus?: boolean;

    // Behaviour
    pauseOnHover?: boolean;
    animateIn?: boolean;
    responsive?: boolean;
    paused?: boolean;
    onStepChange?: (step: AgentStep, index: number, loopId: string) => void;
    onStepClick?: (step: AgentStep, index: number, loopId: string) => void;
}

type Hovered = { ring: number; index: number } | null;

export default function AgentLoop({
    steps = defaultSteps,
    loops,
    core = defaultCore,
    accentColor = "#f59e0b",

    radius = 230,
    innerRadius = 120,
    ringGap = 60,
    cardWidth = 192,
    cardHeight = 64,
    cardRadius = 14,
    tileSize = 40,

    trackStyle = "dashed",
    trackColor = "",
    trackWidth = 1,

    showComet = true,
    cometColor = "",
    loopSpeed = 8,
    innerSpeedStep = 0.6,
    cometLength = 70,
    cometWidth = 1.5,
    cometDirection = "clockwise",
    cometHeadSize = 8,
    cometGlow = true,

    activeSpan = 0.9,
    showProgress = true,
    markCompleted = true,

    coreSize = 88,
    coreGlow = true,
    showStatus = true,

    pauseOnHover = true,
    animateIn = true,
    responsive = true,
    paused = false,
    onStepChange,
    onStepClick,
}: AgentLoopProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const wrapRef = useRef<HTMLDivElement>(null);
    const cometRefs = useRef<(HTMLDivElement | null)[]>([]);
    const barRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const [scale, setScale] = useState(1);
    const [actives, setActives] = useState<number[]>([]);
    const [loopCount, setLoopCount] = useState(1);
    const [hovered, setHovered] = useState<Hovered>(null);

    const intro = animateIn && !reduceMotion;
    const comet = cometColor || accentColor;
    const span = Math.min(1, Math.max(0.1, activeSpan));

    // One ring (steps + radius) or several (loops), resolved into the same shape
    const rings = useMemo(() => {
        const base: AgentLoopRing[] = loops ?? [{ id: "main", steps, radius, speed: loopSpeed, compact: false }];
        const last = base.length - 1;
        return base.map((ring, i) => ({
            ...ring,
            r: ring.radius ?? (loops ? innerRadius + i * ringGap : radius),
            lap: ring.speed ?? loopSpeed * Math.pow(innerSpeedStep, last - i),
            cw: (ring.direction ?? cometDirection) === "clockwise",
            compact: ring.compact ?? i !== last,
            seg: 360 / Math.max(1, ring.steps.length),
        }));
    }, [loops, steps, radius, innerRadius, ringGap, loopSpeed, innerSpeedStep, cometDirection]);

    const outer = rings.length - 1;

    // Canvas size comes from the largest ring and what sits on it
    const extentX = Math.max(...rings.map((r) => r.r + (r.compact ? tileSize / 2 + 24 : cardWidth / 2)));
    const extentY = Math.max(...rings.map((r) => r.r + (r.compact ? tileSize / 2 + 24 : cardHeight / 2)));
    const W = Math.ceil(2 * extentX + 32);
    const H = Math.ceil(2 * extentY + 32);
    const cx = W / 2;
    const cy = H / 2;

    useIsoLayoutEffect(() => {
        if (!responsive) {
            setScale(1);
            return;
        }
        const el = wrapRef.current;
        if (!el) return;
        const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / W)));
        ro.observe(el);
        return () => ro.disconnect();
    }, [W, responsive]);

    // Follow every comet's live angle: active step, progress bar and loop count per ring
    const onStepChangeRef = useRef(onStepChange);
    onStepChangeRef.current = onStepChange;

    useEffect(() => {
        if (!showComet || reduceMotion) {
            setActives(rings.map(() => 0));
            return;
        }
        let raf = 0;
        const prev = rings.map(() => -1);
        const current = rings.map(() => -2);

        const tick = () => {
            rings.forEach((ring, ri) => {
                const el = cometRefs.current[ri];
                if (!el) return;
                const t = getComputedStyle(el).transform;
                const m = t && t !== "none" ? t.match(/matrix\(([^)]+)\)/) : null;
                let angle = 0;
                if (m) {
                    const [a, b] = m[1].split(",").map(parseFloat);
                    angle = (Math.atan2(b, a) * 180) / Math.PI;
                }
                const progress = (((ring.cw ? angle : -angle) % 360) + 360) % 360;

                if (ri === outer && prev[ri] >= 0 && progress < prev[ri] - 180) setLoopCount((l) => l + 1);
                prev[ri] = progress;

                const index = Math.min(ring.steps.length - 1, Math.floor(progress / ring.seg));
                const within = (progress - index * ring.seg) / (ring.seg * span);
                const next = within <= 1 ? index : -1;

                if (!ring.compact) {
                    ring.steps.forEach((step, si) => {
                        const bar = barRefs.current[`${ring.id}:${step.id}`];
                        if (bar) bar.style.transform = `scaleX(${si === next ? Math.min(1, within) : 0})`;
                    });
                }

                if (next !== current[ri]) {
                    current[ri] = next;
                    setActives((a) => {
                        const copy = [...a];
                        copy[ri] = next;
                        return copy;
                    });
                    if (next >= 0) onStepChangeRef.current?.(ring.steps[next], next, ring.id);
                }
            });
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [showComet, reduceMotion, rings, span, outer]);

    const running = !paused && !(pauseOnHover && hovered !== null);
    const spin = (lap: number, cw: boolean): CSSProperties =>
        !reduceMotion
            ? {
                animation: `agent-spin-${uid} ${lap}s linear infinite`,
                animationDirection: cw ? "normal" : "reverse",
                animationPlayState: running ? "running" : "paused",
            }
            : {};

    const band = Math.max(0.5, cometWidth);
    const shownActive = (ri: number) => (hovered && hovered.ring === ri ? hovered.index : actives[ri] ?? 0);
    const outerActive = shownActive(outer);
    const status = outerActive >= 0 ? rings[outer].steps[outerActive]?.label.toLowerCase() : "thinking";

    const hoverHandlers = (ri: number, si: number) => ({
        onMouseEnter: () => setHovered({ ring: ri, index: si }),
        onMouseLeave: () => setHovered(null),
        onFocus: () => setHovered({ ring: ri, index: si }),
        onBlur: () => setHovered(null),
    });

    return (
        <div className="bg-white dark:bg-[#050505] p-6 overflow-hidden transition-colors duration-300">
            <style>{`@keyframes agent-spin-${uid} { to { transform: rotate(360deg); } }`}</style>

            {/* <div ref={wrapRef} className="relative w-full" style={{ height: H * scale }}>
                <div
                    className="absolute top-0 left-1/2"
                    style={{ width: W, height: H, transform: `translateX(-50%) scale(${scale})`, transformOrigin: "top center" }}
                > */}
            <div className="w-full overflow-x-auto flex">
                <div className="relative shrink-0 mx-auto overflow-hidden" style={{ width: W, height: H }}>
                    {/* Tracks + comets */}
                    {rings.map((ring, ri) => {
                        const mask = `radial-gradient(circle, transparent ${ring.r - band - 0.5}px, #000 ${ring.r - band}px, #000 ${ring.r}px, transparent ${ring.r + 0.5}px)`;
                        const gradient = ring.cw
                            ? `conic-gradient(from ${-cometLength}deg, transparent 0deg, ${comet} ${cometLength}deg, transparent ${cometLength + 0.5}deg)`
                            : `conic-gradient(from 0deg, ${comet} 0deg, transparent ${cometLength}deg)`;
                        return (
                            <motion.div
                                key={`track-${ring.id}`}
                                className="absolute pointer-events-none"
                                style={{ left: cx - ring.r, top: cy - ring.r, width: ring.r * 2, height: ring.r * 2 }}
                                initial={intro ? { opacity: 0, scale: 0.9 } : false}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.7, delay: intro ? 0.15 + ri * 0.1 : 0, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <div
                                    className={`absolute inset-0 rounded-full ${trackColor ? "" : "border-neutral-300 dark:border-white/15"}`}
                                    style={{ borderWidth: trackWidth, borderStyle: trackStyle, ...(trackColor ? { borderColor: trackColor } : {}) }}
                                />
                                {showComet && !reduceMotion && (
                                    <>
                                        <div
                                            className="absolute inset-0 rounded-full"
                                            style={{ background: gradient, WebkitMask: mask, mask, ...spin(ring.lap, ring.cw) }}
                                        />
                                        <div
                                            ref={(el) => {
                                                cometRefs.current[ri] = el;
                                            }}
                                            className="absolute inset-0"
                                            style={spin(ring.lap, ring.cw)}
                                        >
                                            <div
                                                className="absolute rounded-full"
                                                style={{
                                                    left: ring.r - cometHeadSize / 2,
                                                    top: band / 2 - cometHeadSize / 2,
                                                    width: cometHeadSize,
                                                    height: cometHeadSize,
                                                    background: comet,
                                                    boxShadow: cometGlow ? `0 0 12px 3px ${comet}` : undefined,
                                                }}
                                            />
                                        </div>
                                    </>
                                )}
                            </motion.div>
                        );
                    })}

                    {/* Core */}
                    <motion.div
                        className="absolute flex flex-col items-center gap-3.5 pointer-events-none"
                        style={{ left: cx - 130, width: 260, top: cy - coreSize / 2 - (showStatus ? 22 : 0) }}
                        initial={intro ? { opacity: 0, scale: 0.8 } : false}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="relative" style={{ width: coreSize, height: coreSize }}>
                            {coreGlow && (
                                <div
                                    className="absolute rounded-full blur-[44px] opacity-20 dark:opacity-25"
                                    style={{ inset: -coreSize * 0.25, background: accentColor }}
                                />
                            )}
                            <div
                                className="relative flex h-full w-full items-center justify-center rounded-full text-neutral-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_0_8px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_0_8px_rgba(255,255,255,0.03)]"
                                style={{ background: accentColor }}
                            >
                                {core.icon}
                            </div>
                        </div>
                        {showStatus && (
                            <div className="flex flex-col items-center gap-1 text-center">
                                <span className="text-base font-semibold text-neutral-900 dark:text-neutral-100">{core.title}</span>
                                <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-nums" aria-live="polite">
                                    loop {String(loopCount).padStart(2, "0")} · {status}
                                </span>
                            </div>
                        )}
                    </motion.div>

                    {/* Steps */}
                    {rings.map((ring, ri) =>
                        ring.steps.map((step, si) => {
                            const a = (((ring.cw ? 1 : -1) * si * ring.seg) * Math.PI) / 180;
                            const x = cx + ring.r * Math.sin(a);
                            const y = cy - ring.r * Math.cos(a);
                            const activeIndex = shownActive(ri);
                            const isActive = activeIndex === si;
                            const done = markCompleted && hovered === null && (actives[ri] ?? -1) >= 0 && si < (actives[ri] ?? -1);
                            const isHovered = hovered?.ring === ri && hovered.index === si;
                            const delay = intro ? 0.35 + ri * 0.1 + si * 0.06 : 0;

                            if (ring.compact) {
                                return (
                                    <motion.div
                                        key={`${ring.id}-${step.id}`}
                                        className="absolute"
                                        style={{ left: x - tileSize / 2, top: y - tileSize / 2, width: tileSize, height: tileSize }}
                                        initial={intro ? { opacity: 0, scale: 0.8 } : false}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        <button
                                            type="button"
                                            aria-label={step.label}
                                            onClick={() => onStepClick?.(step, si, ring.id)}
                                            {...hoverHandlers(ri, si)}
                                            className="flex h-full w-full items-center justify-center rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] text-neutral-600 dark:text-neutral-300 focus-visible:outline-none"
                                            style={{
                                                borderColor: isActive ? accentColor : undefined,
                                                color: isActive || done ? accentColor : undefined,
                                                boxShadow: isActive ? `0 0 22px -6px ${accentColor}` : "none",
                                                transition: "border-color 250ms ease, color 250ms ease, box-shadow 250ms ease",
                                            }}
                                        >
                                            {done ? <Icon d={icons.check} /> : step.icon}
                                        </button>
                                        <span
                                            className="pointer-events-none absolute left-1/2 top-full mt-2 whitespace-nowrap rounded-md border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] px-2 py-0.5 font-mono text-[11px] text-neutral-700 dark:text-neutral-300 transition-all duration-200"
                                            style={{ opacity: isHovered ? 1 : 0, transform: `translate(-50%, ${isHovered ? 0 : -4}px)` }}
                                        >
                                            {step.label}
                                        </span>
                                    </motion.div>
                                );
                            }

                            return (
                                <motion.button
                                    key={`${ring.id}-${step.id}`}
                                    type="button"
                                    onClick={() => onStepClick?.(step, si, ring.id)}
                                    {...hoverHandlers(ri, si)}
                                    className="absolute flex items-center gap-3 overflow-hidden border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] px-3.5 text-left focus-visible:outline-none"
                                    style={{
                                        left: x - cardWidth / 2,
                                        top: y - cardHeight / 2,
                                        width: cardWidth,
                                        height: cardHeight,
                                        borderRadius: cardRadius,
                                        borderColor: isActive ? accentColor : undefined,
                                        boxShadow: isActive ? `0 0 0 4px rgba(127,127,127,0.06), 0 0 28px -6px ${accentColor}` : "none",
                                        transition: "border-color 300ms ease, box-shadow 300ms ease",
                                    }}
                                    initial={intro ? { opacity: 0, y: y < cy ? -8 : 8 } : false}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <span
                                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-300"
                                        style={{ color: isActive || done ? accentColor : undefined, transition: "color 300ms ease" }}
                                    >
                                        {done ? <Icon d={icons.check} /> : step.icon}
                                    </span>
                                    <span className="flex min-w-0 flex-col gap-0.5">
                                        <span className="text-[15px] font-semibold text-neutral-900 dark:text-neutral-100">{step.label}</span>
                                        {step.description && (
                                            <span className="truncate font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                                                {step.description}
                                            </span>
                                        )}
                                    </span>

                                    {showProgress && (
                                        <div
                                            ref={(el) => {
                                                barRefs.current[`${ring.id}:${step.id}`] = el;
                                            }}
                                            className="absolute bottom-0 left-0 h-[2px] w-full origin-left"
                                            style={{ background: accentColor, transform: "scaleX(0)" }}
                                        />
                                    )}
                                </motion.button>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}