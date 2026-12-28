"use client";

import { CSSProperties, ReactNode, useEffect, useMemo, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

export interface StorageCategory {
    id: string;
    label: string;
    size: number; // in `unit`
    color?: string; // defaults to the accent at decreasing strength
}

export interface StorageAction {
    label: string;
    onClick?: () => void;
    href?: string;
}

export const defaultCategories: StorageCategory[] = [
    { id: "video", label: "Video", size: 32, color: "#e30b0b" },
    { id: "images", label: "Images", size: 18, color: "#e84d4d" },
    { id: "docs", label: "Documents", size: 11, color: "#de7a7a" },
    { id: "other", label: "Other", size: 7.4, color: "#eda4a4" },
];

export interface StorageUsageProps {
    title?: string;
    icon?: ReactNode;
    planLabel?: string;
    capacity?: number;
    categories?: StorageCategory[];
    accentColor?: string;

    // Numbers
    unit?: string;
    decimals?: number;
    locale?: string;

    // Warnings
    warnAt?: number;
    criticalAt?: number;
    warnLabel?: string;
    criticalLabel?: string;

    // Bar
    barHeight?: number;
    barGap?: number;

    // Content
    showFree?: boolean;
    showLegend?: boolean;
    legendColumns?: number;
    showTooltip?: boolean;
    primaryAction?: StorageAction | null;
    secondaryAction?: StorageAction | null;

    // Card
    width?: number;
    animate?: boolean;
    onCategoryClick?: (category: StorageCategory) => void;
}

export default function StorageUsage({
    title = "Storage",
    icon,
    planLabel = "Pro plan",
    capacity = 100,
    categories = defaultCategories,
    accentColor = "#0891b2",

    unit = "GB",
    decimals = 1,
    locale = "en-US",

    warnAt = 0.8,
    criticalAt = 0.95,
    warnLabel = "Almost full",
    criticalLabel = "Storage full",

    barHeight = 12,
    barGap = 3,

    showFree = true,
    showLegend = true,
    legendColumns = 2,
    showTooltip = true,
    primaryAction = { label: "Upgrade plan" },
    secondaryAction = { label: "Manage files" },

    width = 400,
    animate: animateProp = true,
    onCategoryClick,
}: StorageUsageProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;
    const [hovered, setHovered] = useState<string | null>(null);

    const fmt = useMemo(
        () => new Intl.NumberFormat(locale, { minimumFractionDigits: 0, maximumFractionDigits: decimals }),
        [locale, decimals]
    );

    const used = categories.reduce((sum, c) => sum + c.size, 0);
    const ratio = capacity > 0 ? used / capacity : 0;
    const free = Math.max(0, capacity - used);
    const level = ratio >= criticalAt ? "critical" : ratio >= warnAt ? "warn" : "ok";

    // Count-up: always show the same number of decimals as the final value,
    // so "0.0 → 68.4" never jumps between "12" and "12.3"
    const usedDigits = Number.isInteger(Number(used.toFixed(decimals))) ? 0 : decimals;
    const fmtUsed = useMemo(
        () => new Intl.NumberFormat(locale, { minimumFractionDigits: usedDigits, maximumFractionDigits: usedDigits }),
        [locale, usedDigits]
    );

    // A motion value updates the text directly, without re-rendering the whole card every frame
    const usedValue = useMotionValue(motionOn ? 0 : used);
    const usedText = useTransform(usedValue, (v) => `${fmtUsed.format(v)} ${unit}`);
    useEffect(() => {
        if (!motionOn) {
            usedValue.set(used);
            return;
        }
        const controls = animate(usedValue, used, { duration: 1, ease: [0.22, 1, 0.36, 1] });
        return () => controls.stop();
    }, [used, motionOn, usedValue]);

    const colored = categories.map((c, i) => ({
        ...c,
        fill: c.color ?? accentColor,
        strength: c.color ? 1 : Math.max(0.3, 1 - i * 0.3),
        share: capacity > 0 ? (c.size / capacity) * 100 : 0,
    }));
    const hoveredCat = colored.find((c) => c.id === hovered);

    // Tooltip sits over the middle of the hovered segment
    const tooltipLeft = useMemo(() => {
        if (!hoveredCat) return 0;
        let start = 0;
        for (const c of colored) {
            if (c.id === hoveredCat.id) return Math.min(100, start + c.share / 2);
            start += c.share;
        }
        return 0;
    }, [hoveredCat, colored]);

    const hoverProps = (id: string) => ({
        onMouseEnter: () => setHovered(id),
        onMouseLeave: () => setHovered(null),
        onFocus: () => setHovered(id),
        onBlur: () => setHovered(null),
    });

    const renderAction = (action: StorageAction, primary: boolean) => {
        const cls = `flex h-10 items-center justify-center rounded-[10px] px-3.5 text-[13px] no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 ${primary
            ? "flex-1 font-semibold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
            : "flex-1 font-medium border border-neutral-200 dark:border-white/10 bg-white dark:bg-transparent text-neutral-900 dark:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-white/[0.04]"
            }`;
        const style = { "--tw-ring-color": accentColor } as CSSProperties;
        return action.href ? (
            <a href={action.href} onClick={action.onClick} className={cls} style={style}>
                {action.label}
            </a>
        ) : (
            <button type="button" onClick={action.onClick} className={cls} style={style}>
                {action.label}
            </button>
        );
    };

    return (
        <motion.div
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-5 text-neutral-900 dark:text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)] transition-colors duration-300"
            style={{ width: "100%", maxWidth: width }}
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                    {icon && <span className="text-neutral-500 dark:text-neutral-400">{icon}</span>}
                    {title}
                </span>
                {level !== "ok" ? (
                    <span
                        className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${level === "critical"
                            ? "bg-red-500/15 text-red-700 dark:text-red-400"
                            : "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                            }`}
                    >
                        {level === "critical" ? criticalLabel : warnLabel}
                    </span>
                ) : (
                    planLabel && (
                        <span className="whitespace-nowrap rounded-full bg-neutral-100 dark:bg-white/[0.06] px-2 py-0.5 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                            {planLabel}
                        </span>
                    )
                )}
            </div>

            {/* Totals */}
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <div className="flex items-baseline gap-1.5">
                    {/* The invisible final value reserves the width, so the text next to it never shifts */}
                    <span className="inline-grid text-[28px] font-bold tracking-tight tabular-nums">
                        <span className="invisible col-start-1 row-start-1" aria-hidden="true">
                            {fmtUsed.format(used)} {unit}
                        </span>
                        <motion.span className="col-start-1 row-start-1">{usedText}</motion.span>
                    </span>
                    <span className="text-[13px] text-neutral-500 dark:text-neutral-400">
                        of {fmt.format(capacity)} {unit} used
                    </span>
                </div>
                {showFree && (
                    <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                        {fmt.format(free)} {unit} free
                    </span>
                )}
            </div>

            {/* Segmented bar */}
            <div className="relative">
                <div
                    className="flex overflow-hidden rounded-full bg-neutral-100 dark:bg-white/[0.06]"
                    style={{ height: barHeight, gap: barGap }}
                    role="img"
                    aria-label={`${fmt.format(used)} of ${fmt.format(capacity)} ${unit} used`}
                >
                    {colored.map((c, i) => (
                        <motion.span
                            key={c.id}
                            {...hoverProps(c.id)}
                            className="h-full origin-left"
                            style={{
                                width: `${c.share}%`,
                                background: c.fill,
                                opacity: (hovered && hovered !== c.id ? 0.3 : 1) * c.strength,
                                transition: "opacity 200ms ease",
                            }}
                            initial={motionOn ? { scaleX: 0 } : false}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.9, delay: motionOn ? i * 0.1 : 0, ease: [0.22, 1, 0.36, 1] }}
                        />
                    ))}
                </div>

                {showTooltip && hoveredCat && (
                    <div
                        className="pointer-events-none absolute bottom-full z-10 mb-2 whitespace-nowrap rounded-lg bg-neutral-900 dark:bg-white px-2.5 py-1.5 text-xs text-white dark:text-neutral-900 shadow-lg"
                        style={{
                            left: `${tooltipLeft}%`,
                            transform: `translateX(${tooltipLeft < 15 ? "0" : tooltipLeft > 85 ? "-100%" : "-50%"})`,
                        }}
                    >
                        <span className="font-semibold">{hoveredCat.label}</span>{" "}
                        <span className="opacity-80">
                            {fmt.format(hoveredCat.size)} {unit} · {Math.round(used ? (hoveredCat.size / used) * 100 : 0)}% of used
                        </span>
                    </div>
                )}
            </div>

            {/* Legend */}
            {showLegend && (
                <div className="grid gap-x-5 gap-y-1" style={{ gridTemplateColumns: `repeat(${legendColumns}, minmax(0, 1fr))` }}>
                    {colored.map((c) => (
                        <button
                            key={c.id}
                            type="button"
                            onClick={() => onCategoryClick?.(c)}
                            {...hoverProps(c.id)}
                            className="flex items-center justify-between gap-2 rounded-md px-1.5 py-1 text-left text-[13px] transition-colors hover:bg-neutral-50 dark:hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2"
                            style={{ "--tw-ring-color": accentColor } as CSSProperties}
                        >
                            <span className="flex min-w-0 items-center gap-2 text-neutral-700 dark:text-neutral-300">
                                <span className="h-2 w-2 shrink-0 rounded-[2px]" style={{ background: c.fill, opacity: c.strength }} />
                                <span className="truncate">{c.label}</span>
                            </span>
                            <span className="whitespace-nowrap font-semibold tabular-nums">
                                {fmt.format(c.size)} {unit}
                            </span>
                        </button>
                    ))}
                </div>
            )}

            {/* Actions */}
            {(primaryAction || secondaryAction) && (
                <div className="flex gap-2">
                    {primaryAction && renderAction(primaryAction, true)}
                    {secondaryAction && renderAction(secondaryAction, false)}
                </div>
            )}
        </motion.div>
    );
}