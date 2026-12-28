"use client";

import { CSSProperties, PointerEvent, ReactNode, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface KpiPeriod {
    id: string; // tab label, e.g. "30d"
    value: number; // current value
    previous: number; // value for the previous period, used for the change badge
    points: number[]; // sparkline values, oldest → newest
    pointLabels?: string[]; // one label per point (tooltip + axis)
    comparison?: string; // e.g. "vs. previous 30 days"
}

// Builds "Nov 12"-style labels going back from today
const dayLabels = (count: number, stepDays: number, end = new Date(2026, 10, 12)) =>
    Array.from({ length: count }, (_, i) => {
        const d = new Date(end);
        d.setDate(end.getDate() - (count - 1 - i) * stepDays);
        return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    });

export const defaultPeriods: KpiPeriod[] = [
    {
        id: "7d",
        value: 12480,
        previous: 11920,
        points: [1620, 1710, 1680, 1790, 1850, 1820, 1990],
        pointLabels: dayLabels(7, 1),
        comparison: "vs. previous 7 days",
    },
    {
        id: "30d",
        value: 48210,
        previous: 42890,
        points: [1380, 1450, 1420, 1530, 1500, 1610, 1570, 1660, 1710, 1650, 1760, 1840, 1800, 1910, 1970, 1940, 2050, 2120],
        pointLabels: dayLabels(18, 2),
        comparison: "vs. previous 30 days",
    },
    {
        id: "90d",
        value: 131540,
        previous: 118300,
        points: [9200, 9600, 9400, 9900, 10300, 10100, 10800, 11200, 10900, 11600, 12100, 12400, 12900],
        pointLabels: dayLabels(13, 7),
        comparison: "vs. previous 90 days",
    },
];

// Smooth line through every point (Catmull-Rom converted to cubic Béziers)
const smoothPath = (pts: [number, number][]) => {
    if (pts.length < 2) return "";
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i - 1] ?? pts[i];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[i + 2] ?? p2;
        const c1x = p1[0] + (p2[0] - p0[0]) / 6;
        const c1y = p1[1] + (p2[1] - p0[1]) / 6;
        const c2x = p2[0] - (p3[0] - p1[0]) / 6;
        const c2y = p2[1] - (p3[1] - p1[1]) / 6;
        d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
    }
    return d;
};
const linearPath = (pts: [number, number][]) => pts.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ");

const Arrow = ({ up }: { up: boolean }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3" aria-hidden="true">
        <path d={up ? "M12 19V5 M5 12l7-7 7 7" : "M12 5v14 M5 12l7 7 7-7"} />
    </svg>
);

export interface KPIStatCardProps {
    title?: string;
    icon?: ReactNode;
    periods?: KpiPeriod[];
    defaultPeriod?: string;
    accentColor?: string;

    // Value
    prefix?: string;
    suffix?: string;
    decimals?: number;
    locale?: string;
    countUp?: boolean;

    // Change badge
    showDelta?: boolean;
    deltaFormat?: "percent" | "absolute";
    invertDelta?: boolean;

    // Sparkline
    showSparkline?: boolean;
    sparklineHeight?: number;
    curve?: "smooth" | "linear";
    lineWidth?: number;
    showArea?: boolean;
    showEndDot?: boolean;
    showTooltip?: boolean;
    showAxisLabels?: boolean;

    // Card
    width?: number;
    showTabs?: boolean;
    animate?: boolean;
    onPeriodChange?: (period: KpiPeriod) => void;
}

