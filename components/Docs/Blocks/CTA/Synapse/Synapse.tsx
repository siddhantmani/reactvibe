"use client";

import { CSSProperties, ReactNode, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface CtaAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export interface IntegrationNode {
    id: string;
    label: string; // shown on hover
    icon: string; // SVG path data in a 24 × 24 box (stroke icon)
    x: number; // position in the 1280 × 600 map
    y: number;
    pulse?: string; // colour of a pulse travelling to the centre; leave out for none
    ring?: boolean; // pulsing ring around the node
}

const ICONS = {
    mail: "M3 5h18v14H3z M3 7l9 6 9-6",
    git: "M6 3v12 M18 9a3 3 0 1 0 0-.01 M6 21a3 3 0 1 0 0-.01 M18 9a9 9 0 0 1-9 9",
    calendar: "M4 5h16v16H4z M4 10h16 M9 3v4 M15 3v4",
    database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6",
    doc: "M6 3h9l4 4v14H6z M14 3v5h5",
    cloud: "M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z",
    chat: "M21 12a8 8 0 0 1-11.8 7L3 21l2-6.2A8 8 0 1 1 21 12z",
    card: "M3 6h18v12H3z M3 10h18",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9 M10 21h4",
    hash: "M9 3L7 21 M17 3l-2 18 M4 8h16 M3 16h16",
    stack: "M12 2l9 5-9 5-9-5z M3 12l9 5 9-5 M3 17l9 5 9-5",
};

// Every tool on the map. Each one gets a curved link to the centre automatically.
export const defaultNodes: IntegrationNode[] = [
    { id: "mail", label: "Email", icon: ICONS.mail, x: 90, y: 150, pulse: "#f472b6" },
    { id: "git", label: "Git", icon: ICONS.git, x: 330, y: 230, ring: true },
    { id: "calendar", label: "Calendar", icon: ICONS.calendar, x: 210, y: 330, pulse: "#38bdf8" },
    { id: "database", label: "Database", icon: ICONS.database, x: 330, y: 440 },
    { id: "docs", label: "Docs", icon: ICONS.doc, x: 90, y: 520, pulse: "#a3e635" },
    { id: "cloud", label: "Cloud storage", icon: ICONS.cloud, x: 1190, y: 150 },
    { id: "chat", label: "Chat", icon: ICONS.chat, x: 950, y: 230, pulse: "#fbbf24", ring: true },
    { id: "payments", label: "Payments", icon: ICONS.card, x: 1070, y: 330 },
    { id: "alerts", label: "Alerts", icon: ICONS.bell, x: 950, y: 440, pulse: "#f472b6" },
    { id: "team", label: "Team chat", icon: ICONS.hash, x: 1190, y: 520 },
];

const Arrow = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
        <path d="M5 12h14 M13 6l6 6-6 6" />
    </svg>
);

export interface SynapseProps {
    eyebrow?: string;
    title?: ReactNode;
    description?: ReactNode;
    accentColor?: string; // centre tile and focus ring
    centerIcon?: string; // SVG path data for the centre tile

    // Actions
    primaryAction?: CtaAction | null;
    secondaryAction?: CtaAction | null;
    showArrow?: boolean;

    // Map
    nodes?: IntegrationNode[];
    pulseSpeed?: number; // seconds for a pulse to reach the centre
    showLabels?: boolean; // node name on hover
    titleFont?: string; // font for the heading (an elegant serif by default)

    // Layout
    minHeight?: number;
    animate?: boolean;
}

const CX = 640;
const CY = 330;

