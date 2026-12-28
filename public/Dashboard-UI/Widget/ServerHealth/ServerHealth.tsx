"use client";

import { CSSProperties, ReactNode, useEffect, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

export interface ServerMetric {
    id: string;
    label: string; // e.g. "CPU"
    value: number; // 0–100 (%)
    detail?: string; // small line under the label, e.g. "8 cores"
    warnAt?: number; // overrides the card's warnAt for this metric
    criticalAt?: number; // overrides the card's criticalAt for this metric
}

export interface ServerMeta {
    label: string;
    value: string;
}

// Each gauge on screen is one entry here
export const defaultMetrics: ServerMetric[] = [
    { id: "cpu", label: "CPU", value: 42, detail: "8 cores" },
    { id: "memory", label: "Memory", value: 71, detail: "11.4 / 16 GB" },
    { id: "disk", label: "Disk", value: 88, detail: "440 / 500 GB" },
];

// Each row under the gauges is one entry here
export const defaultMeta: ServerMeta[] = [
    { label: "Region", value: "eu-central-1" },
    { label: "Uptime", value: "23d 4h" },
    { label: "Load avg", value: "1.24 · 1.08 · 0.97" },
];

function AnimatedPercent({ value, run }: { value: number; run: boolean }) {
    const mv = useMotionValue(run ? 0 : value);
    const text = useTransform(mv, (v) => `${Math.round(v)}%`);
    useEffect(() => {
        if (!run) {
            mv.set(value);
            return;
        }
        const c = animate(mv, value, { duration: 0.9, ease: [0.22, 1, 0.36, 1] });
        return () => c.stop();
    }, [value, run, mv]);
    return (
        <span className="inline-grid tabular-nums">
            <span className="invisible col-start-1 row-start-1" aria-hidden="true">
                100%
            </span>
            <motion.span className="col-start-1 row-start-1 text-center">{text}</motion.span>
        </span>
    );
}

type Level = "ok" | "warn" | "critical";

export interface ServerHealthProps {
    name?: string;
    icon?: ReactNode;
    metrics?: ServerMetric[];
    meta?: ServerMeta[];
    accentColor?: string;

    // Thresholds
    warnAt?: number;
    criticalAt?: number;
    warnColor?: string;
    criticalColor?: string;
    statusText?: string; // overrides the automatic status

    // Gauges
    gaugeSize?: number;
    gaugeThickness?: number;
    gaugeSweep?: number;

    // Live
    simulate?: boolean;
    simulateInterval?: number;

    // Content
    showStatus?: boolean;
    showMeta?: boolean;

    // Card
    width?: number;
    animate?: boolean;
    onMetricClick?: (metric: ServerMetric) => void;
}

export default function ServerHealth({
    name = "prod-api-01",
    icon,
    metrics = defaultMetrics,
    meta = defaultMeta,
    accentColor = "#0891b2",

    warnAt = 80,
    criticalAt = 95,
    warnColor = "#f59e0b",
    criticalColor = "#dc2626",
    statusText,

    gaugeSize = 76,
    gaugeThickness = 7,
    gaugeSweep = 270,

    simulate = false,
    simulateInterval = 2,

    showStatus = true,
    showMeta = true,

    width = 400,
    animate: animateProp = true,
    onMetricClick,
}: ServerHealthProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;

    // Values follow the props; the demo can jitter them a little
    const [values, setValues] = useState(metrics);
    useEffect(() => setValues(metrics), [metrics]);
    useEffect(() => {
        if (!simulate || reduceMotion) return;
        const id = setInterval(() => {
            setValues((list) =>
                list.map((m) => {
                    const swing = m.id === "disk" ? 0.4 : m.id === "memory" ? 2 : 9; // CPU moves most, disk barely
                    const next = Math.max(1, Math.min(99, m.value + (Math.random() * 2 - 1) * swing));
                    return { ...m, value: Math.round(next) };
                })
            );
        }, simulateInterval * 1000);
        return () => clearInterval(id);
    }, [simulate, reduceMotion, simulateInterval]);

    const levelOf = (m: ServerMetric): Level =>
        m.value >= (m.criticalAt ?? criticalAt) ? "critical" : m.value >= (m.warnAt ?? warnAt) ? "warn" : "ok";
    const colorOf = (level: Level) => (level === "critical" ? criticalColor : level === "warn" ? warnColor : accentColor);

    // Header status comes from the worst metric
    const worst = values.reduce<{ m: ServerMetric | null; level: Level }>(
        (acc, m) => {
            const level = levelOf(m);
            const rank = { ok: 0, warn: 1, critical: 2 };
            return rank[level] > rank[acc.level] ? { m, level } : acc;
        },
        { m: null, level: "ok" }
    );
    const status =
        statusText ??
        (worst.level === "ok"
            ? "Healthy"
            : worst.level === "warn"
                ? `${worst.m?.label} at ${Math.round(worst.m?.value ?? 0)}%`
                : `${worst.m?.label} critical · ${Math.round(worst.m?.value ?? 0)}%`);
    const statusColor = worst.level === "ok" ? "#16a34a" : colorOf(worst.level);

    // gauge geometry
    const r = (gaugeSize - gaugeThickness) / 2;
    const c = 2 * Math.PI * r;
    const sweep = Math.min(360, Math.max(90, gaugeSweep));
    const arc = (c * sweep) / 360;
    const rotate = 90 + (360 - sweep) / 2; // opening at the bottom

    return (
        <motion.div
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-5 text-neutral-900 dark:text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)] transition-colors duration-300"
            style={{ width: "100%", maxWidth: width }}
            initial={motionOn ? { opacity: 0, filter: "blur(4px)", y: 8 } : false}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <span className="flex min-w-0 items-center gap-2 text-sm font-semibold">
                    {icon && <span className="text-neutral-500 dark:text-neutral-400">{icon}</span>}
                    <span className="truncate font-mono">{name}</span>
                </span>
                {showStatus && (
                    <span className="flex shrink-0 items-center gap-2 text-xs font-medium text-neutral-700 dark:text-neutral-300" aria-live="polite">
                        <span className="relative inline-block h-2 w-2">
                            {motionOn && (
                                <span className="absolute inset-0 animate-ping rounded-full" style={{ background: statusColor, animationDuration: "1.8s" }} />
                            )}
                            <span className="absolute inset-0 rounded-full" style={{ background: statusColor }} />
                        </span>
                        {status}
                    </span>
                )}
            </div>

            {/* Gauges */}
            <div className="flex flex-wrap justify-around gap-x-2 gap-y-4">
                {values.map((m, i) => {
                    const level = levelOf(m);
                    const color = colorOf(level);
                    const filled = arc * (Math.min(100, Math.max(0, m.value)) / 100);
                    return (
                        <button
                            key={m.id}
                            type="button"
                            onClick={() => onMetricClick?.(m)}
                            className="flex min-w-[90px] flex-1 flex-col items-center gap-1.5 rounded-xl py-1 transition-colors hover:bg-neutral-50 dark:hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2"
                            style={{ "--tw-ring-color": accentColor } as CSSProperties}
                            aria-label={`${m.label} ${Math.round(m.value)}%${m.detail ? `, ${m.detail}` : ""}`}
                        >
                            <span className="relative" style={{ width: gaugeSize, height: gaugeSize }}>
                                <svg width={gaugeSize} height={gaugeSize} viewBox={`0 0 ${gaugeSize} ${gaugeSize}`} style={{ transform: `rotate(${rotate}deg)` }} aria-hidden="true">
                                    <circle
                                        cx={gaugeSize / 2}
                                        cy={gaugeSize / 2}
                                        r={r}
                                        fill="none"
                                        strokeWidth={gaugeThickness}
                                        strokeLinecap="round"
                                        strokeDasharray={`${arc} ${c}`}
                                        className="stroke-neutral-100 dark:stroke-white/[0.06]"
                                    />
                                    <motion.circle
                                        cx={gaugeSize / 2}
                                        cy={gaugeSize / 2}
                                        r={r}
                                        fill="none"
                                        strokeWidth={gaugeThickness}
                                        strokeLinecap="round"
                                        strokeDasharray={`${arc} ${c}`}
                                        initial={motionOn ? { strokeDashoffset: arc, stroke: color } : false}
                                        animate={{ strokeDashoffset: arc - filled, stroke: color }}
                                        transition={{ duration: 0.9, delay: motionOn ? i * 0.08 : 0, ease: [0.22, 1, 0.36, 1] }}
                                    />
                                </svg>
                                <span className="absolute inset-0 flex items-center justify-center text-base font-bold">
                                    <AnimatedPercent value={m.value} run={motionOn} />
                                </span>
                            </span>
                            <span className="text-xs font-semibold">{m.label}</span>
                            {m.detail && <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">{m.detail}</span>}
                        </button>
                    );
                })}
            </div>

            {/* Meta */}
            {showMeta && meta.length > 0 && (
                <dl className="m-0 flex flex-col gap-2 border-t border-neutral-100 dark:border-white/[0.06] pt-3">
                    {meta.map((row) => (
                        <div key={row.label} className="flex justify-between gap-3 text-[13px]">
                            <dt className="text-neutral-500 dark:text-neutral-400">{row.label}</dt>
                            <dd className="m-0 font-mono text-xs text-neutral-900 dark:text-neutral-100">{row.value}</dd>
                        </div>
                    ))}
                </dl>
            )}
        </motion.div>
    );
}