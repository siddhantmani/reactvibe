"use client";

import { CSSProperties, ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const Icon = ({ d, className = "w-5 h-5" }: { d: string; className?: string }) => (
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
    stack: "M12 2l9 5-9 5-9-5z M3 12l9 5 9-5 M3 17l9 5 9-5",
    mail: "M3 5h18v14H3z M3 7l9 6 9-6",
    chat: "M21 12a8 8 0 0 1-11.8 7L3 21l2-6.2A8 8 0 1 1 21 12z",
    calendar: "M4 5h16v16H4z M4 10h16 M9 3v4 M15 3v4",
    database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
    code: "M8 6l-6 6 6 6 M16 6l6 6-6 6",
    cloud: "M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z",
    card: "M3 6h18v12H3z M3 10h18 M7 15h3",
    doc: "M6 3h9l4 4v14H6z M14 3v5h5 M9 13h6 M9 17h6",
    git: "M6 3v12 M18 9a3 3 0 1 0 0-.01 M6 21a3 3 0 1 0 0-.01 M18 9a9 9 0 0 1-9 9",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9 M10 21h4",
    zap: "M13 2L4 14h7l-1 8 9-12h-7z",
    users: "M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1 M9 4a3 3 0 1 0 0 6a3 3 0 1 0 0-6 M22 19v-1a4 4 0 0 0-3-3.87",
};

// Types and default data
export interface OrbitItem {
    id: string;
    icon: ReactNode;
    label?: string; // shown on hover
    color?: string; // optional icon color
}

export interface OrbitRing {
    id: string;
    items: OrbitItem[];
    radius?: number; // override the automatic radius
    speed?: number; // seconds per full rotation (overrides ringSpeed)
    direction?: "clockwise" | "counterclockwise"; // overrides alternateDirection
    startAngle?: number; // degrees, where the first item sits (0 = top)
    cometSpeed?: number; // seconds per lap (overrides cometSpeed)
    showComet?: boolean; // hide the comet on this ring only
}

export const defaultHubIcon = <Icon d={icons.stack} className="w-10 h-10 " />;

export const defaultRings: OrbitRing[] = [
    {
        id: "inner",
        startAngle: 30,
        items: [
            { id: "mail", label: "Email", icon: <Icon d={icons.mail} /> },
            { id: "chat", label: "Chat", icon: <Icon d={icons.chat} /> },
            { id: "calendar", label: "Calendar", icon: <Icon d={icons.calendar} /> },
        ],
    },
    {
        id: "middle",
        startAngle: 45,
        items: [
            { id: "database", label: "Database", icon: <Icon d={icons.database} /> },
            { id: "code", label: "Code", icon: <Icon d={icons.code} /> },
            { id: "cloud", label: "Cloud", icon: <Icon d={icons.cloud} /> },
            { id: "payments", label: "Payments", icon: <Icon d={icons.card} /> },
        ],
    },
    {
        id: "outer",
        startAngle: 18,
        items: [
            { id: "docs", label: "Docs", icon: <Icon d={icons.doc} /> },
            { id: "git", label: "Git", icon: <Icon d={icons.git} /> },
            { id: "alerts", label: "Alerts", icon: <Icon d={icons.bell} /> },
            { id: "automations", label: "Automations", icon: <Icon d={icons.zap} /> },
            { id: "team", label: "Team", icon: <Icon d={icons.users} /> },
        ],
    },
];

const Bracket = ({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) => {
    const map = {
        tl: "top-0 left-0 border-t border-l",
        tr: "top-0 right-0 border-t border-r",
        bl: "bottom-0 left-0 border-b border-l",
        br: "bottom-0 right-0 border-b border-r",
    };
    return <span className={`absolute w-2.5 h-2.5 border-neutral-400 dark:border-white/40 ${map[pos]}`} />;
};

export interface OrbitProps {
    rings?: OrbitRing[];
    hubIcon?: ReactNode;
    accentColor?: string;

    // Rings
    innerRadius?: number;
    ringGap?: number;
    ringStyle?: "solid" | "dashed" | "dotted";
    ringColor?: string;
    ringWidth?: number;
    rotate?: boolean;
    ringSpeed?: number;
    ringSpeedStep?: number;
    alternateDirection?: boolean;

    // Items
    tileSize?: number;
    tileRadius?: number;

    // Comets
    showComets?: boolean;
    cometColor?: string;
    cometSpeed?: number;
    cometSpeedStep?: number;
    cometLength?: number;
    cometWidth?: number;
    cometDirection?: "clockwise" | "counterclockwise";
    cometHead?: boolean;
    cometHeadSize?: number;
    cometGlow?: boolean;
    cometLightsItems?: boolean;
    cometLayer?: "above" | "behind";

    // Hub
    hubSize?: number;
    hubRadius?: number;
    hubGlow?: boolean;
    showBrackets?: boolean;

    // Behaviour
    showLabels?: boolean;
    pauseOnHover?: boolean;
    animateIn?: boolean;
    responsive?: boolean;
    paused?: boolean;
    onItemClick?: (item: OrbitItem, ring: OrbitRing) => void;
}

export default function Orbit({
    rings = defaultRings,
    hubIcon = defaultHubIcon,
    accentColor = "#8b5cf6",

    innerRadius = 150,
    ringGap = 82,
    ringStyle = "dashed",
    ringColor = "",
    ringWidth = 1,
    rotate = true,
    ringSpeed = 40,
    ringSpeedStep = 0.6,
    alternateDirection = true,

    tileSize = 44,
    tileRadius = 12,

    showComets = true,
    cometColor = "",
    cometSpeed = 6,
    cometSpeedStep = 0.5,
    cometLength = 50,
    cometWidth = 1.5,
    cometDirection = "clockwise",
    cometHead = true,
    cometHeadSize = 7,
    cometGlow = true,
    cometLightsItems = false,
    cometLayer = "above",

    hubSize = 128,
    hubRadius = 26,
    hubGlow = true,
    showBrackets = true,

    showLabels = true,
    pauseOnHover = true,
    animateIn = true,
    responsive = true,
    paused = false,
    onItemClick,
}: OrbitProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const wrapRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();
    const [hovered, setHovered] = useState<string | null>(null);
    const [scale, setScale] = useState(1);
    const ringRefs = useRef<(HTMLDivElement | null)[]>([]);
    const cometRefs = useRef<(HTMLDivElement | null)[]>([]);
    const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

    const intro = animateIn && !reduceMotion;
    const comet = cometColor || accentColor;

    // Every ring gets a radius automatically, so adding a ring just works
    const resolved = rings.map((ring, i) => ({
        ...ring,
        r: ring.radius ?? innerRadius + i * ringGap,
        spin: ring.speed ?? ringSpeed * (1 + i * ringSpeedStep),
        clockwise: ring.direction
            ? ring.direction === "clockwise"
            : alternateDirection
                ? i % 2 === 0
                : true,
        lap: ring.cometSpeed ?? cometSpeed * (1 + i * cometSpeedStep),
    }));

    const maxR = Math.max(hubSize / 2, ...resolved.map((r) => r.r));
    const size = Math.ceil(2 * (maxR + tileSize / 2 + 28)); // 28px room for labels and glow
    const c = size / 2;

    // Scale the whole orbit down to fit narrow screens
    useIsoLayoutEffect(() => {
        if (!responsive) {
            setScale(1);
            return;
        }
        const el = wrapRef.current;
        if (!el) return;
        const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / size)));
        ro.observe(el);
        return () => ro.disconnect();
    }, [size, responsive]);

    const running = !paused && !(pauseOnHover && hovered !== null);
    const spinStyle = (seconds: number, clockwise: boolean, delay = 0): CSSProperties =>
        rotate && !reduceMotion
            ? {
                animation: `orbit-spin-${uid} ${seconds}s linear infinite`,
                animationDirection: clockwise ? "normal" : "reverse",
                animationDelay: `${delay}s`,
                animationPlayState: running ? "running" : "paused",
            }
            : {};
    const cometStyle = (seconds: number, delay: number): CSSProperties =>
        !reduceMotion
            ? {
                animation: `orbit-spin-${uid} ${seconds}s linear infinite`,
                animationDirection: cometDirection === "clockwise" ? "normal" : "reverse",
                animationDelay: `${delay}s`,
                animationPlayState: paused ? "paused" : "running",
            }
            : {};

    const cw = cometDirection === "clockwise";
    // Ring (with its icons) sits at z 1; comets at 2 (above) or 0 (behind)
    const cometZ = cometLayer === "behind" ? 0 : 2;

    // Light up an item while a comet head is passing over it.
    // Reads the live rotation of every ring and comet each frame, so it stays
    // accurate through pauses, hover stops and speed changes.
    useEffect(() => {
        const refs = itemRefs.current;
        const clearAll = () => Object.values(refs).forEach((el) => el && el.removeAttribute("data-lit"));
        if (!cometLightsItems || !showComets || reduceMotion) {
            clearAll();
            return;
        }

        const angleOf = (el: HTMLElement | null) => {
            if (!el) return 0;
            const t = getComputedStyle(el).transform;
            if (!t || t === "none") return 0;
            const m = t.match(/matrix\(([^)]+)\)/);
            if (!m) return 0;
            const [a, b] = m[1].split(",").map(parseFloat);
            return (Math.atan2(b, a) * 180) / Math.PI;
        };

        let raf = 0;
        const tick = () => {
            resolved.forEach((ring, i) => {
                const hasComet = ring.showComet !== false;
                const ringAngle = angleOf(ringRefs.current[i]);
                const cometAngle = angleOf(cometRefs.current[i]);
                const half = (Math.asin(Math.min(1, tileSize / 2 / ring.r)) * 180) / Math.PI;
                const n = ring.items.length;
                const start = ring.startAngle ?? 0;
                ring.items.forEach((item, k) => {
                    const el = refs[item.id];
                    if (!el) return;
                    const itemAngle = ringAngle + start + (k * 360) / n;
                    const diff = ((((cometAngle - itemAngle) % 360) + 540) % 360) - 180;
                    const lit = hasComet && Math.abs(diff) <= half;
                    if (lit !== el.hasAttribute("data-lit")) {
                        if (lit) el.setAttribute("data-lit", "");
                        else el.removeAttribute("data-lit");
                    }
                });
            });
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => {
            cancelAnimationFrame(raf);
            clearAll();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cometLightsItems, showComets, reduceMotion, rings, innerRadius, ringGap, tileSize, ringSpeed, cometSpeed]);
    const borderStyle = ringStyle === "solid" ? "solid" : ringStyle;

    return (
        <div className="bg-white dark:bg-[#050505] p-6 overflow-hidden transition-colors duration-300">
            <style>{`
                @keyframes orbit-spin-${uid} { to { transform: rotate(360deg); } }
                .orbit-tile-${uid} { transition: border-color 250ms ease, color 250ms ease, box-shadow 250ms ease, transform 300ms ease; }
                .orbit-tile-${uid}[data-lit] {
                    border-color: ${comet} !important;
                    color: ${comet} !important;
                    box-shadow: 0 0 22px -6px ${comet};
                }
            `}</style>

            {/* <div ref={wrapRef} className="relative w-full" style={{ height: size * scale }}>
                <div
                    className="absolute top-0 left-1/2"
                    style={{
                        width: size,
                        height: size,
                        transform: `translateX(-50%) scale(${scale})`,
                        transformOrigin: "top center",
                    }}
                > */}
            <div className="w-full overflow-x-auto flex">
                <div className="relative shrink-0 mx-auto overflow-hidden" style={{ width: size, height: size }}>
                    {/* Rings, items and comets */}
                    {resolved.map((ring, i) => {
                        const n = ring.items.length;
                        const start = ring.startAngle ?? 0;
                        const d = ring.r * 2;
                        const band = Math.max(0.5, cometWidth);
                        const mask = `radial-gradient(circle, transparent ${ring.r - band - 0.5}px, #000 ${ring.r - band}px, #000 ${ring.r}px, transparent ${ring.r + 0.5}px)`;
                        const gradient = cw
                            ? `conic-gradient(from ${-cometLength}deg, transparent 0deg, ${comet} ${cometLength}deg, transparent ${cometLength + 0.5}deg)`
                            : `conic-gradient(from 0deg, ${comet} 0deg, transparent ${cometLength}deg)`;
                        const cometDelay = -(i * 0.37 * ring.lap); // offset comets so they never line up

                        return (
                            <motion.div
                                key={ring.id}
                                className="absolute pointer-events-none"
                                style={{ left: c - ring.r, top: c - ring.r, width: d, height: d }}
                                initial={intro ? { opacity: 0, scale: 0.85 } : false}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.7, delay: intro ? 0.15 + i * 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {/* Ring with items */}
                                <div
                                    ref={(el) => {
                                        ringRefs.current[i] = el;
                                    }}
                                    className={`absolute inset-0 rounded-full pointer-events-none ${ringColor ? "" : "border-neutral-300 dark:border-white/15"}`}
                                    style={{
                                        borderWidth: ringWidth,
                                        borderStyle,
                                        ...(ringColor ? { borderColor: ringColor } : {}),
                                        zIndex: 1,
                                        ...spinStyle(ring.spin, ring.clockwise),
                                    }}
                                >
                                    {ring.items.map((item, k) => {
                                        const a = ((start + (k * 360) / n - 90) * Math.PI) / 180;
                                        const x = ring.r + ring.r * Math.cos(a) - ringWidth;
                                        const y = ring.r + ring.r * Math.sin(a) - ringWidth;
                                        const isHovered = hovered === item.id;
                                        return (
                                            <div
                                                key={item.id}
                                                className="absolute pointer-events-auto"
                                                style={{
                                                    left: x - tileSize / 2,
                                                    top: y - tileSize / 2,
                                                    width: tileSize,
                                                    height: tileSize,
                                                    // Counter-rotate so items always stay upright
                                                    ...spinStyle(ring.spin, !ring.clockwise),
                                                }}
                                            >
                                                <button
                                                    ref={(el) => {
                                                        itemRefs.current[item.id] = el;
                                                    }}
                                                    type="button"
                                                    aria-label={item.label ?? item.id}
                                                    onClick={() => onItemClick?.(item, ring)}
                                                    onMouseEnter={() => setHovered(item.id)}
                                                    onMouseLeave={() => setHovered(null)}
                                                    onFocus={() => setHovered(item.id)}
                                                    onBlur={() => setHovered(null)}
                                                    className={`orbit-tile-${uid} relative flex h-full w-full items-center justify-center border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] text-neutral-600 dark:text-neutral-300 focus-visible:outline-none`}
                                                    style={{
                                                        borderRadius: tileRadius,
                                                        borderColor: isHovered ? accentColor : undefined,
                                                        boxShadow: isHovered ? `0 0 24px -6px ${accentColor}` : undefined,
                                                        transform: isHovered ? "scale(1.12)" : undefined,
                                                        color: item.color,
                                                    }}
                                                >
                                                    {item.icon}
                                                </button>

                                                {showLabels && item.label && (
                                                    <span
                                                        className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] px-2 py-0.5 font-mono text-[11px] text-neutral-700 dark:text-neutral-300 transition-all duration-200"
                                                        style={{
                                                            opacity: isHovered ? 1 : 0,
                                                            transform: `translate(-50%, ${isHovered ? 0 : -4}px)`,
                                                        }}
                                                    >
                                                        {item.label}
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Comet tail */}
                                {showComets && ring.showComet !== false && !reduceMotion && (
                                    <>
                                        <div
                                            ref={(el) => {
                                                cometRefs.current[i] = el;
                                            }}
                                            className="absolute inset-0 rounded-full pointer-events-none"
                                            style={{
                                                zIndex: cometZ,
                                                background: gradient,
                                                WebkitMask: mask,
                                                mask,
                                                ...cometStyle(ring.lap, cometDelay),
                                            }}
                                        />
                                        {cometHead && (
                                            <div className="absolute inset-0 pointer-events-none" style={{ zIndex: cometZ, ...cometStyle(ring.lap, cometDelay) }}>
                                                <div
                                                    className="absolute rounded-full"
                                                    style={{
                                                        left: ring.r - cometHeadSize / 2,
                                                        top: band / 2 - cometHeadSize / 2,
                                                        width: cometHeadSize,
                                                        height: cometHeadSize,
                                                        background: comet,
                                                        boxShadow: cometGlow ? `0 0 10px 2px ${comet}` : undefined,
                                                    }}
                                                />
                                            </div>
                                        )}
                                    </>
                                )}
                            </motion.div>
                        );
                    })}

                    {/* Hub */}
                    <motion.div
                        className="absolute"
                        style={{ left: c - hubSize / 2, top: c - hubSize / 2, width: hubSize, height: hubSize }}
                        initial={intro ? { opacity: 0, scale: 0.7 } : false}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {hubGlow && (
                            <div
                                className="absolute rounded-full blur-[40px] opacity-20 dark:opacity-25 pointer-events-auto"
                                style={{ inset: -hubSize * 0.06, background: accentColor }}
                            />
                        )}
                        {showBrackets && (
                            <>
                                <Bracket pos="tl" />
                                <Bracket pos="tr" />
                                <Bracket pos="bl" />
                                <Bracket pos="br" />
                            </>
                        )}
                        <div
                            className="absolute flex items-center justify-center text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
                            style={{ inset: hubSize * 0.125, borderRadius: hubRadius, background: accentColor }}
                        >
                            {hubIcon}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}