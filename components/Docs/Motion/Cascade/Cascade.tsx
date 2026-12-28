"use client";

import { CSSProperties, ReactNode, useEffect, useId, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const Icon = ({ d }: { d: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
        aria-hidden="true"
    >
        <path d={d} />
    </svg>
);

const icons = {
    stack: "M12 2l9 5-9 5-9-5z M3 12l9 5 9-5 M3 17l9 5 9-5",
    user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
    target: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8 M12 12h.01",
    briefcase: "M4 7h16v13H4z M9 7V4h6v3 M4 13h16",
    table: "M3 5h18v14H3z M3 10h18 M9 10v9",
    search: "M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14 M21 21l-4.3-4.3",
    users: "M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1 M9 4a3 3 0 1 0 0 6a3 3 0 1 0 0-6 M22 19v-1a4 4 0 0 0-3-3.87 M16 4.13a3 3 0 0 1 0 5.75",
    share: "M6 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6 M18 3a3 3 0 1 0 0 6a3 3 0 1 0 0-6 M18 15a3 3 0 1 0 0 6a3 3 0 1 0 0-6 M8.6 13.5l6.8 4 M15.4 6.5l-6.8 4",
    mail: "M3 5h18v14H3z M3 7l9 6 9-6",
    phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z",
    chat: "M21 12a8 8 0 0 1-11.8 7L3 21l2-6.2A8 8 0 1 1 21 12z",
    puzzle: "M4 7h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4z",
    sparkle: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z",
    arrowOut: "M7 17L17 7 M8 7h9v9",
    arrowIn: "M7 7l10 10 M17 8v9H8",
    check: "M4 4h16v16H4z M8 12l3 3 5-6",
    megaphone: "M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z M17 9a4 4 0 0 1 0 6",
    heart: "M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 12 5a5.5 5.5 0 0 0-10 3.5c0 2.3 1.5 4 3 5.5l7 7z",
    userPlus: "M15 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M8.5 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8 M20 8v6 M23 11h-6",
    code: "M8 6l-6 6 6 6 M16 6l6 6-6 6",
    database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
    plug: "M9 2v6 M15 2v6 M6 8h12v4a6 6 0 0 1-12 0z M12 18v4",
    bot: "M5 8h14v12H5z M12 4v4 M9 13h.01 M15 13h.01 M9 17h6",
    coins: "M9 8a6 6 0 1 0 0 12a6 6 0 1 0 0-12 M15 4a6 6 0 0 1 3.5 10.9",
    zap: "M13 2L4 14h7l-1 8 9-12h-7z",
    box: "M21 8l-9-5-9 5 9 5z M3 8v8l9 5 9-5V8 M12 13v8",
    image: "M3 5h18v14H3z M8.5 8.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3 M21 15l-5-5-9 9",
    video: "M3 6h13v12H3z M16 10l5-3v10l-5-3z",
    mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M19 11a7 7 0 0 1-14 0 M12 18v3",
    feather: "M20 4C10 4 5 10 5 19 M5 19l9-9 M9 15h6",
};

export interface CascadeItem {
    label: string;
    icon?: ReactNode;
}

export interface CascadeCard {
    id: string;
    title: string;
    items: CascadeItem[];
    accent?: string; // optional per-card accent (header, hover, particle)
}

export interface CascadeRoot {
    title: string;
    icon?: ReactNode;
}

export const defaultRoot: CascadeRoot = {
    title: "Frontier AI Labs and Their Models",
    icon: <Icon d={icons.sparkle} />,
};

export const defaultCards: CascadeCard[] = [
    {
        id: "openai",
        title: "OpenAI",
        items: [
            { label: "GPT", icon: <Icon d={icons.chat} /> },
            { label: "GPT mini", icon: <Icon d={icons.zap} /> },
            { label: "gpt-oss", icon: <Icon d={icons.box} /> },
            { label: "GPT Image", icon: <Icon d={icons.image} /> },
            { label: "Sora", icon: <Icon d={icons.video} /> },
            { label: "Whisper", icon: <Icon d={icons.mic} /> },
        ],
    },
    {
        id: "google",
        title: "Google DeepMind",
        items: [
            { label: "Gemini Pro", icon: <Icon d={icons.chat} /> },
            { label: "Gemini Flash", icon: <Icon d={icons.zap} /> },
            { label: "Gemini Flash-Lite", icon: <Icon d={icons.feather} /> },
            { label: "Gemma", icon: <Icon d={icons.box} /> },
            { label: "Imagen", icon: <Icon d={icons.image} /> },
            { label: "Veo", icon: <Icon d={icons.video} /> },
        ],
    },
    {
        id: "anthropic",
        title: "Anthropic",
        items: [
            { label: "Claude Fable", icon: <Icon d={icons.sparkle} /> },
            { label: "Claude Opus", icon: <Icon d={icons.chat} /> },
            { label: "Claude Sonnet", icon: <Icon d={icons.code} /> },
            { label: "Claude Haiku", icon: <Icon d={icons.zap} /> },
        ],
    },
    {
        id: "xai",
        title: "xAI",
        items: [
            { label: "Grok", icon: <Icon d={icons.chat} /> },
            { label: "Grok Mini", icon: <Icon d={icons.zap} /> },
            { label: "Grok Code", icon: <Icon d={icons.code} /> },
            { label: "Grok Imagine", icon: <Icon d={icons.image} /> },
        ],
    },
];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

// Corner brackets, shared visual language with other React Vibe motions
const NodeBrackets = () => (
    <>
        <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-neutral-400 dark:border-neutral-600" />
        <span className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-neutral-400 dark:border-neutral-600" />
        <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-neutral-400 dark:border-neutral-600" />
        <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-neutral-400 dark:border-neutral-600" />
    </>
);

const cubicLength = (p0: number[], p1: number[], p2: number[], p3: number[]) => {
    let len = 0;
    let prev = p0;
    for (let i = 1; i <= 48; i++) {
        const t = i / 48;
        const mt = 1 - t;
        const pt = [0, 1].map(
            (k) => mt ** 3 * p0[k] + 3 * mt ** 2 * t * p1[k] + 3 * mt * t ** 2 * p2[k] + t ** 3 * p3[k]
        );
        len += Math.hypot(pt[0] - prev[0], pt[1] - prev[1]);
        prev = pt;
    }
    return len;
};

export interface CascadeProps {
    root?: CascadeRoot;
    cards?: CascadeCard[];
    accentColor?: string;

    // Layout
    cardWidth?: number;
    cardGap?: number;
    connectorHeight?: number;

    // Curves
    curveType?: "elbow" | "smooth";
    curve?: number; // 0 → sharp, 1 → fully rounded
    branchPoint?: number; // 0–1, where the horizontal rail sits (elbow only)
    curveWidth?: number;
    curveColor?: string;
    curveStyle?: "solid" | "dashed" | "dotted";
    dashLength?: number;
    dashGap?: number;
    curveFlow?: boolean;

    // Particles
    showParticles?: boolean;
    particleColor?: string;
    particleSpeed?: number;
    particleLength?: number;
    particleWeight?: number;
    particleRadius?: number;
    particleCount?: number;
    particleStagger?: number;
    particleDirection?: "down" | "up";
    particleGlow?: boolean;
    particleTrail?: boolean;
    uniformVelocity?: boolean;

    // Behaviour
    showEndpoints?: boolean;
    highlightOnHover?: boolean;
    animateIn?: boolean;
    paused?: boolean;
    onItemClick?: (card: CascadeCard, item: CascadeItem) => void;
}

export default function Cascade({
    root = defaultRoot,
    cards = defaultCards,
    accentColor = "#c026d3",

    cardWidth = 248,
    cardGap = 24,
    connectorHeight = 96,

    curveType = "elbow",
    curve = 0.6,
    branchPoint = 0.5,
    curveWidth = 1.25,
    curveColor = "",
    curveStyle = "dashed",
    dashLength = 5,
    dashGap = 5,
    curveFlow = true,

    showParticles = true,
    particleColor = "",
    particleSpeed = 2.4,
    particleLength = 14,
    particleWeight = 2.5,
    particleRadius = 1.25,
    particleCount = 1,
    particleStagger = 0.3,
    particleDirection = "down",
    particleGlow = true,
    particleTrail = true,
    uniformVelocity = true,

    showEndpoints = true,
    highlightOnHover = true,
    animateIn = true,
    paused = false,
    onItemClick,
}: CascadeProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const svgRef = useRef<SVGSVGElement>(null);
    const reduceMotion = useReducedMotion();
    const [hovered, setHovered] = useState<number | null>(null);

    const count = cards.length;
    const H = connectorHeight;
    const W = count * cardWidth + Math.max(0, count - 1) * cardGap;
    const startX = W / 2;
    const down = particleDirection === "down";
    const intro = animateIn && !reduceMotion;
    const baseDelay = intro ? 0.9 : 0; // particles start after the connectors draw in

    // Build every connector from the card count, so adding a card adds a curve
    const paths = useMemo(() => {
        const by = H * clamp(branchPoint, 0.1, 0.9);
        const c = clamp(curve, 0, 1);

        return cards.map((card, i) => {
            const x = i * (cardWidth + cardGap) + cardWidth / 2;
            const dx = x - startX;

            if (Math.abs(dx) < 0.5) {
                return { x, d: `M ${startX} 0 L ${x} ${H}`, length: H };
            }

            if (curveType === "smooth") {
                const pull = H * (0.15 + c * 0.85);
                const d = `M ${startX} 0 C ${startX} ${pull}, ${x} ${H - pull}, ${x} ${H}`;
                return { x, d, length: cubicLength([startX, 0], [startX, pull], [x, H - pull], [x, H]) };
            }

            const s = Math.sign(dx);
            const r = c * Math.min(Math.abs(dx) / 2, by, H - by);
            const d = [
                `M ${startX} 0`,
                `L ${startX} ${by - r}`,
                `Q ${startX} ${by} ${startX + s * r} ${by}`,
                `L ${x - s * r} ${by}`,
                `Q ${x} ${by} ${x} ${by + r}`,
                `L ${x} ${H}`,
            ].join(" ");
            const length = H - 2 * r + Math.abs(dx) - 2 * r + 2 * r * 1.1478;
            return { x, d, length };
        });
    }, [cards, cardWidth, cardGap, H, startX, branchPoint, curve, curveType]);

    const maxLength = Math.max(...paths.map((p) => p.length), 1);

    // Pause / resume SVG (SMIL) animations
    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;
        if (paused) svg.pauseAnimations();
        else svg.unpauseAnimations();
    }, [paused]);

    const dashArray =
        curveStyle === "dotted" ? `0 ${dashGap}` : curveStyle === "dashed" ? `${dashLength} ${dashGap}` : undefined;
    const dashPeriod = curveStyle === "dotted" ? dashGap : dashLength + dashGap;

    const colorFor = (card: CascadeCard) => particleColor || card.accent || accentColor;

    return (
        <div className="bg-white dark:bg-[#050505] flex items-center justify-center p-6 overflow-hidden transition-colors duration-300">
            <style>{`
                @keyframes cascade-flow-${uid} { to { stroke-dashoffset: ${down ? -dashPeriod * 4 : dashPeriod * 4}; } }
            `}</style>

            <div className=" overflow-x-auto max-w-7xl mx-auto">
                <div className="relative shrink-0 py-4 px-2" style={{ width: W + 16 }}>
                    {/* Root node */}
                    <motion.div
                        className="flex justify-center"
                        initial={intro ? { opacity: 0, y: -8 } : false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="relative inline-flex items-center gap-3 rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-950 pl-2 pr-5 py-2 shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-colors duration-300">
                            <NodeBrackets />
                            <span
                                className="flex h-9 w-9 items-center justify-center rounded-lg text-white"
                                style={{ background: accentColor }}
                            >
                                {root.icon}
                            </span>
                            <span className="text-[15px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                                {root.title}
                            </span>
                        </div>
                    </motion.div>

                    {/* Connectors + particles */}
                    <svg
                        ref={svgRef}
                        width={W}
                        height={H}
                        viewBox={`0 0 ${W} ${H}`}
                        fill="none"
                        className="block overflow-visible mx-auto"
                        aria-hidden="true"
                    >
                        <defs>
                            <clipPath id={`${uid}-reveal`}>
                                <motion.rect
                                    x={-40}
                                    y={-10}
                                    width={W + 80}
                                    initial={intro ? { height: 0 } : false}
                                    animate={{ height: H + 30 }}
                                    transition={{ duration: 0.6, delay: 0.25, ease: [0.65, 0, 0.35, 1] }}
                                />
                            </clipPath>
                            <filter id={`${uid}-glow`} x="-50%" y="-200%" width="200%" height="500%">
                                <feGaussianBlur stdDeviation="2" result="blur" />
                                <feMerge>
                                    <feMergeNode in="blur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                            {cards.map((card, i) => (
                                <linearGradient key={card.id} id={`${uid}-trail-${i}`} x1="0" x2="1" y1="0" y2="0">
                                    <stop offset="0" stopColor={colorFor(card)} stopOpacity="0" />
                                    <stop offset="0.6" stopColor={colorFor(card)} stopOpacity="0.7" />
                                    <stop offset="1" stopColor={colorFor(card)} stopOpacity="1" />
                                </linearGradient>
                            ))}
                        </defs>

                        <g clipPath={`url(#${uid}-reveal)`}>
                            {/* Base curves */}
                            {paths.map((p, i) => (
                                <path
                                    key={`base-${cards[i].id}`}
                                    d={p.d}
                                    strokeWidth={curveWidth}
                                    strokeDasharray={dashArray}
                                    strokeLinecap={curveStyle === "dotted" ? "round" : "butt"}
                                    className={
                                        curveColor
                                            ? ""
                                            : "stroke-neutral-300 dark:stroke-neutral-700 transition-colors duration-300"
                                    }
                                    style={{
                                        ...(curveColor ? { stroke: curveColor } : {}),
                                        ...(curveFlow && dashArray && !reduceMotion
                                            ? {
                                                animation: `cascade-flow-${uid} ${particleSpeed * 2}s linear infinite`,
                                                animationPlayState: paused ? "paused" : "running",
                                            }
                                            : {}),
                                    }}
                                />
                            ))}

                            {/* Hover highlight route */}
                            {highlightOnHover &&
                                paths.map((p, i) => (
                                    <path
                                        key={`hl-${cards[i].id}`}
                                        d={p.d}
                                        strokeWidth={curveWidth + 0.5}
                                        stroke={cards[i].accent || accentColor}
                                        strokeLinecap="round"
                                        style={{
                                            opacity: hovered === i ? 1 : 0,
                                            transition: "opacity 300ms ease",
                                        }}
                                    />
                                ))}

                            {/* Root junction */}
                            <circle cx={startX} cy={0} r={3} fill={accentColor} />

                            {/* Card endpoints, pulse when a particle lands */}
                            {showEndpoints &&
                                paths.map((p, i) => {
                                    const color = cards[i].accent || accentColor;
                                    const dur = uniformVelocity ? (particleSpeed * p.length) / maxLength : particleSpeed;
                                    const interval = dur / Math.max(1, particleCount);
                                    const begin = baseDelay + i * particleStagger + (down ? dur : 0);
                                    return (
                                        <g key={`end-${cards[i].id}`}>
                                            {showParticles && !reduceMotion && (
                                                <circle cx={p.x} cy={H} r={3} fill="none" stroke={color} strokeWidth={1} opacity={0}>
                                                    <animate attributeName="r" values="3;12;12" keyTimes="0;0.4;1" dur={`${interval}s`} begin={`${begin}s`} repeatCount="indefinite" />
                                                    <animate attributeName="opacity" values="0.7;0;0" keyTimes="0;0.4;1" dur={`${interval}s`} begin={`${begin}s`} repeatCount="indefinite" />
                                                </circle>
                                            )}
                                            <circle cx={p.x} cy={H} r={3} fill={color} />
                                        </g>
                                    );
                                })}

                            {/* Particles */}
                            {showParticles &&
                                !reduceMotion &&
                                paths.map((p, i) => {
                                    const dur = uniformVelocity ? (particleSpeed * p.length) / maxLength : particleSpeed;
                                    const n = Math.max(1, particleCount);
                                    return (
                                        <g
                                            key={`particles-${cards[i].id}`}
                                            filter={particleGlow ? `url(#${uid}-glow)` : undefined}
                                            style={{
                                                opacity: highlightOnHover && hovered !== null && hovered !== i ? 0.25 : 1,
                                                transition: "opacity 300ms ease",
                                            }}
                                        >
                                            {Array.from({ length: n }).map((_, k) => {
                                                const begin = `${baseDelay + i * particleStagger + (k * dur) / n}s`;
                                                return (
                                                    <rect
                                                        key={k}
                                                        width={particleLength}
                                                        height={particleWeight}
                                                        rx={particleRadius}
                                                        x={-particleLength / 2}
                                                        y={-particleWeight / 2}
                                                        fill={particleTrail ? `url(#${uid}-trail-${i})` : colorFor(cards[i])}
                                                        opacity={0}
                                                    >
                                                        <animateMotion
                                                            dur={`${dur}s`}
                                                            begin={begin}
                                                            repeatCount="indefinite"
                                                            path={p.d}
                                                            rotate={down ? "auto" : "auto-reverse"}
                                                            {...(down
                                                                ? {}
                                                                : { keyPoints: "1;0", keyTimes: "0;1", calcMode: "linear" })}
                                                        />
                                                        <animate
                                                            attributeName="opacity"
                                                            values="0;1;1;0"
                                                            keyTimes="0;0.08;0.9;1"
                                                            dur={`${dur}s`}
                                                            begin={begin}
                                                            repeatCount="indefinite"
                                                        />
                                                    </rect>
                                                );
                                            })}
                                        </g>
                                    );
                                })}
                        </g>
                    </svg>

                    {/* Cards */}
                    <div className="flex items-start mx-auto" style={{ width: W, gap: cardGap }}>
                        {cards.map((card, i) => {
                            const accent = card.accent || accentColor;
                            return (
                                <motion.div
                                    key={card.id}
                                    onMouseEnter={() => setHovered(i)}
                                    onMouseLeave={() => setHovered(null)}
                                    onFocus={() => setHovered(i)}
                                    onBlur={() => setHovered(null)}
                                    initial={intro ? { opacity: 0, filter: "blur(4px)", y: 12 } : false}
                                    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                                    transition={{ duration: 1.5, delay: intro ? 0.7 + i * 0.08 : 0, ease: [0.22, 1, 0.36, 1] }}
                                    className="shrink rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-950 p-1.5 transition-colors duration-300"
                                    style={
                                        {
                                            width: cardWidth,
                                            "--accent": accent,
                                            borderColor: hovered === i ? `color-mix(in srgb, ${accent} 45%, transparent)` : undefined,
                                        } as CSSProperties
                                    }
                                >
                                    <div
                                        className="flex items-center justify-between rounded-xl px-3.5 py-3"
                                        style={{ background: `color-mix(in srgb, ${accent} 9%, transparent)` }}
                                    >
                                        <span className="text-[15px] font-semibold tracking-tight" style={{ color: accent }}>
                                            {card.title}
                                        </span>
                                        <span className="text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
                                            {card.items.length}
                                        </span>
                                    </div>

                                    <ul className="mt-1.5 flex flex-col gap-0.5">
                                        {card.items.map((item) => (
                                            <li key={item.label}>
                                                <button
                                                    type="button"
                                                    onClick={() => onItemClick?.(card, item)}
                                                    className="group w-full flex items-center gap-3 rounded-lg px-2 py-1.5 text-left transition-colors duration-200 hover:bg-neutral-50 dark:hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                                                >
                                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-neutral-200 dark:border-white/10 text-neutral-500 dark:text-neutral-400 transition-colors duration-200 group-hover:text-[var(--accent)] group-hover:border-[var(--accent)]">
                                                        {item.icon}
                                                    </span>
                                                    <span className="truncate text-sm font-medium text-neutral-700 dark:text-neutral-300 transition-colors duration-200 group-hover:text-neutral-950 dark:group-hover:text-white">
                                                        {item.label}
                                                    </span>
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}