"use client";

import { CSSProperties, ReactNode, useId, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface HeatmapDay {
    date: string; // "YYYY-MM-DD"
    count: number;
}

const DAY = 86_400_000;
const toKey = (t: number) => new Date(t).toISOString().slice(0, 10);
const fromKey = (key: string) => {
    const [y, m, d] = key.split("-").map(Number);
    return Date.UTC(y, (m || 1) - 1, d || 1);
};

// Every day shown in the preview, one week per line (Sunday → Saturday).
// Replace this with your own days. Days you leave out count as 0.
export const defaultData: HeatmapDay[] = [
    // Week of Jun 7
    { date: "2026-06-07", count: 0 }, { date: "2026-06-08", count: 15 }, { date: "2026-06-09", count: 5 }, { date: "2026-06-10", count: 3 }, { date: "2026-06-11", count: 12 }, { date: "2026-06-12", count: 9 }, { date: "2026-06-13", count: 0 },
    // Week of Jun 14
    { date: "2026-06-14", count: 5 }, { date: "2026-06-15", count: 12 }, { date: "2026-06-16", count: 9 }, { date: "2026-06-17", count: 11 }, { date: "2026-06-18", count: 10 }, { date: "2026-06-19", count: 13 }, { date: "2026-06-20", count: 0 },
    // Week of Jun 21
    { date: "2026-06-21", count: 0 }, { date: "2026-06-22", count: 11 }, { date: "2026-06-23", count: 11 }, { date: "2026-06-24", count: 0 }, { date: "2026-06-25", count: 11 }, { date: "2026-06-26", count: 7 }, { date: "2026-06-27", count: 6 },
    // Week of Jun 28
    { date: "2026-06-28", count: 5 }, { date: "2026-06-29", count: 0 }, { date: "2026-06-30", count: 8 }, { date: "2026-07-01", count: 15 }, { date: "2026-07-02", count: 11 }, { date: "2026-07-03", count: 10 }, { date: "2026-07-04", count: 3 },
    // Week of Jul 5
    { date: "2026-07-05", count: 5 }, { date: "2026-07-06", count: 15 }, { date: "2026-07-07", count: 6 }, { date: "2026-07-08", count: 5 }, { date: "2026-07-09", count: 13 }, { date: "2026-07-10", count: 5 }, { date: "2026-07-11", count: 0 },
    // Week of Jul 12
    { date: "2026-07-12", count: 0 }, { date: "2026-07-13", count: 7 }, { date: "2026-07-14", count: 5 }, { date: "2026-07-15", count: 15 }, { date: "2026-07-16", count: 9 }, { date: "2026-07-17", count: 12 }, { date: "2026-07-18", count: 5 },
    // Week of Jul 19
    { date: "2026-07-19", count: 0 }, { date: "2026-07-20", count: 4 }, { date: "2026-07-21", count: 9 }, { date: "2026-07-22", count: 8 }, { date: "2026-07-23", count: 7 }, { date: "2026-07-24", count: 3 }, { date: "2026-07-25", count: 5 },
    // Week of Jul 26
    { date: "2026-07-26", count: 0 }, { date: "2026-07-27", count: 6 }, { date: "2026-07-28", count: 6 }, { date: "2026-07-29", count: 11 }, { date: "2026-07-30", count: 15 }, { date: "2026-07-31", count: 8 }, { date: "2026-08-01", count: 0 },
    // Week of Aug 2
    { date: "2026-08-02", count: 0 }, { date: "2026-08-03", count: 5 }, { date: "2026-08-04", count: 6 }, { date: "2026-08-05", count: 7 }, { date: "2026-08-06", count: 5 }, { date: "2026-08-07", count: 9 }, { date: "2026-08-08", count: 4 },
    // Week of Aug 9
    { date: "2026-08-09", count: 0 }, { date: "2026-08-10", count: 15 }, { date: "2026-08-11", count: 7 }, { date: "2026-08-12", count: 14 }, { date: "2026-08-13", count: 10 }, { date: "2026-08-14", count: 10 }, { date: "2026-08-15", count: 0 },
    // Week of Aug 16
    { date: "2026-08-16", count: 0 }, { date: "2026-08-17", count: 11 }, { date: "2026-08-18", count: 15 }, { date: "2026-08-19", count: 6 }, { date: "2026-08-20", count: 11 }, { date: "2026-08-21", count: 4 }, { date: "2026-08-22", count: 4 },
    // Week of Aug 23
    { date: "2026-08-23", count: 0 }, { date: "2026-08-24", count: 5 }, { date: "2026-08-25", count: 6 }, { date: "2026-08-26", count: 13 }, { date: "2026-08-27", count: 14 }, { date: "2026-08-28", count: 0 }, { date: "2026-08-29", count: 5 },
    // Week of Aug 30
    { date: "2026-08-30", count: 0 }, { date: "2026-08-31", count: 7 }, { date: "2026-09-01", count: 0 }, { date: "2026-09-02", count: 0 }, { date: "2026-09-03", count: 16 }, { date: "2026-09-04", count: 4 }, { date: "2026-09-05", count: 4 },
    // Week of Sep 6
    { date: "2026-09-06", count: 0 }, { date: "2026-09-07", count: 7 }, { date: "2026-09-08", count: 9 }, { date: "2026-09-09", count: 0 }, { date: "2026-09-10", count: 15 }, { date: "2026-09-11", count: 14 }, { date: "2026-09-12", count: 5 },
    // Week of Sep 13
    { date: "2026-09-13", count: 5 }, { date: "2026-09-14", count: 15 }, { date: "2026-09-15", count: 12 }, { date: "2026-09-16", count: 4 }, { date: "2026-09-17", count: 0 }, { date: "2026-09-18", count: 4 }, { date: "2026-09-19", count: 0 },
    // Week of Sep 20
    { date: "2026-09-20", count: 0 }, { date: "2026-09-21", count: 10 }, { date: "2026-09-22", count: 4 }, { date: "2026-09-23", count: 12 }, { date: "2026-09-24", count: 8 }, { date: "2026-09-25", count: 11 }, { date: "2026-09-26", count: 0 },
    // Week of Sep 27
    { date: "2026-09-27", count: 5 }, { date: "2026-09-28", count: 4 }, { date: "2026-09-29", count: 6 }, { date: "2026-09-30", count: 14 }, { date: "2026-10-01", count: 0 }, { date: "2026-10-02", count: 8 }, { date: "2026-10-03", count: 0 },
    // Week of Oct 4
    { date: "2026-10-04", count: 5 }, { date: "2026-10-05", count: 10 }, { date: "2026-10-06", count: 15 }, { date: "2026-10-07", count: 0 }, { date: "2026-10-08", count: 14 }, { date: "2026-10-09", count: 3 }, { date: "2026-10-10", count: 6 },
    // Week of Oct 11
    { date: "2026-10-11", count: 3 }, { date: "2026-10-12", count: 11 }, { date: "2026-10-13", count: 4 }, { date: "2026-10-14", count: 4 }, { date: "2026-10-15", count: 3 }, { date: "2026-10-16", count: 9 }, { date: "2026-10-17", count: 0 },
    // Week of Oct 18
    { date: "2026-10-18", count: 5 }, { date: "2026-10-19", count: 11 }, { date: "2026-10-20", count: 11 }, { date: "2026-10-21", count: 8 }, { date: "2026-10-22", count: 0 }, { date: "2026-10-23", count: 0 }, { date: "2026-10-24", count: 6 },
    // Week of Oct 25
    { date: "2026-10-25", count: 0 }, { date: "2026-10-26", count: 11 }, { date: "2026-10-27", count: 14 }, { date: "2026-10-28", count: 0 }, { date: "2026-10-29", count: 14 }, { date: "2026-10-30", count: 14 }, { date: "2026-10-31", count: 6 },
    // Week of Nov 1
    { date: "2026-11-01", count: 6 }, { date: "2026-11-02", count: 12 }, { date: "2026-11-03", count: 7 }, { date: "2026-11-04", count: 4 }, { date: "2026-11-05", count: 12 }, { date: "2026-11-06", count: 14 }, { date: "2026-11-07", count: 0 },
    // Week of Nov 8
    { date: "2026-11-08", count: 0 }, { date: "2026-11-09", count: 6 }, { date: "2026-11-10", count: 14 }, { date: "2026-11-11", count: 9 }, { date: "2026-11-12", count: 6 }, { date: "2026-11-13", count: 10 }, { date: "2026-11-14", count: 4 },
    // Week of Nov 15
    { date: "2026-11-15", count: 0 }, { date: "2026-11-16", count: 12 }, { date: "2026-11-17", count: 7 }, { date: "2026-11-18", count: 3 }, { date: "2026-11-19", count: 5 }, { date: "2026-11-20", count: 16 }, { date: "2026-11-21", count: 6 },
    // Week of Nov 22
    { date: "2026-11-22", count: 4 },
];

export interface HeatmapLevel {
    min: number; // a day with at least this count gets this color
    color: string; // color in light mode
    darkColor?: string; // color in dark mode (defaults to `color`)
    label?: string; // shown when hovering the legend square
}

// Which count gets which color. Each day uses the last level whose `min` it reaches.
export const defaultScale: HeatmapLevel[] = [
    { min: 0, color: "#f4f4f5", darkColor: "#1c1c1f", label: "No activity" },
    { min: 1, color: "#bbf7d0", darkColor: "#14532d", label: "1–4" },
    { min: 5, color: "#4ade80", darkColor: "#166534", label: "5–8" },
    { min: 9, color: "#16a34a", darkColor: "#22c55e", label: "9–12" },
    { min: 13, color: "#166534", darkColor: "#4ade80", label: "13+" },
];

/**
 * Turns any list of events (commits, orders, logins, workouts…) into heatmap data.
 * Each event is counted on the local calendar day it happened.
 *
 *   const data = countByDay(orders, (order) => order.createdAt);
 */
export function countByDay<T>(items: T[], getDate: (item: T) => string | number | Date): HeatmapDay[] {
    const counts = new Map<string, number>();
    items.forEach((item) => {
        const d = new Date(getDate(item));
        if (Number.isNaN(d.getTime())) return;
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        counts.set(key, (counts.get(key) ?? 0) + 1);
    });
    return [...counts].map(([date, count]) => ({ date, count }));
}

export interface ActivityHeatmapProps {
    title?: string;
    icon?: ReactNode;
    data?: HeatmapDay[];
    endDate?: string;
    weeks?: number;
    weekStart?: "sunday" | "monday";
    accentColor?: string;
    scale?: HeatmapLevel[];

    // Labels
    unit?: string;
    unitSingular?: string;
    rangeLabel?: string;
    locale?: string;

    // Cells
    cellSize?: number;
    cellGap?: number;
    cellRadius?: number;

    // Content
    showMonthLabels?: boolean;
    showDayLabels?: boolean;
    showLegend?: boolean;
    showStreak?: boolean;
    showTooltip?: boolean;

    // Card
    width?: number;
    animate?: boolean;
    onDayClick?: (day: HeatmapDay) => void;
}

export default function ActivityHeatmap({
    title = "Contributions",
    icon,
    data = defaultData,
    endDate,
    weeks = 24,
    weekStart = "sunday",
    accentColor = "#16a34a",
    scale = defaultScale,

    unit = "contributions",
    unitSingular = "contribution",
    rangeLabel,
    locale = "en-US",

    cellSize = 12,
    cellGap = 3,
    cellRadius = 3,

    showMonthLabels = true,
    showDayLabels = false,
    showLegend = true,
    showStreak = true,
    showTooltip = true,

    width = 440,
    animate: animateProp = true,
    onDayClick,
}: ActivityHeatmapProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;
    const [hovered, setHovered] = useState<{ key: string; col: number; row: number } | null>(null);
    const [focusLevel, setFocusLevel] = useState<number | null>(null);
    const fmt = useMemo(() => new Intl.NumberFormat(locale), [locale]);

    // grid 
    const grid = useMemo(() => {
        const counts = new Map(data.map((d) => [d.date, d.count]));
        const lastKey = endDate ?? data.reduce((max, d) => (d.date > max ? d.date : max), data[0]?.date ?? "2026-01-01");
        const endT = fromKey(lastKey);
        const offset = weekStart === "monday" ? 1 : 0;
        const endRow = (new Date(endT).getUTCDay() - offset + 7) % 7;
        const startT = endT - endRow * DAY - (weeks - 1) * 7 * DAY;

        const columns: { key: string; t: number; count: number; future: boolean }[][] = [];
        for (let w = 0; w < weeks; w++) {
            const col = [];
            for (let d = 0; d < 7; d++) {
                const t = startT + (w * 7 + d) * DAY;
                const key = toKey(t);
                col.push({ key, t, count: counts.get(key) ?? 0, future: t > endT });
            }
            columns.push(col);
        }

        // A day's level is the last entry in `scale` whose `min` it reaches
        const visible = columns.flat().filter((c) => !c.future);
        const levelOf = (n: number) => {
            let level = 0;
            scale.forEach((step, i) => {
                if (n >= step.min) level = i;
            });
            return level;
        };

        // Totals and streaks
        const total = visible.reduce((s, c) => s + c.count, 0);
        let longest = 0;
        let run = 0;
        visible.forEach((c) => {
            run = c.count > 0 ? run + 1 : 0;
            longest = Math.max(longest, run);
        });
        let currentStreak = 0;
        for (let i = visible.length - 1; i >= 0 && visible[i].count > 0; i--) currentStreak++;

        // Month labels where a new month starts
        const months: { col: number; label: string }[] = [];
        let lastMonth = -1;
        columns.forEach((col, i) => {
            const firstReal = col.find((c) => !c.future) ?? col[0];
            const month = new Date(firstReal.t).getUTCMonth();
            if (month !== lastMonth) {
                const label = new Date(firstReal.t).toLocaleDateString(locale, { month: "short", timeZone: "UTC" });
                if (i < weeks - 1 || months.length === 0) months.push({ col: i, label });
                lastMonth = month;
            }
        });
        // Drop a label that would crowd the next one
        const spacedMonths = months.filter((m, i) => i === months.length - 1 || months[i + 1].col - m.col >= 3);

        return { columns, levelOf, total, longest, currentStreak, months: spacedMonths, startT, endT };
    }, [data, endDate, weeks, weekStart, scale, locale]);

    // Colors come straight from `scale`, with a separate color for dark mode
    const cellStyle = (level: number): CSSProperties =>
        ({
            "--heat": scale[level]?.color,
            "--heat-dark": scale[level]?.darkColor ?? scale[level]?.color,
        }) as CSSProperties;
    const cellClass = "bg-[var(--heat)] dark:bg-[var(--heat-dark)]";

    const step = cellSize + cellGap;
    const dayLabelW = showDayLabels ? 28 : 0;
    const gridW = grid.columns.length * step - cellGap;
    const months = Math.max(1, Math.round(weeks / 4.35));
    const range = rangeLabel ?? `in the last ${months} ${months === 1 ? "month" : "months"}`;
    const dayNames = weekStart === "monday" ? ["Mon", "", "Wed", "", "Fri", "", ""] : ["", "Mon", "", "Wed", "", "Fri", ""];

    const hoveredDay = hovered ? grid.columns[hovered.col][hovered.row] : null;

    return (
        <motion.div
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-5 text-neutral-900 dark:text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)] transition-colors duration-300"
            style={{ width: "100%", maxWidth: width }}
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <style>{`
                @keyframes heat-in-${uid} { from { transform: scale(0.4); opacity: 0; } }
            `}</style>

            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                    {icon && <span className="text-neutral-500 dark:text-neutral-400">{icon}</span>}
                    {title}
                </span>
                {/* Hovered day replaces the total here, so it can never be cut off */}
                <span className="text-right text-xs text-neutral-500 dark:text-neutral-400" aria-live="polite">
                    {showTooltip && hoveredDay ? (
                        <>
                            <span className="font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">
                                {hoveredDay.count === 0 ? "No" : fmt.format(hoveredDay.count)} {hoveredDay.count === 1 ? unitSingular : unit}
                            </span>{" "}
                            on {new Date(hoveredDay.t).toLocaleDateString(locale, { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" })}
                        </>
                    ) : (
                        <>
                            <span className="font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">{fmt.format(grid.total)}</span> {range}
                        </>
                    )}
                </span>
            </div>

            {/* Grid (scrolls sideways on small screens) */}
            <div className="relative -mx-1 overflow-x-auto px-1 pt-1">
                <div className="relative" style={{ width: gridW + dayLabelW, paddingTop: showMonthLabels ? 18 : 0 }}>
                    {showMonthLabels &&
                        grid.months.map((m) => (
                            <span
                                key={`${m.col}-${m.label}`}
                                className="absolute top-0 text-[11px] text-neutral-500 dark:text-neutral-400"
                                style={{ left: dayLabelW + m.col * step }}
                            >
                                {m.label}
                            </span>
                        ))}

                    <div className="flex" style={{ gap: cellGap }} onMouseLeave={() => setHovered(null)}>
                        {showDayLabels && (
                            <div className="flex flex-col" style={{ gap: cellGap, width: dayLabelW - cellGap }}>
                                {dayNames.map((n, i) => (
                                    <span key={i} className="text-[10px] leading-none text-neutral-500 dark:text-neutral-400" style={{ height: cellSize, lineHeight: `${cellSize}px` }}>
                                        {n}
                                    </span>
                                ))}
                            </div>
                        )}

                        {grid.columns.map((col, ci) => (
                            <div key={ci} className="flex flex-col" style={{ gap: cellGap }}>
                                {col.map((cell, ri) => {
                                    if (cell.future) return <span key={cell.key} style={{ width: cellSize, height: cellSize }} />;
                                    const level = grid.levelOf(cell.count);
                                    const faded = focusLevel !== null && focusLevel !== level;
                                    const isHovered = hovered?.key === cell.key;
                                    return (
                                        <button
                                            key={cell.key}
                                            type="button"
                                            aria-label={`${cell.count} ${cell.count === 1 ? unitSingular : unit} on ${cell.key}`}
                                            onClick={() => onDayClick?.({ date: cell.key, count: cell.count })}
                                            onMouseEnter={() => setHovered({ key: cell.key, col: ci, row: ri })}
                                            onFocus={() => setHovered({ key: cell.key, col: ci, row: ri })}
                                            onBlur={() => setHovered(null)}
                                            className="relative block focus-visible:outline-none"
                                            style={{
                                                width: cellSize,
                                                height: cellSize,
                                                borderRadius: cellRadius,
                                                outline: isHovered ? `1.5px solid ${accentColor}` : undefined,
                                                outlineOffset: 1,
                                                ...(motionOn
                                                    ? { animation: `heat-in-${uid} 400ms cubic-bezier(.22,1,.36,1) backwards`, animationDelay: `${ci * 18 + ri * 10}ms` }
                                                    : {}),
                                            }}
                                        >
                                            <span
                                                className={`absolute inset-0 ${cellClass}`}
                                                style={{
                                                    borderRadius: cellRadius,
                                                    ...cellStyle(level),
                                                    ...(faded ? { opacity: 0.12 } : {}),
                                                    transition: "opacity 200ms ease",
                                                }}
                                            />
                                        </button>
                                    );
                                })}
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            {/* Footer */}
            {(showStreak || showLegend) && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                    {showStreak ? (
                        <span className="text-xs text-neutral-500 dark:text-neutral-400">
                            Longest streak <span className="font-semibold text-neutral-900 dark:text-neutral-100">{grid.longest} days</span>
                            {grid.currentStreak > 0 && (
                                <>
                                    {" "}· current <span className="font-semibold text-neutral-900 dark:text-neutral-100">{grid.currentStreak}</span>
                                </>
                            )}
                        </span>
                    ) : (
                        <span />
                    )}
                    {showLegend && (
                        <span className="flex items-center gap-1 text-[11px] text-neutral-500 dark:text-neutral-400" onMouseLeave={() => setFocusLevel(null)}>
                            Less
                            {scale.map((step, level) => (
                                <button
                                    key={level}
                                    type="button"
                                    title={step.label ?? `${step.min}+`}
                                    aria-label={`Show days with ${step.label ?? `${step.min}+`}`}
                                    onMouseEnter={() => setFocusLevel(level)}
                                    onFocus={() => setFocusLevel(level)}
                                    onBlur={() => setFocusLevel(null)}
                                    className="relative h-2.5 w-2.5 rounded-[2px] focus-visible:outline-none"
                                >
                                    <span className={`absolute inset-0 rounded-[2px] ${cellClass}`} style={cellStyle(level)} />
                                </button>
                            ))}
                            More
                        </span>
                    )}
                </div>
            )}
        </motion.div>
    );
}