export default function Synapse({
    eyebrow = "Integrations",
    title = "Fits right into your stack",
    description = "Connect the tools you already use and keep every workflow in sync.",
    accentColor = "#c026d3",
    centerIcon = ICONS.stack,

    primaryAction = { label: "Connect your tools", href: "#" },
    secondaryAction = { label: "See all integrations", href: "#" },
    showArrow = true,

    nodes = defaultNodes,
    pulseSpeed = 2.6,
    showLabels = true,
    titleFont = "'Instrument Serif', 'Iowan Old Style', Georgia, serif",

    minHeight = 600,
    animate = true,
}: SynapseProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [hovered, setHovered] = useState<string | null>(null);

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
            className={`group pointer-events-auto inline-flex h-12 items-center gap-2 rounded-xl px-5 text-[15px] no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1c1b1a] ${primary
                ? "font-semibold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
                : "font-medium border border-stone-300 bg-white/70 text-neutral-900 backdrop-blur hover:bg-white dark:border-white/15 dark:bg-transparent dark:text-stone-100 dark:hover:bg-white/[0.06]"
                }`}
            style={ring}
        >
            {a.label}
            {primary && showArrow && <Arrow />}
        </a>
    );

    const curve = (n: IntegrationNode) => {
        const mx = (n.x + CX) / 2;
        return `M ${n.x} ${n.y} C ${mx} ${n.y}, ${mx} ${CY}, ${CX} ${CY}`;
    };

    return (
        <section
            className={`synapse-${uid} relative flex w-full flex-col items-center justify-between overflow-hidden px-6 py-14 transition-colors duration-300`}
            style={{ minHeight }}
        >
            <style>{`
                .synapse-${uid} { background: #fafaf9; color: #1c1917; --i-node: #ffffff; --i-node-stroke: rgba(0,0,0,0.1); --i-icon: #292524; --i-link: rgba(0,0,0,0.14); --i-muted: #57534e; --i-desc: #44403c; }
                .dark .synapse-${uid} { background: #1c1b1a; color: #fafaf9; --i-node: #232220; --i-node-stroke: rgba(255,255,255,0.08); --i-icon: #f5f5f4; --i-link: rgba(255,255,255,0.14); --i-muted: #a8a29e; --i-desc: #d6d3d1; }
            `}</style>

            {/* The map */}
            <motion.svg
                viewBox="0 0 1280 600"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
                fill="none"
                aria-label="Connected tools"
                role="img"
                initial={motionOn ? { opacity: 0 } : false}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                {/* Dashed links */}
                {nodes.map((n) => {
                    const lit = hovered === n.id;
                    return (
                        <path
                            key={`link-${n.id}`}
                            d={curve(n)}
                            stroke={lit ? n.pulse ?? accentColor : "var(--i-link)"}
                            strokeWidth={lit ? 1.8 : 1.3}
                            strokeDasharray={lit ? undefined : "4 6"}
                            style={{ transition: "stroke 250ms ease, stroke-width 250ms ease" }}
                        />
                    );
                })}

                {/* Coloured links with travelling pulses */}
                {nodes
                    .filter((n) => n.pulse)
                    .map((n, i) => (
                        <g key={`pulse-${n.id}`}>
                            <path d={curve(n)} stroke={n.pulse} strokeWidth={1.6} strokeDasharray="4 6" opacity={0.9} />
                            {motionOn && (
                                <circle r={4} fill={n.pulse} style={{ filter: `drop-shadow(0 0 6px ${n.pulse})` }}>
                                    <animateMotion dur={`${pulseSpeed + i * 0.2}s`} begin={`${i * 0.3}s`} repeatCount="indefinite" path={curve(n)} />
                                </circle>
                            )}
                        </g>
                    ))}

                {/* Nodes */}
                {nodes.map((n) => {
                    const lit = hovered === n.id;
                    const labelBelow = n.y < CY;
                    return (
                        <g
                            key={`node-${n.id}`}
                            tabIndex={0}
                            role="img"
                            aria-label={n.label}
                            onMouseEnter={() => setHovered(n.id)}
                            onMouseLeave={() => setHovered(null)}
                            onFocus={() => setHovered(n.id)}
                            onBlur={() => setHovered(null)}
                            style={{ cursor: "default", outline: "none" }}
                        >
                            {n.ring && (
                                <circle cx={n.x} cy={n.y} r={34} fill="none" stroke={n.pulse ?? accentColor} strokeWidth={1.5} opacity={0.8}>
                                    {motionOn && <animate attributeName="r" values="30;40;30" dur="2.4s" repeatCount="indefinite" />}
                                </circle>
                            )}
                            <circle
                                cx={n.x}
                                cy={n.y}
                                r={lit ? 31 : 28}
                                fill="var(--i-node)"
                                stroke={lit ? n.pulse ?? accentColor : "var(--i-node-stroke)"}
                                style={{ transition: "r 200ms ease, stroke 200ms ease" }}
                            />
                            <g transform={`translate(${n.x - 11} ${n.y - 11}) scale(0.92)`}>
                                <path d={n.icon} stroke="var(--i-icon)" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
                            </g>
                            {showLabels && (
                                <text
                                    x={n.x}
                                    y={labelBelow ? n.y + 52 : n.y - 42}
                                    textAnchor="middle"
                                    style={{ fontSize: 13, fill: "var(--i-muted)", opacity: lit ? 1 : 0, transition: "opacity 200ms ease" }}
                                >
                                    {n.label}
                                </text>
                            )}
                        </g>
                    );
                })}

                {/* Centre tile */}
                <rect x={CX - 50} y={CY - 50} width={100} height={100} rx={22} fill={accentColor} style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.35))" }} />
                <g transform={`translate(${CX - 18} ${CY - 18}) scale(1.5)`}>
                    <path d={centerIcon} stroke="#ffffff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </g>
            </motion.svg>

            {/* Heading */}
            <div className="pointer-events-none relative flex max-w-[36rem] flex-col items-center gap-3.5 text-center">
                {eyebrow && (
                    <motion.span className="text-[13px]" style={{ color: "var(--i-muted)" }} {...fade(0.1)}>
                        {eyebrow}
                    </motion.span>
                )}
                <motion.h2 className="m-0 text-[clamp(60px,7vw,60px)] font-normal leading-none tracking-[-0.02em]" style={{ fontFamily: titleFont }} {...fade(0.2)}>
                    {title}
                </motion.h2>
                {description && (
                    <motion.p className="m-0 text-base leading-relaxed" style={{ color: "var(--i-desc)" }} {...fade(0.3)}>
                        {description}
                    </motion.p>
                )}
            </div>

            {/* Actions at the bottom */}
            {(primaryAction || secondaryAction) && (
                <motion.div className="pointer-events-none relative flex flex-wrap justify-center gap-2.5" {...fade(0.4)}>
                    {primaryAction && renderAction(primaryAction, true)}
                    {secondaryAction && renderAction(secondaryAction, false)}
                </motion.div>
            )}
        </section>
    );
}