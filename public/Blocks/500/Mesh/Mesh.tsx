"use client";

import { CSSProperties, ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export interface MeshService {
    id: string;
    label: string;
    x: number; // position in the 520 × 250 map
    y: number;
    status?: "up" | "degraded" | "down";
    latency?: string; // shown on hover, e.g. "42 ms"
}

export interface MeshCore {
    label: string; // text inside the broken node
    status: string; // text under it
}

// The services around the broken one. Each gets a link to the centre.
export const defaultServices: MeshService[] = [
    { id: "auth", label: "auth", x: 90, y: 50, status: "up", latency: "38 ms" },
    { id: "db", label: "db", x: 80, y: 190, status: "up", latency: "12 ms" },
    { id: "cache", label: "cache", x: 440, y: 46, status: "up", latency: "3 ms" },
    { id: "queue", label: "queue", x: 450, y: 190, status: "degraded", latency: "410 ms" },
    { id: "cdn", label: "cdn", x: 260, y: 18, status: "up", latency: "21 ms" },
    { id: "search", label: "search", x: 190, y: 224, status: "up", latency: "64 ms" },
    { id: "mail", label: "mail", x: 340, y: 222, status: "up", latency: "88 ms" },
];

export const defaultCore: MeshCore = { label: "500", status: "api · down" };

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

export interface MeshProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string; // the broken node, its links and the label
    healthyColor?: string;
    degradedColor?: string;

    // Map
    services?: MeshService[];
    core?: MeshCore;
    packetSpeed?: number; // seconds for a packet to try and bounce back
    showPackets?: boolean;
    showPulse?: boolean;

    // Error details
    errorId?: string;
    errorLabel?: string;
    showCopy?: boolean;

    // Actions
    onRetry?: () => void;
    retryLabel?: string;
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Page
    minHeight?: string | number;
    height?: string | number;
    animate?: boolean;
    preview?: boolean;
}

