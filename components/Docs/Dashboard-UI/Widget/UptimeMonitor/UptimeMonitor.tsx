"use client";

import { CSSProperties, ReactNode, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion"

export type UptimeStatus = "up" | "degraded" | "down" | "none";

export interface UptimeDay {
    date?: string; // label shown in the tooltip
    status: UptimeStatus;
    uptime?: number; // 0–100 for that day
    note?: string; // incident description
}

export interface UptimeService {
    id: string;
    name: string;
    status: Exclude<UptimeStatus, "none">;
    latency?: string; // e.g. "142 ms"
}

const buildDays = (count: number, end = new Date(2026, 10, 22)): UptimeDay[] =>
    Array.from({ length: count }, (_, i) => {
        const d = new Date(end);
        d.setDate(end.getDate() - (count - 1 - i));
        const date = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        if (i === 17) return { date, status: "degraded", uptime: 99.6, note: "Slow API responses for 6 min" };
        if (i === 41) return { date, status: "down", uptime: 99.3, note: "Database failover, 10 min outage" };
        return { date, status: "up", uptime: 100 };
    });

export const defaultDays: UptimeDay[] = buildDays(60);

export const defaultServices: UptimeService[] = [
    { id: "api", name: "API", status: "up", latency: "142 ms" },
    { id: "dashboard", name: "Dashboard", status: "up", latency: "88 ms" },
    { id: "webhooks", name: "Webhooks", status: "degraded", latency: "1.2 s" },
];

const STATUS_TEXT: Record<Exclude<UptimeStatus, "none">, string> = {
    up: "Operational",
    degraded: "Degraded",
    down: "Down",
};

export interface UptimeMonitorProps {
    title?: string;
    icon?: ReactNode;
    days?: UptimeDay[];
    services?: UptimeService[];
    uptime?: number; // overrides the calculated uptime

    // Colors
    upColor?: string;
    degradedColor?: string;
    downColor?: string;

    // Bars
    barHeight?: number;
    barGap?: number;
    barRadius?: number;
    startLabel?: string;
    endLabel?: string;

    // Content
    showLive?: boolean;
    showServices?: boolean;
    showLatency?: boolean;
    showTooltip?: boolean;
    periodLabel?: string;

    // Card
    width?: number;
    animate?: boolean;
    onDayClick?: (day: UptimeDay, index: number) => void;
    onServiceClick?: (service: UptimeService) => void;
}

export default function UptimeMonitor({
    title = "System status",
    icon,
    days = defaultDays,
    services = defaultServices,
    uptime,

    upColor = "#16a34a",
    degradedColor = "#f59e0b",
    downColor = "#dc2626",

    barHeight = 32,
    barGap = 3,
    barRadius = 2,
    startLabel,
    endLabel = "Today",

    showLive = true,
    showServices = true,
    showLatency = true,
    showTooltip = true,
    periodLabel,

    width = 420,
    animate: animateProp = true,
    onDayClick,
    onServiceClick,
}: UptimeMonitorProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;
    const [hovered, setHovered] = useState<number | null>(null);

    // Uptime is the average of the days that have data, unless you pass one
    const measured = days.filter((d) => d.status !== "none");
    const calculated = measured.length
        ? measured.reduce((sum, d) => sum + (d.uptime ?? (d.status === "up" ? 100 : d.status === "degraded" ? 99.5 : 98)), 0) / measured.length
        : 100;
    const shownUptime = uptime ?? calculated;

    // Overall state comes from the worst service
    const overall: Exclude<UptimeStatus, "none"> = services.some((s) => s.status === "down")
        ? "down"
        : services.some((s) => s.status === "degraded")
            ? "degraded"
            : "up";
    const colorOf = (s: UptimeStatus) =>
        s === "up" ? upColor : s === "degraded" ? degradedColor : s === "down" ? downColor : undefined;
    const liveText = overall === "up" ? "All systems operational" : overall === "degraded" ? "Partial degradation" : "Major outage";

    const period = periodLabel ?? `uptime · last ${days.length} days`;
    const start = startLabel ?? `${days.length} days ago`;
    const hoveredDay = hovered !== null ? days[hovered] : null;
    const tooltipLeft = useMemo(() => (hovered === null ? 0 : ((hovered + 0.5) / days.length) * 100), [hovered, days.length]);

    return (
        <motion.div
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-5 text-neutral-900 dark:text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)] transition-colors duration-300"
            style={{ width: "100%", maxWidth: width }}
            initial={motionOn ? { opacity: 0, filter: "blur(4px)", y: 0 } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                    {icon && <span className="text-neutral-500 dark:text-neutral-400">{icon}</span>}
                    {title}
                </span>
                {showLive && (
                    <span className="flex items-center gap-2 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                        <span className="relative inline-block h-2 w-2">
                            {motionOn && (
                                <span
                                    className="absolute inset-0 rounded-full animate-ping"
                                    style={{ background: colorOf(overall), animationDuration: "1.8s" }}
                                />
                            )}
                            <span className="absolute inset-0 rounded-full" style={{ background: colorOf(overall) }} />
                        </span>
                        {liveText}
                    </span>
                )}
            </div>

            {/* Uptime */}
            <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-[32px] font-bold tracking-tight tabular-nums">{shownUptime.toFixed(2)}%</span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">{period}</span>
            </div>

            {/* Daily bars */}
            <div className="flex flex-col gap-2">
                <div className="relative">
                    <div className="flex" style={{ gap: barGap, height: barHeight }} onMouseLeave={() => setHovered(null)}>
                        {days.map((day, i) => {
                            const dim = hovered !== null && hovered !== i;
                            return (
                                <motion.button
                                    key={i}
                                    type="button"
                                    aria-label={`${day.date ?? `Day ${i + 1}`}: ${day.status === "none" ? "no data" : STATUS_TEXT[day.status]}`}
                                    onClick={() => onDayClick?.(day, i)}
                                    onMouseEnter={() => setHovered(i)}
                                    onFocus={() => setHovered(i)}
                                    onBlur={() => setHovered(null)}
                                    className={`h-full min-w-0 flex-1 origin-bottom focus-visible:outline-none ${day.status === "none" ? "bg-neutral-200 dark:bg-white/10" : ""}`}
                                    style={{
                                        borderRadius: barRadius,
                                        background: colorOf(day.status),
                                        opacity: dim ? 0.45 : 1,
                                        transition: "opacity 150ms ease",
                                    }}
                                    initial={motionOn ? { scaleY: 0 } : false}
                                    animate={{ scaleY: 1 }}
                                    transition={{ duration: 0.4, delay: motionOn ? 0.2 + i * 0.008 : 0, ease: [0.22, 1, 0.36, 1] }}
                                />
                            );
                        })}
                    </div>

                    {/* Tooltip */}
                    {showTooltip && hoveredDay && (
                        <div
                            className="pointer-events-none absolute bottom-full z-10 mb-2 flex w-max max-w-[220px] flex-col gap-0.5 rounded-lg bg-neutral-900 dark:bg-white px-2.5 py-1.5 text-white dark:text-neutral-900 shadow-lg"
                            style={{
                                left: `${tooltipLeft}%`,
                                transform: `translateX(${tooltipLeft < 20 ? "0" : tooltipLeft > 80 ? "-100%" : "-50%"})`,
                            }}
                        >
                            <span className="flex items-center gap-1.5 text-xs font-semibold">
                                <span className="h-1.5 w-1.5 rounded-full" style={{ background: colorOf(hoveredDay.status) ?? "#a1a1aa" }} />
                                {hoveredDay.date ?? `Day ${(hovered ?? 0) + 1}`}
                                {hoveredDay.uptime !== undefined && <span className="font-mono font-normal opacity-70">{hoveredDay.uptime.toFixed(2)}%</span>}
                            </span>
                            <span className="text-[11px] opacity-80">
                                {hoveredDay.note ?? (hoveredDay.status === "none" ? "No data" : "No incidents")}
                            </span>
                        </div>
                    )}
                </div>
                <div className="flex justify-between font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                    <span>{start}</span>
                    <span>{endLabel}</span>
                </div>
            </div>

            {/* Services */}
            {showServices && services.length > 0 && (
                <div className="flex flex-col gap-1 border-t border-neutral-100 dark:border-white/[0.06] pt-3">
                    {services.map((svc) => (
                        <button
                            key={svc.id}
                            type="button"
                            onClick={() => onServiceClick?.(svc)}
                            className="flex items-center justify-between gap-3 rounded-md px-1.5 py-1 text-left text-[13px] transition-colors hover:bg-neutral-50 dark:hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2"
                            style={{ "--tw-ring-color": upColor } as CSSProperties}
                        >
                            <span className="text-neutral-700 dark:text-neutral-300">{svc.name}</span>
                            <span className="flex items-center gap-3">
                                {showLatency && svc.latency && (
                                    <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">{svc.latency}</span>
                                )}
                                <span className="flex items-center gap-1.5 font-medium text-neutral-700 dark:text-neutral-300">
                                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: colorOf(svc.status) }} />
                                    {STATUS_TEXT[svc.status]}
                                </span>
                            </span>
                        </button>
                    ))}
                </div>
            )}
        </motion.div>
    );
}