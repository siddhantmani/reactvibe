"use client";

import { CSSProperties, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface EdgeLocation {
    id: string;
    label: string; // short code shown on the chip, e.g. "SIN"
    x: number; // 0–100, % of the canvas width
    y: number; // 0–100, % of the canvas height
    latency?: string; // e.g. "158 ms"
    region?: string; // used on the request card, defaults to `${id}1`
}

export interface EdgeRequest {
    method: string;
    path: string;
    status: string;
    note?: string;
}

export const defaultOrigin: EdgeLocation = { id: "fra", label: "FRA", x: 50, y: 31.25 };

export const defaultDestinations: EdgeLocation[] = [
    { id: "sfo", label: "SFO", x: 15.8, y: 37.5, latency: "142 ms" },
    { id: "iad", label: "IAD", x: 27.5, y: 36.4, latency: "88 ms" },
    { id: "gru", label: "GRU", x: 35, y: 70.1, latency: "196 ms" },
    { id: "lhr", label: "LHR", x: 45.7, y: 27.8, latency: "14 ms" },
    { id: "bom", label: "BOM", x: 65.8, y: 46.5, latency: "110 ms" },
    { id: "sin", label: "SIN", x: 73.75, y: 57.6, latency: "158 ms" },
    { id: "nrt", label: "NRT", x: 83.75, y: 37.2, latency: "224 ms" },
    { id: "syd", label: "SYD", x: 86.25, y: 75.7, latency: "290 ms" },
];

export const defaultRequest: EdgeRequest = {
    method: "GET",
    path: "/api/session",
    status: "200 OK",
    note: "cache hit",
};

export interface EdgeRoutesProps {
    origin?: EdgeLocation;
    destinations?: EdgeLocation[];
    request?: EdgeRequest;
    accentColor?: string;

    // Layout
    width?: number;
    height?: number;

    // Grid
    showGrid?: boolean;
    gridSize?: number;
    gridDotSize?: number;
    gridColor?: string;
    gridFade?: boolean;

    // Arcs
    arcHeight?: number;
    arcStyle?: "solid" | "dashed" | "dotted";
    arcColor?: string;
    arcWidth?: number;
    dashLength?: number;
    dashGap?: number;
    arcFlow?: boolean;

    // Packets
    showPackets?: boolean;
    packetColor?: string;
    packetShape?: "dot" | "dash";
    packetSize?: number;
    packetSpeed?: number;
    packetCount?: number;
    packetStagger?: number;
    packetDirection?: "outbound" | "inbound";
    packetGlow?: boolean;
    uniformVelocity?: boolean;

    // Locations
    showLabels?: boolean;
    showLatency?: boolean;
    showPulse?: boolean;
    originPulse?: boolean;
    originLabel?: string;

    // Request card
    showRequestCard?: boolean;
    requestCardPosition?: "bottom-left" | "bottom-right" | "top-left" | "top-right";
    cardInterval?: number;

    // Behaviour
    highlightOnHover?: boolean;
    animateIn?: boolean;
    responsive?: boolean;
    paused?: boolean;
    onDestinationClick?: (destination: EdgeLocation) => void;
}

export default function EdgeRoutes({
    origin = defaultOrigin,
    destinations = defaultDestinations,
    request = defaultRequest,
    accentColor = "#22d3ee",

    width = 1200,
    height = 720,

    showGrid = true,
    gridSize = 14,
    gridDotSize = 1,
    gridColor = "",
    gridFade = true,

    arcHeight = 0.28,
    arcStyle = "dashed",
    arcColor = "",
    arcWidth = 1,
    dashLength = 3,
    dashGap = 4,
    arcFlow = false,

    showPackets = true,
    packetColor = "",
    packetShape = "dot",
    packetSize = 3,
    packetSpeed = 3.6,
    packetCount = 1,
    packetStagger = 0.35,
    packetDirection = "outbound",
    packetGlow = true,
    uniformVelocity = true,

    showLabels = true,
    showLatency = true,
    showPulse = true,
    originPulse = true,
    originLabel = "origin",

    showRequestCard = true,
    requestCardPosition = "bottom-left",
    cardInterval = 2.4,

    highlightOnHover = true,
    animateIn = true,
    responsive = true,
    paused = false,
    onDestinationClick,
}: EdgeRoutesProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const wrapRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    const [scale, setScale] = useState(1);
    const [hovered, setHovered] = useState<number | null>(null);
    const [cardIndex, setCardIndex] = useState(0);

    const intro = animateIn && !reduceMotion;
    const packet = packetColor || accentColor;
    const outbound = packetDirection === "outbound";
    const W = width;
    const H = height;
    const ox = (origin.x / 100) * W;
    const oy = (origin.y / 100) * H;

    // Build one arc per destination, so adding a city adds a route
    const routes = useMemo(() => {
        const list = destinations.map((dest) => {
            const x = (dest.x / 100) * W;
            const y = (dest.y / 100) * H;
            const dist = Math.hypot(x - ox, y - oy);
            const cx = (ox + x) / 2;
            const cy = Math.min(oy, y) - dist * arcHeight;
            const d = `M ${ox} ${oy} Q ${cx} ${cy} ${x} ${y}`;
            // Quadratic length, sampled
            let len = 0;
            let px = ox;
            let py = oy;
            for (let i = 1; i <= 32; i++) {
                const t = i / 32;
                const qx = (1 - t) ** 2 * ox + 2 * (1 - t) * t * cx + t ** 2 * x;
                const qy = (1 - t) ** 2 * oy + 2 * (1 - t) * t * cy + t ** 2 * y;
                len += Math.hypot(qx - px, qy - py);
                px = qx;
                py = qy;
            }
            return { dest, x, y, d, len };
        });
        const maxLen = Math.max(1, ...list.map((r) => r.len));
        return list.map((r) => ({ ...r, dur: uniformVelocity ? (packetSpeed * r.len) / maxLen : packetSpeed }));
    }, [destinations, W, H, ox, oy, arcHeight, packetSpeed, uniformVelocity]);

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

    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;
        if (paused) svg.pauseAnimations();
        else svg.unpauseAnimations();
    }, [paused]);

    // Request card cycles through destinations (or follows the hovered one)
    useEffect(() => {
        if (!showRequestCard || paused || reduceMotion || hovered !== null || routes.length < 2) return;
        const id = setInterval(() => setCardIndex((i) => (i + 1) % routes.length), cardInterval * 1000);
        return () => clearInterval(id);
    }, [showRequestCard, paused, reduceMotion, hovered, routes.length, cardInterval]);

    const dashArray = arcStyle === "dotted" ? `0 ${dashGap}` : arcStyle === "dashed" ? `${dashLength} ${dashGap}` : undefined;
    const dashPeriod = arcStyle === "dotted" ? dashGap : dashLength + dashGap;
    const delay = intro ? 0.9 : 0;
    const n = Math.max(1, packetCount);
    const fmt = (v: number) => `${v.toFixed(3)}s`;

    const cardDest = routes[(hovered ?? cardIndex) % Math.max(1, routes.length)]?.dest;
    const cardPos: CSSProperties = {
        "bottom-left": { left: 64, bottom: 56 },
        "bottom-right": { right: 64, bottom: 56 },
        "top-left": { left: 64, top: 56 },
        "top-right": { right: 64, top: 56 },
    }[requestCardPosition];

    const gridMask = gridFade ? "radial-gradient(ellipse 60% 55% at 50% 50%, #000 40%, transparent 100%)" : undefined;
    const gridStyle = (color: string): CSSProperties => ({
        backgroundImage: `radial-gradient(${color} ${gridDotSize}px, transparent ${gridDotSize + 0.2}px)`,
        backgroundSize: `${gridSize}px ${gridSize}px`,
        WebkitMask: gridMask,
        mask: gridMask,
    });

    return (
        <div className="bg-white dark:bg-[#050505] p-6 overflow-hidden transition-colors duration-300">
            <style>{`
                @keyframes edge-ping-${uid} { 0% { transform: scale(1); opacity: 0.35; } 100% { transform: scale(2.6); opacity: 0; } }
                @keyframes edge-flow-${uid} { to { stroke-dashoffset: ${outbound ? -dashPeriod * 4 : dashPeriod * 4}; } }
            `}</style>

            {/* <div ref={wrapRef} className="relative w-full" style={{ height: H * scale }}>
                <div
                    className="absolute top-0 left-1/2 overflow-hidden"
                    style={{ width: W, height: H, transform: `translateX(-50%) scale(${scale})`, transformOrigin: "top center" }}
                > */}
            <div className="w-full overflow-x-auto flex">
                <div className="relative shrink-0 mx-auto overflow-hidden" style={{ width: W, height: H }}>
                    {/* Dot grid */}
                    {showGrid &&
                        (gridColor ? (
                            <div className="absolute inset-0" style={gridStyle(gridColor)} />
                        ) : (
                            <>
                                <div className="absolute inset-0 dark:hidden" style={gridStyle("rgba(0,0,0,0.14)")} />
                                <div className="absolute inset-0 hidden dark:block" style={gridStyle("rgba(255,255,255,0.13)")} />
                            </>
                        ))}

                    {/* Arcs, packets, landing pulses */}
                    <svg
                        ref={svgRef}
                        width={W}
                        height={H}
                        viewBox={`0 0 ${W} ${H}`}
                        fill="none"
                        className="absolute inset-0 pointer-events-none"
                        aria-hidden="true"
                    >
                        <defs>
                            <filter id={`${uid}-glow`} x="-200%" y="-200%" width="500%" height="500%">
                                <feGaussianBlur stdDeviation="2" result="b" />
                                <feMerge>
                                    <feMergeNode in="b" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {routes.map((route, i) => {
                            const active = highlightOnHover && hovered === i;
                            const dim = highlightOnHover && hovered !== null && hovered !== i;
                            const begin = delay + i * packetStagger;
                            const interval = route.dur / n;
                            return (
                                <g key={route.dest.id}>
                                    <motion.path
                                        d={route.d}
                                        strokeWidth={arcWidth}
                                        strokeDasharray={dashArray}
                                        strokeLinecap={arcStyle === "dotted" ? "round" : "butt"}
                                        className={arcColor ? "" : "stroke-neutral-300 dark:stroke-white/15"}
                                        style={{
                                            ...(arcColor ? { stroke: arcColor } : {}),
                                            ...(arcFlow && dashArray && !reduceMotion
                                                ? {
                                                    animation: `edge-flow-${uid} ${packetSpeed * 2}s linear infinite`,
                                                    animationPlayState: paused ? "paused" : "running",
                                                }
                                                : {}),
                                        }}
                                        initial={intro ? { opacity: 0 } : false}
                                        animate={{ opacity: active ? 0 : 1 }}
                                        transition={{ duration: intro && hovered === null ? 0.6 : 0.3, delay: intro && hovered === null ? 0.3 + i * 0.05 : 0 }}
                                    />

                                    {highlightOnHover && (
                                        <path
                                            d={route.d}
                                            pathLength={1}
                                            stroke={packet}
                                            strokeWidth={arcWidth + 0.5}
                                            strokeLinecap="round"
                                            strokeDasharray="1 1"
                                            style={{
                                                strokeDashoffset: active ? 0 : 1,
                                                transition: "stroke-dashoffset 600ms cubic-bezier(0.65, 0, 0.35, 1)",
                                            }}
                                        />
                                    )}

                                    {showPackets && !reduceMotion && (
                                        <g
                                            filter={packetGlow ? `url(#${uid}-glow)` : undefined}
                                            style={{ opacity: dim ? 0.2 : 1, transition: "opacity 300ms ease" }}
                                        >
                                            {Array.from({ length: n }).map((_, k) => {
                                                const b = fmt(begin + k * interval);
                                                const motionProps = {
                                                    dur: fmt(route.dur),
                                                    begin: b,
                                                    repeatCount: "indefinite",
                                                    path: route.d,
                                                    ...(outbound ? {} : { keyPoints: "1;0", keyTimes: "0;1", calcMode: "linear" }),
                                                };
                                                const fade = (
                                                    <animate
                                                        attributeName="opacity"
                                                        values="0;1;1;0"
                                                        keyTimes="0;0.1;0.85;1"
                                                        dur={fmt(route.dur)}
                                                        begin={b}
                                                        repeatCount="indefinite"
                                                    />
                                                );
                                                return packetShape === "dash" ? (
                                                    <rect
                                                        key={k}
                                                        x={-packetSize * 2.5}
                                                        y={-packetSize / 2}
                                                        width={packetSize * 5}
                                                        height={packetSize}
                                                        rx={packetSize / 2}
                                                        fill={packet}
                                                        opacity={0}
                                                    >
                                                        <animateMotion {...motionProps} rotate={outbound ? "auto" : "auto-reverse"} />
                                                        {fade}
                                                    </rect>
                                                ) : (
                                                    <circle key={k} r={packetSize} fill={packet} opacity={0}>
                                                        <animateMotion {...motionProps} />
                                                        {fade}
                                                    </circle>
                                                );
                                            })}
                                        </g>
                                    )}

                                    {/* Pulse where a packet lands */}
                                    {showPulse && showPackets && !reduceMotion && (
                                        <circle
                                            cx={outbound ? route.x : ox}
                                            cy={outbound ? route.y : oy}
                                            r={4}
                                            fill="none"
                                            stroke={packet}
                                            opacity={0}
                                        >
                                            <animate
                                                attributeName="r"
                                                values="4;18"
                                                dur={fmt(interval)}
                                                begin={fmt(begin + route.dur * 0.9)}
                                                repeatCount="indefinite"
                                            />
                                            <animate
                                                attributeName="opacity"
                                                values="0.7;0;0"
                                                keyTimes="0;0.5;1"
                                                dur={fmt(interval)}
                                                begin={fmt(begin + route.dur * 0.9)}
                                                repeatCount="indefinite"
                                            />
                                        </circle>
                                    )}
                                </g>
                            );
                        })}
                    </svg>

                    {/* Destinations */}
                    {routes.map((route, i) => {
                        const flip = route.x > W - 140; // keep chips inside the canvas
                        const active = hovered === i;
                        return (
                            <motion.button
                                key={route.dest.id}
                                type="button"
                                onClick={() => onDestinationClick?.(route.dest)}
                                onMouseEnter={() => setHovered(i)}
                                onMouseLeave={() => setHovered(null)}
                                onFocus={() => setHovered(i)}
                                onBlur={() => setHovered(null)}
                                className="absolute flex items-center focus-visible:outline-none"
                                style={{
                                    ...(flip ? { right: W - route.x - 4 } : { left: route.x - 4 }),
                                    top: route.y - 11,
                                    height: 22,
                                    flexDirection: flip ? "row-reverse" : "row",
                                    gap: 6,
                                }}
                                initial={intro ? { opacity: 0, scale: 0.8 } : false}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: intro ? 0.5 + i * 0.06 : 0 }}
                            >
                                <span
                                    className="h-2 w-2 shrink-0 rounded-full bg-neutral-900 dark:bg-neutral-100 transition-colors duration-300"
                                    style={{ background: active ? packet : undefined }}
                                />
                                {showLabels && (
                                    <span
                                        className="flex items-center gap-1.5 whitespace-nowrap rounded-md border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] px-2 py-[3px] font-mono text-[11px] transition-colors duration-300"
                                        style={{ borderColor: active ? packet : undefined }}
                                    >
                                        <span className="text-neutral-900 dark:text-neutral-100">{route.dest.label}</span>
                                        {showLatency && route.dest.latency && (
                                            <span className="text-neutral-500 dark:text-neutral-400">{route.dest.latency}</span>
                                        )}
                                    </span>
                                )}
                            </motion.button>
                        );
                    })}

                    {/* Origin */}
                    <motion.div
                        className="absolute pointer-events-none"
                        style={{ left: ox, top: oy }}
                        initial={intro ? { opacity: 0, scale: 0.6 } : false}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {originPulse && !reduceMotion && (
                            <div
                                className="absolute rounded-full"
                                style={{
                                    left: -14,
                                    top: -14,
                                    width: 28,
                                    height: 28,
                                    background: accentColor,
                                    opacity: 0.25,
                                    animation: `edge-ping-${uid} 2s ease-out infinite`,
                                    animationPlayState: paused ? "paused" : "running",
                                }}
                            />
                        )}
                        <div
                            className="absolute rounded-full"
                            style={{ left: -7, top: -7, width: 14, height: 14, background: accentColor, boxShadow: `0 0 16px 4px ${accentColor}` }}
                        />
                        {showLabels && (
                            <div
                                className="absolute whitespace-nowrap rounded-md px-2 py-1 font-mono text-[11px] font-medium text-neutral-950"
                                style={{ left: 0, top: 16, transform: "translateX(-50%)", background: accentColor }}
                            >
                                {origin.label}
                                {originLabel ? ` · ${originLabel}` : ""}
                            </div>
                        )}
                    </motion.div>

                    {/* Request card */}
                    {showRequestCard && cardDest && (
                        <motion.div
                            className="absolute flex w-[300px] flex-col gap-2.5 rounded-[14px] border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-4"
                            style={cardPos}
                            initial={intro ? { opacity: 0, y: 10 } : false}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: intro ? 0.8 : 0 }}
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Edge request</span>
                                <span className="rounded-[5px] bg-emerald-500/15 px-[7px] py-0.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                                    {request.status}
                                </span>
                            </div>
                            <div className="flex flex-col gap-1 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                                <span>
                                    <span className="text-neutral-900 dark:text-neutral-100">{request.method}</span> {request.path}
                                </span>
                                <motion.span key={cardDest.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
                                    {origin.region ?? `${origin.id}1`} → {cardDest.region ?? `${cardDest.id}1`}
                                    {cardDest.latency ? ` · ${cardDest.latency}` : ""}
                                    {request.note ? ` · ${request.note}` : ""}
                                </motion.span>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}