export default function KPIStatCard({
    title = "Active users",
    icon,
    periods = defaultPeriods,
    defaultPeriod = "30d",
    accentColor = "#4f46e5",

    prefix = "",
    suffix = "",
    decimals = 0,
    locale = "en-US",
    countUp = true,

    showDelta = true,
    deltaFormat = "percent",
    invertDelta = false,

    showSparkline = true,
    sparklineHeight = 96,
    curve = "smooth",
    lineWidth = 2,
    showArea = true,
    showEndDot = true,
    showTooltip = true,
    showAxisLabels = true,

    width = 360,
    showTabs = true,
    animate: animateProp = true,
    onPeriodChange,
}: KPIStatCardProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;

    const [periodId, setPeriodId] = useState(
        periods.some((p) => p.id === defaultPeriod) ? defaultPeriod : periods[0]?.id
    );
    const period = periods.find((p) => p.id === periodId) ?? periods[0];

    // value with count-up 
    const fmt = useMemo(
        () => new Intl.NumberFormat(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }),
        [locale, decimals]
    );
    const [shown, setShown] = useState(countUp && motionOn ? 0 : period.value);
    const shownRef = useRef(shown);
    useEffect(() => {
        if (!countUp || !motionOn) {
            setShown(period.value);
            shownRef.current = period.value;
            return;
        }
        const controls = animate(shownRef.current, period.value, {
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (v) => {
                shownRef.current = v;
                setShown(v);
            },
        });
        return () => controls.stop();
    }, [period.value, countUp, motionOn]);

    // change badge 
    const diff = period.value - period.previous;
    const pct = period.previous ? (diff / period.previous) * 100 : 0;
    const up = diff >= 0;
    const good = invertDelta ? !up : up;
    const deltaText =
        deltaFormat === "percent"
            ? `${Math.abs(pct).toFixed(1)}%`
            : `${prefix}${fmt.format(Math.abs(diff))}${suffix}`;

    // sparkline geometry 
    const chartRef = useRef<HTMLDivElement>(null);
    const [chartW, setChartW] = useState(width - 40);
    useIsoLayoutEffect(() => {
        const el = chartRef.current;
        if (!el) return;
        const ro = new ResizeObserver(([entry]) => setChartW(entry.contentRect.width));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    const pad = 6; // room for the end dot
    const coords = useMemo<[number, number][]>(() => {
        const pts = period.points;
        if (!pts.length) return [];
        const min = Math.min(...pts);
        const max = Math.max(...pts);
        const span = max - min || 1;
        return pts.map((v, i) => [
            pts.length === 1 ? chartW / 2 : pad + (i / (pts.length - 1)) * (chartW - pad * 2),
            pad + (1 - (v - min) / span) * (sparklineHeight - pad * 2),
        ]);
    }, [period.points, chartW, sparklineHeight]);

    const line = curve === "smooth" ? smoothPath(coords) : linearPath(coords);
    const area = coords.length > 1 ? `${line} L ${coords[coords.length - 1][0]} ${sparklineHeight} L ${coords[0][0]} ${sparklineHeight} Z` : "";
    const last = coords[coords.length - 1];

    // tooltip scrub 
    const [hoverIdx, setHoverIdx] = useState<number | null>(null);
    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        if (!showTooltip || coords.length < 2) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        let best = 0;
        coords.forEach((c, i) => {
            if (Math.abs(c[0] - x) < Math.abs(coords[best][0] - x)) best = i;
        });
        setHoverIdx(best);
    };
    const hovered = hoverIdx !== null ? coords[hoverIdx] : null;

    const labels = period.pointLabels ?? [];
    const axis = labels.length >= 3 ? [labels[0], labels[Math.floor((labels.length - 1) / 2)], labels[labels.length - 1]] : labels;

    const selectPeriod = (p: KpiPeriod) => {
        setPeriodId(p.id);
        setHoverIdx(null);
        onPeriodChange?.(p);
    };

    return (
        <motion.div
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-5 text-neutral-900 dark:text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)] transition-colors duration-300"
            style={{ width: "100%", maxWidth: width }}
            initial={motionOn ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                    {icon && <span className="text-neutral-500 dark:text-neutral-400">{icon}</span>}
                    {title}
                </span>
                {showTabs && periods.length > 1 && (
                    <div className="flex gap-0.5 rounded-lg bg-neutral-100 dark:bg-white/[0.06] p-[3px]" role="tablist" aria-label="Period">
                        {periods.map((p) => {
                            const active = p.id === period.id;
                            return (
                                <button
                                    key={p.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => selectPeriod(p)}
                                    className={`relative rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 ${active ? "text-neutral-900 dark:text-white" : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200"
                                        }`}
                                    style={{ "--tw-ring-color": accentColor } as CSSProperties}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId={`kpi-tab-${uid}`}
                                            className="absolute inset-0 rounded-md bg-white dark:bg-white/10 shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                                            transition={motionOn ? { type: "spring", stiffness: 500, damping: 38 } : { duration: 0 }}
                                        />
                                    )}
                                    <span className="relative">{p.id}</span>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Value + change */}
            <div className="flex flex-col gap-1">
                <div className="flex items-baseline gap-2.5">
                    <span className="text-4xl font-bold tracking-tight tabular-nums">
                        {prefix}
                        {fmt.format(shown)}
                        {suffix}
                    </span>
                    {showDelta && (
                        <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${good
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                                : "bg-red-500/15 text-red-700 dark:text-red-400"
                                }`}
                        >
                            <Arrow up={up} />
                            {deltaText}
                        </span>
                    )}
                </div>
                {period.comparison && <span className="text-xs text-neutral-500 dark:text-neutral-400">{period.comparison}</span>}
            </div>

            {/* Sparkline */}
            {showSparkline && coords.length > 1 && (
                <div className="flex flex-col gap-2">
                    <div
                        ref={chartRef}
                        className="relative w-full"
                        style={{ height: sparklineHeight }}
                        onPointerMove={onMove}
                        onPointerLeave={() => setHoverIdx(null)}
                    >
                        <svg width={chartW} height={sparklineHeight} className="absolute inset-0 overflow-visible" aria-hidden="true">
                            <defs>
                                <linearGradient id={`kpi-area-${uid}`} x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0" stopColor={accentColor} stopOpacity="0.22" />
                                    <stop offset="1" stopColor={accentColor} stopOpacity="0" />
                                </linearGradient>
                            </defs>

                            {showArea && (
                                <motion.path
                                    key={`area-${period.id}`}
                                    d={area}
                                    fill={`url(#kpi-area-${uid})`}
                                    initial={motionOn ? { opacity: 0 } : false}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.8, delay: 0.3 }}
                                />
                            )}
                            <motion.path
                                key={`line-${period.id}`}
                                d={line}
                                fill="none"
                                stroke={accentColor}
                                strokeWidth={lineWidth}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                initial={motionOn ? { pathLength: 0 } : false}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
                            />

                            {showEndDot && last && !hovered && (
                                <motion.g
                                    key={`dot-${period.id}`}
                                    initial={motionOn ? { opacity: 0, scale: 0.5 } : false}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3, delay: motionOn ? 1.1 : 0 }}
                                    style={{ transformOrigin: `${last[0]}px ${last[1]}px` }}
                                >
                                    {motionOn && (
                                        <circle cx={last[0]} cy={last[1]} r={4} fill={accentColor} opacity={0.35}>
                                            <animate attributeName="r" values="4;12" dur="1.8s" repeatCount="indefinite" />
                                            <animate attributeName="opacity" values="0.35;0" dur="1.8s" repeatCount="indefinite" />
                                        </circle>
                                    )}
                                    <circle cx={last[0]} cy={last[1]} r={4} className="fill-white dark:fill-[#0c0c0e]" stroke={accentColor} strokeWidth={2} />
                                </motion.g>
                            )}

                            {hovered && (
                                <g>
                                    <line
                                        x1={hovered[0]}
                                        x2={hovered[0]}
                                        y1={0}
                                        y2={sparklineHeight}
                                        className="stroke-neutral-300 dark:stroke-white/20"
                                        strokeDasharray="3 3"
                                    />
                                    <circle cx={hovered[0]} cy={hovered[1]} r={4} className="fill-white dark:fill-[#0c0c0e]" stroke={accentColor} strokeWidth={2} />
                                </g>
                            )}
                        </svg>

                        {hovered && hoverIdx !== null && (
                            <div
                                className="pointer-events-none absolute -top-2 flex flex-col items-center whitespace-nowrap rounded-lg bg-neutral-900 dark:bg-white px-2.5 py-1.5 text-white dark:text-neutral-900 shadow-lg"
                                style={{ left: Math.min(Math.max(hovered[0], 48), chartW - 48), transform: "translate(-50%, -100%)" }}
                            >
                                <span className="text-xs font-semibold tabular-nums">
                                    {prefix}
                                    {fmt.format(period.points[hoverIdx])}
                                    {suffix}
                                </span>
                                {labels[hoverIdx] && <span className="font-mono text-[10px] opacity-70">{labels[hoverIdx]}</span>}
                            </div>
                        )}
                    </div>

                    {showAxisLabels && axis.length > 0 && (
                        <div className="flex justify-between font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                            {axis.map((l, i) => (
                                <span key={`${l}-${i}`}>{l}</span>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </motion.div>
    );
}
