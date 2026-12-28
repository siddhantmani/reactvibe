"use client";

import { CSSProperties, ReactNode, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface ScheduleEvent {
    id: string;
    title: string;
    start: string; // "HH:MM", 24h
    end: string; // "HH:MM", 24h
    location?: string;
    link?: string; // shows a Join button when this is the next event
    color?: string; // overrides the accent for this event
}

export const defaultEvents: ScheduleEvent[] = [
    { id: "standup", title: "Standup", start: "09:30", end: "10:00", location: "Zoom" },
    { id: "review", title: "Design review", start: "11:00", end: "12:00", location: "Room 2", link: "#" },
    { id: "lunch", title: "Lunch with Alex", start: "13:00", end: "13:45" },
];

const toMin = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return (h || 0) * 60 + (m || 0);
};

const fmtTime = (min: number, format: "24h" | "12h") => {
    const h = Math.floor(min / 60) % 24;
    const m = min % 60;
    if (format === "24h") return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    const h12 = h % 12 || 12;
    return `${h12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`;
};

const fmtGap = (min: number) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)}h${min % 60 ? ` ${min % 60}m` : ""}`);

// Puts overlapping events side by side
const layoutColumns = (events: ScheduleEvent[]) => {
    const sorted = [...events].sort((a, b) => toMin(a.start) - toMin(b.start));
    const placed: { event: ScheduleEvent; col: number; cols: number }[] = [];
    let group: { event: ScheduleEvent; col: number }[] = [];
    let groupEnd = -1;

    const flush = () => {
        const cols = Math.max(1, ...group.map((g) => g.col + 1));
        group.forEach((g) => placed.push({ ...g, cols }));
        group = [];
    };

    sorted.forEach((event) => {
        const s = toMin(event.start);
        if (s >= groupEnd && group.length) flush();
        const used = new Set(group.filter((g) => toMin(g.event.end) > s).map((g) => g.col));
        let col = 0;
        while (used.has(col)) col++;
        group.push({ event, col });
        groupEnd = Math.max(groupEnd, toMin(event.end));
    });
    if (group.length) flush();
    return placed;
};

export interface TodayScheduleProps {
    title?: string;
    dateLabel?: string;
    icon?: ReactNode;
    events?: ScheduleEvent[];
    now?: string; // "HH:MM" to freeze the clock (demos); leave empty for the live time
    accentColor?: string;
    nowColor?: string;

    // Timeline
    startHour?: number;
    endHour?: number;
    hourHeight?: number;
    timeFormat?: "24h" | "12h";

    // Content
    showNowLine?: boolean;
    showNextUp?: boolean;
    dimPast?: boolean;
    joinLabel?: string;
    emptyText?: string;

    // Card
    width?: number;
    animate?: boolean;
    onEventClick?: (event: ScheduleEvent) => void;
    onJoin?: (event: ScheduleEvent) => void;
}

export default function TodaySchedule({
    title = "Today",
    dateLabel,
    icon,
    events = defaultEvents,
    now,
    accentColor = "#4f46e5",
    nowColor = "#dc2626",

    startHour,
    endHour,
    hourHeight = 44,
    timeFormat = "24h",

    showNowLine = true,
    showNextUp = true,
    dimPast = true,
    joinLabel = "Join",
    emptyText = "No events today",

    width = 360,
    animate: animateProp = true,
    onEventClick,
    onJoin,
}: TodayScheduleProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;

    // clock 
    const readClock = () => {
        const d = new Date();
        return d.getHours() * 60 + d.getMinutes();
    };
    const [liveMin, setLiveMin] = useState<number | null>(null); // null on the server, set after mount
    useEffect(() => {
        if (now) return;
        setLiveMin(readClock());
        const id = setInterval(() => setLiveMin(readClock()), 30_000);
        return () => clearInterval(id);
    }, [now]);
    const nowMin = now ? toMin(now) : liveMin;

    const [today, setToday] = useState("");
    useEffect(() => {
        setToday(new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }));
    }, []);

    // range & layout 
    const firstStart = events.length ? Math.min(...events.map((e) => toMin(e.start))) : 9 * 60;
    const lastEnd = events.length ? Math.max(...events.map((e) => toMin(e.end))) : 17 * 60;
    const fromH = startHour ?? Math.floor(firstStart / 60);
    const toH = Math.max(fromH + 1, endHour ?? Math.ceil(lastEnd / 60));
    const hours = Array.from({ length: toH - fromH + 1 }, (_, i) => fromH + i);
    const yOf = (min: number) => ((min - fromH * 60) / 60) * hourHeight + 7;
    const gridH = (toH - fromH) * hourHeight + 16;

    const placed = useMemo(() => layoutColumns(events), [events]);

    // current & next 
    const sorted = useMemo(() => [...events].sort((a, b) => toMin(a.start) - toMin(b.start)), [events]);
    const current = nowMin !== null ? sorted.find((e) => toMin(e.start) <= nowMin && nowMin < toMin(e.end)) : undefined;
    const next = nowMin !== null ? sorted.find((e) => toMin(e.start) > nowMin) : undefined;
    const nowVisible = showNowLine && nowMin !== null && nowMin >= fromH * 60 && nowMin <= toH * 60;

    const labelW = timeFormat === "12h" ? 46 : 38;

    return (
        <motion.div
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-5 text-neutral-900 dark:text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)] transition-colors duration-300"
            style={{ width: "100%", maxWidth: width }}
            initial={motionOn ? { opacity: 0, filter: "blur(3px)" } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                    {icon && <span className="text-neutral-500 dark:text-neutral-400">{icon}</span>}
                    {title}
                </span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">{dateLabel ?? today}</span>
            </div>

            {events.length === 0 ? (
                <div className="flex h-32 items-center justify-center rounded-xl border border-dashed border-neutral-200 dark:border-white/10 text-sm text-neutral-500 dark:text-neutral-400">
                    {emptyText}
                </div>
            ) : (
                <div className="relative" style={{ height: gridH }}>
                    {/* Hour lines */}
                    {hours.map((h) => (
                        <div key={h} className="absolute inset-x-0 flex items-start gap-2.5" style={{ top: (h - fromH) * hourHeight }}>
                            <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400" style={{ width: labelW }}>
                                {fmtTime(h * 60, timeFormat)}
                            </span>
                            <span className="mt-[7px] h-px flex-1 bg-neutral-100 dark:bg-white/[0.06]" />
                        </div>
                    ))}

                    {/* Events */}
                    {placed.map(({ event, col, cols }, i) => {
                        const s = toMin(event.start);
                        const e = toMin(event.end);
                        const isCurrent = current?.id === event.id;
                        const isNext = !current && next?.id === event.id;
                        const isPast = nowMin !== null && e <= nowMin;
                        const color = event.color ?? accentColor;
                        const solid = isCurrent || isNext;
                        const left = labelW + 10;
                        const tall = (e - s) / 60 * hourHeight - 4;
                        return (
                            <motion.button
                                key={event.id}
                                type="button"
                                onClick={() => onEventClick?.(event)}
                                className="absolute flex flex-col gap-0.5 overflow-hidden rounded-lg px-2.5 py-1.5 text-left focus-visible:outline-none focus-visible:ring-2"
                                style={
                                    {
                                        top: yOf(s),
                                        height: Math.max(32, tall),
                                        left: `calc(${left}px + (100% - ${left}px) * ${col / cols})`,
                                        width: `calc((100% - ${left}px) / ${cols} - ${cols > 1 ? 3 : 0}px)`,
                                        background: solid ? color : `color-mix(in srgb, ${color} 10%, transparent)`,
                                        color: solid ? "#ffffff" : undefined,
                                        "--tw-ring-color": color,
                                    } as CSSProperties
                                }
                                initial={motionOn ? { opacity: 0, x: 6 } : false}
                                animate={{ opacity: dimPast && isPast ? 0.5 : 1, x: 0 }}
                                transition={{ duration: 0.4, delay: motionOn ? 0.15 + i * 0.07 : 0 }}
                            >
                                <span className="truncate text-xs font-semibold">{event.title}</span>
                                {tall > 34 && (
                                    <span className={`truncate text-[11px] ${solid ? "text-white/85" : "text-neutral-500 dark:text-neutral-400"}`}>
                                        {fmtTime(s, timeFormat)}
                                        {event.location ? ` · ${event.location}` : ""}
                                    </span>
                                )}
                            </motion.button>
                        );
                    })}

                    {/* Now line */}
                    {nowVisible && nowMin !== null && (
                        <motion.div
                            className="pointer-events-none absolute right-0 z-10 flex items-center"
                            style={{ left: labelW + 2 }}
                            initial={false}
                            animate={{ top: yOf(nowMin) - 4 }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <span className="relative h-2 w-2">
                                {motionOn && <span className="absolute inset-0 animate-ping rounded-full" style={{ background: nowColor, animationDuration: "2s" }} />}
                                <span className="absolute inset-0 rounded-full" style={{ background: nowColor }} />
                            </span>
                            <span className="h-[1.5px] flex-1" style={{ background: nowColor }} />
                        </motion.div>
                    )}
                </div>
            )}

            {/* Next up */}
            {showNextUp && nowMin !== null && (current || next) && (
                <div className="flex items-center justify-between gap-3 rounded-[10px] bg-neutral-100 dark:bg-white/[0.06] px-3 py-2.5">
                    <span className="text-xs text-neutral-700 dark:text-neutral-300">
                        {current ? (
                            <>
                                Now: <span className="font-semibold text-neutral-900 dark:text-neutral-100">{current.title}</span>, ends in{" "}
                                {fmtGap(toMin(current.end) - nowMin)}
                            </>
                        ) : (
                            next && (
                                <>
                                    Next: <span className="font-semibold text-neutral-900 dark:text-neutral-100">{next.title}</span> in{" "}
                                    {fmtGap(toMin(next.start) - nowMin)}
                                </>
                            )
                        )}
                    </span>
                    {(() => {
                        const target = current ?? next;
                        if (!target?.link) return null;
                        return (
                            <a
                                href={target.link}
                                onClick={() => onJoin?.(target)}
                                className="whitespace-nowrap text-xs font-semibold no-underline hover:underline"
                                style={{ color: target.color ?? accentColor }}
                            >
                                {joinLabel}
                            </a>
                        );
                    })()}
                </div>
            )}
        </motion.div>
    );
}