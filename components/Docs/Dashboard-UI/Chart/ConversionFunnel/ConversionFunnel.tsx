"use client";

import { CSSProperties, ReactNode, useEffect, useId, useMemo, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

export interface FunnelStage {
    id: string;
    label: string;
    value: number;
    color?: string; // defaults to the accent at decreasing strength
}

export interface FunnelPeriod {
    id: string; // tab label, e.g. "30d"
    stages: FunnelStage[];
}

export const defaultStages: FunnelStage[] = [
    { id: "visited", label: "Visited", value: 24800 },
    { id: "signup", label: "Signed up", value: 6450 },
    { id: "activated", label: "Activated", value: 3120 },
    { id: "upgraded", label: "Upgraded", value: 890 },
];

export const defaultPeriods: FunnelPeriod[] = [
    {
        id: "7d",
        stages: [
            { id: "visited", label: "Visited", value: 6100 },
            { id: "signup", label: "Signed up", value: 1720 },
            { id: "activated", label: "Activated", value: 790 },
            { id: "upgraded", label: "Upgraded", value: 240 },
        ],
    },
    { id: "30d", stages: defaultStages },
    {
        id: "90d",
        stages: [
            { id: "visited", label: "Visited", value: 71200 },
            { id: "signup", label: "Signed up", value: 17900 },
            { id: "activated", label: "Activated", value: 8350 },
            { id: "upgraded", label: "Upgraded", value: 2480 },
        ],
    },
];

function AnimatedNumber({ value, format, run }: { value: number; format: (n: number) => string; run: boolean }) {
    const mv = useMotionValue(run ? 0 : value);
    const text = useTransform(mv, (v) => format(v));
    useEffect(() => {
        if (!run) {
            mv.set(value);
            return;
        }
        const controls = animate(mv, value, { duration: 0.9, ease: [0.22, 1, 0.36, 1] });
        return () => controls.stop();
    }, [value, run, mv]);
    return (
        <span className="inline-grid tabular-nums">
            <span className="invisible col-start-1 row-start-1" aria-hidden="true">
                {format(value)}
            </span>
            <motion.span className="col-start-1 row-start-1 text-right">{text}</motion.span>
        </span>
    );
}

export interface ConversionFunnelProps {
    title?: string;
    icon?: ReactNode;
    stages?: FunnelStage[];
    periods?: FunnelPeriod[];
    defaultPeriod?: string;
    periodLabel?: string;
    accentColor?: string;

    // Bars
    variant?: "bars" | "funnel";
    barHeight?: number;
    barRadius?: number;
    minBarWidth?: number;

    // Numbers
    locale?: string;
    prefix?: string;
    suffix?: string;

    // Content
    showDropOff?: boolean;
    highlightBiggestDrop?: boolean;
    biggestDropLabel?: string;
    showFooter?: boolean;
    footerLabel?: string;

    // Card
    width?: number;
    animate?: boolean;
    onStageClick?: (stage: FunnelStage, index: number) => void;
    onPeriodChange?: (period: FunnelPeriod) => void;
}

export default function ConversionFunnel({
    title = "Signup funnel",
    icon,
    stages = defaultStages,
    periods,
    defaultPeriod = "30d",
    periodLabel = "Last 30 days",
    accentColor = "#ea580c",

    variant = "bars",
    barHeight = 22,
    barRadius = 6,
    minBarWidth = 4,

    locale = "en-US",
    prefix = "",
    suffix = "",

    showDropOff = true,
    highlightBiggestDrop = true,
    biggestDropLabel = "Biggest drop",
    showFooter = true,
    footerLabel = "Overall conversion",

    width = 420,
    animate: animateProp = true,
    onStageClick,
    onPeriodChange,
}: ConversionFunnelProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;
    const [hovered, setHovered] = useState<number | null>(null);

    // Tabs when `periods` is passed, otherwise just `stages`
    const [periodId, setPeriodId] = useState(
        periods?.some((p) => p.id === defaultPeriod) ? defaultPeriod : periods?.[0]?.id
    );
    const activePeriod = periods?.find((p) => p.id === periodId) ?? periods?.[0];
    const list = activePeriod?.stages ?? stages;

    const fmt = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }), [locale]);
    const formatValue = (n: number) => `${prefix}${fmt.format(Math.round(n))}${suffix}`;
    const formatPct = (p: number) => (p >= 10 || p === 0 ? `${Math.round(p)}%` : `${p.toFixed(1)}%`);

    /* ---------- maths ---------- */
    const first = list[0]?.value || 0;
    const rows = list.map((stage, i) => {
        const prev = i > 0 ? list[i - 1].value : stage.value;
        const ofFirst = first ? (stage.value / first) * 100 : 0;
        const stepDrop = i > 0 && prev ? ((prev - stage.value) / prev) * 100 : 0;
        return {
            stage,
            ofFirst,
            stepDrop,
            lost: i > 0 ? Math.max(0, prev - stage.value) : 0,
            color: stage.color ?? accentColor,
            strength: stage.color ? 1 : Math.max(0.3, 1 - i * (0.7 / Math.max(1, list.length - 1))),
        };
    });
    const biggest = rows.reduce((best, r, i) => (i > 0 && r.stepDrop > (rows[best]?.stepDrop ?? -1) ? i : best), 0);
    const overall = rows.length > 1 ? rows[rows.length - 1].ofFirst : 100;

    const selectPeriod = (p: FunnelPeriod) => {
        setPeriodId(p.id);
        onPeriodChange?.(p);
    };

    return (
        <motion.div
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-5 text-neutral-900 dark:text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)] transition-colors duration-300"
            style={{ width: "100%", maxWidth: width }}
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                    {icon && <span className="text-neutral-500 dark:text-neutral-400">{icon}</span>}
                    {title}
                </span>
                {periods && periods.length > 1 ? (
                    <div className="flex gap-0.5 rounded-lg bg-neutral-100 dark:bg-white/[0.06] p-[3px]" role="tablist" aria-label="Period">
                        {periods.map((p) => {
                            const active = p.id === activePeriod?.id;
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
                                            layoutId={`funnel-tab-${uid}`}
                                            className="absolute inset-0 rounded-md bg-white dark:bg-white/10 shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                                            transition={motionOn ? { type: "spring", stiffness: 500, damping: 38 } : { duration: 0 }}
                                        />
                                    )}
                                    <span className="relative">{p.id}</span>
                                </button>
                            );
                        })}
                    </div>
                ) : (
                    periodLabel && (
                        <span className="whitespace-nowrap rounded-full bg-neutral-100 dark:bg-white/[0.06] px-2 py-0.5 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                            {periodLabel}
                        </span>
                    )
                )}
            </div>

            {/* Stages */}
            <div className="flex flex-col gap-3" onMouseLeave={() => setHovered(null)}>
                {rows.map((row, i) => {
                    const isBiggest = highlightBiggestDrop && i === biggest && i > 0;
                    const dim = hovered !== null && hovered !== i;
                    return (
                        <button
                            key={row.stage.id}
                            type="button"
                            onClick={() => onStageClick?.(row.stage, i)}
                            onMouseEnter={() => setHovered(i)}
                            onFocus={() => setHovered(i)}
                            onBlur={() => setHovered(null)}
                            className="flex flex-col gap-1.5 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#0c0c0e]"
                            style={{ "--tw-ring-color": accentColor, opacity: dim ? 0.55 : 1, transition: "opacity 200ms ease" } as CSSProperties}
                        >
                            <div className="flex w-full items-baseline justify-between gap-2">
                                <span className="flex min-w-0 items-center gap-2 text-[13px] text-neutral-700 dark:text-neutral-300">
                                    <span className="truncate">{row.stage.label}</span>
                                    {isBiggest && (
                                        <span className="whitespace-nowrap rounded-full bg-red-500/15 px-1.5 py-px text-[10px] font-semibold text-red-700 dark:text-red-400">
                                            {biggestDropLabel}
                                        </span>
                                    )}
                                </span>
                                <span className="flex items-baseline gap-2 whitespace-nowrap">
                                    {showDropOff && i > 0 && (
                                        <span className="font-mono text-[11px] text-red-600 dark:text-red-400">−{formatPct(row.stepDrop)}</span>
                                    )}
                                    <span className="text-[13px] font-semibold">
                                        <AnimatedNumber key={`${activePeriod?.id}-${row.stage.id}`} value={row.stage.value} format={formatValue} run={motionOn} />
                                    </span>
                                    <span className="w-11 text-right font-mono text-[11px] text-neutral-500 dark:text-neutral-400">{formatPct(row.ofFirst)}</span>
                                </span>
                            </div>

                            <div
                                className={`flex w-full overflow-hidden bg-neutral-100 dark:bg-white/[0.06] ${variant === "funnel" ? "justify-center" : "justify-start"}`}
                                style={{ height: barHeight, borderRadius: barRadius }}
                            >
                                <motion.div
                                    key={`${activePeriod?.id}-${row.stage.id}`}
                                    className={variant === "funnel" ? "origin-center" : "origin-left"}
                                    style={{
                                        width: `${Math.max(minBarWidth, row.ofFirst)}%`,
                                        height: "100%",
                                        borderRadius: barRadius,
                                        background: row.color,
                                        opacity: row.strength,
                                    }}
                                    initial={motionOn ? { scaleX: 0 } : false}
                                    animate={{ scaleX: 1 }}
                                    transition={{ duration: 0.9, delay: motionOn ? i * 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </div>

                            {/* Drop-off detail on hover */}
                            <AnimatePresence initial={false}>
                                {showDropOff && hovered === i && i > 0 && row.lost > 0 && (
                                    <motion.span
                                        className="overflow-hidden text-[11px] text-neutral-500 dark:text-neutral-400"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {formatValue(row.lost)} dropped off after {list[i - 1].label.toLowerCase()}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>
                    );
                })}
            </div>

            {/* Footer */}
            {showFooter && rows.length > 1 && (
                <div className="flex justify-between border-t border-neutral-100 dark:border-white/[0.06] pt-3 text-xs text-neutral-500 dark:text-neutral-400">
                    <span>{footerLabel}</span>
                    <span className="font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">{formatPct(overall)}</span>
                </div>
            )}
        </motion.div>
    );
}