export default function Mesh({
    code = "500",
    eyebrow = "ERROR 500",
    title = "A link in our system broke",
    description = "Everything around it is still running, but the part that handles this request isn’t answering. We’re rerouting now.",
    accentColor = "#ef4444",
    healthyColor = "#22c55e",
    degradedColor = "#f59e0b",

    services = defaultServices,
    core = defaultCore,
    packetSpeed = 2.2,
    showPackets = true,
    showPulse = true,

    errorId,
    errorLabel = "Error ID",
    showCopy = true,

    onRetry,
    retryLabel = "Try again",
    secondaryAction = { label: "Check status", href: "#" },
    links = defaultLinks,

    minHeight = "100dvh",
    height,
    animate = true,
    preview = false,
}: MeshProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [hovered, setHovered] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const retry = () => (onRetry ? onRetry() : window.location.reload());
    const copyId = async () => {
        if (!errorId) return;
        try {
            await navigator.clipboard.writeText(errorId);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
        } catch {
            /* clipboard not available */
        }
    };

    const CX = 260;
    const CY = 120;
    const statusColor = (s?: MeshService["status"]) => (s === "down" ? accentColor : s === "degraded" ? degradedColor : healthyColor);
    const hoveredService = services.find((s) => s.id === hovered);

    // fit to height 
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [fitScale, setFitScale] = useState(1);
    useIsoLayoutEffect(() => {
        const section = sectionRef.current;
        const content = contentRef.current;
        if (!section || !content || height === undefined) {
            setFitScale(1);
            return;
        }
        const measure = () => {
            const cs = getComputedStyle(section);
            const available = section.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
            const natural = content.offsetHeight;
            setFitScale(natural > 0 ? Math.min(1, available / natural) : 1);
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(section);
        ro.observe(content);
        return () => ro.disconnect();
    }, [height, preview]);

    // shared bits 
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
    const ring = { "--tw-ring-color": accentColor } as CSSProperties;
    const mono = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" };

    return (
        <section
            ref={sectionRef}
            className={`mesh-${uid} relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100 ${preview ? "py-8" : "py-16"
                }`}
            style={height !== undefined ? { height, minHeight: 0 } : { minHeight: preview ? "100%" : minHeight }}
        >
            <style>{`
                @keyframes mesh-flicker-${uid} { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0.15; } }
                .mesh-${uid} { --m-link: rgba(0,0,0,0.14); --m-node: #ffffff; --m-node-stroke: rgba(0,0,0,0.18); --m-core: #fef2f2; --m-core-text: #991b1b; --m-packet: #52525b; }
                .dark .mesh-${uid} { --m-link: rgba(255,255,255,0.14); --m-node: #0c0c0e; --m-node-stroke: rgba(255,255,255,0.2); --m-core: #140607; --m-core-text: #fecaca; --m-packet: #e4e4e7; }
            `}</style>

            <div
                ref={contentRef}
                className={`relative flex w-full flex-col items-center ${preview ? "gap-5" : "gap-8"}`}
                style={fitScale < 1 ? { transform: `scale(${fitScale})`, transformOrigin: "center" } : undefined}
            >
                {/* System map */}
                <motion.div className="relative w-full" style={{ maxWidth: preview ? 340 : 520 }} {...fade(0)}>
                    <svg viewBox="0 0 520 250" className="block h-auto w-full overflow-visible" aria-label="System status map">
                        {/* Links to the broken node */}
                        {services.map((s, i) => {
                            const d = `M ${s.x} ${s.y} L ${CX} ${CY}`;
                            const lit = hovered === s.id;
                            return (
                                <g key={`link-${s.id}`}>
                                    <path d={d} stroke="var(--m-link)" strokeWidth={lit ? 2 : 1.2} />
                                    <path
                                        d={d}
                                        stroke={accentColor}
                                        strokeWidth={1.2}
                                        strokeDasharray="3 5"
                                        style={
                                            motionOn
                                                ? { animation: `mesh-flicker-${uid} ${0.6 + i * 0.13}s steps(1) infinite`, animationDelay: `${i * 0.2}s` }
                                                : { opacity: 0.6 }
                                        }
                                    />
                                </g>
                            );
                        })}

                        {/* Packets that try to reach the centre and bounce back */}
                        {motionOn &&
                            showPackets &&
                            services.map((s, i) => {
                                const mx = s.x + (CX - s.x) * 0.62;
                                const my = s.y + (CY - s.y) * 0.62;
                                return (
                                    <circle key={`packet-${s.id}`} r={3} fill="var(--m-packet)">
                                        <animateMotion
                                            dur={`${packetSpeed}s`}
                                            begin={`${i * 0.35}s`}
                                            repeatCount="indefinite"
                                            path={`M ${s.x} ${s.y} L ${mx} ${my}`}
                                            keyPoints="0;1;0"
                                            keyTimes="0;0.55;1"
                                            calcMode="linear"
                                        />
                                    </circle>
                                );
                            })}

                        {/* Healthy services */}
                        {services.map((s) => {
                            const lit = hovered === s.id;
                            const below = s.y < CY;
                            return (
                                <g
                                    key={`node-${s.id}`}
                                    tabIndex={0}
                                    role="img"
                                    aria-label={`${s.label}: ${s.status ?? "up"}${s.latency ? `, ${s.latency}` : ""}`}
                                    onMouseEnter={() => setHovered(s.id)}
                                    onMouseLeave={() => setHovered(null)}
                                    onFocus={() => setHovered(s.id)}
                                    onBlur={() => setHovered(null)}
                                    style={{ cursor: "default", outline: "none" }}
                                >
                                    <circle cx={s.x} cy={s.y} r={lit ? 18 : 16} fill="var(--m-node)" stroke={lit ? statusColor(s.status) : "var(--m-node-stroke)"} style={{ transition: "r 200ms ease" }} />
                                    <circle cx={s.x} cy={s.y} r={3} fill={statusColor(s.status)} />
                                    <text x={s.x} y={below ? s.y + 30 : s.y - 24} textAnchor="middle" className="fill-neutral-500 dark:fill-neutral-400" style={{ ...mono, fontSize: 10 }}>
                                        {s.label}
                                    </text>
                                </g>
                            );
                        })}

                        {/* The broken node */}
                        {showPulse && motionOn && (
                            <circle cx={CX} cy={CY} r={30} fill="none" stroke={accentColor}>
                                <animate attributeName="r" values="30;58" dur="1.8s" repeatCount="indefinite" />
                                <animate attributeName="opacity" values="0.6;0" dur="1.8s" repeatCount="indefinite" />
                            </circle>
                        )}
                        <circle cx={CX} cy={CY} r={30} fill="var(--m-core)" stroke={accentColor} strokeWidth={1.5} />
                        <text x={CX} y={CY + 5} textAnchor="middle" style={{ fontSize: 16, fontWeight: 700, fill: "var(--m-core-text)" }}>
                            {core.label}
                        </text>
                        <text x={CX} y={CY + 50} textAnchor="middle" style={{ ...mono, fontSize: 10, fill: accentColor }}>
                            {core.status}
                        </text>
                    </svg>

                    {/* Hover detail, in a fixed spot so the page never jumps */}
                    <div className="mt-1 h-4 text-center font-mono text-[11px] text-neutral-500 dark:text-neutral-400" aria-live="polite">
                        {hoveredService && (
                            <>
                                <span className="text-neutral-900 dark:text-neutral-100">{hoveredService.label}</span> ·{" "}
                                <span style={{ color: statusColor(hoveredService.status) }}>
                                    {hoveredService.status === "down" ? "down" : hoveredService.status === "degraded" ? "slow" : "healthy"}
                                </span>
                                {hoveredService.latency && <> · {hoveredService.latency}</>}
                            </>
                        )}
                    </div>
                </motion.div>

                {/* Text */}
                <motion.div className="relative flex max-w-[30rem] flex-col items-center gap-3.5 text-center" {...fade(0.1)}>
                    {eyebrow && (
                        <span className="font-mono text-xs tracking-[0.08em] text-red-600 dark:text-[var(--mesh-accent)]" style={{ ["--mesh-accent" as string]: accentColor }}>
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
                <motion.div className="relative flex flex-wrap justify-center gap-2.5" {...fade(0.2)}>
                    <button type="button" onClick={retry} className={actionClass(true)} style={ring}>
                        {retryLabel}
                    </button>
                    {secondaryAction && (
                        <a
                            href={secondaryAction.href ?? "#"}
                            onClick={(e) => {
                                if (!secondaryAction.href) e.preventDefault();
                                secondaryAction.onClick?.();
                            }}
                            className={actionClass(false)}
                            style={ring}
                        >
                            {secondaryAction.label}
                        </a>
                    )}
                </motion.div>

                {/* Optional error ID */}
                {errorId && (
                    <motion.div className="relative flex items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-400" {...fade(0.25)}>
                        <span>
                            {errorLabel} <span className="text-neutral-700 dark:text-neutral-300">{errorId}</span>
                        </span>
                        {showCopy && (
                            <button
                                type="button"
                                onClick={copyId}
                                className="rounded-md px-1.5 py-0.5 font-sans text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 dark:text-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-neutral-100"
                                style={ring}
                                aria-live="polite"
                            >
                                {copied ? "Copied" : "Copy"}
                            </button>
                        )}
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
            </div>
        </section>
    );
}