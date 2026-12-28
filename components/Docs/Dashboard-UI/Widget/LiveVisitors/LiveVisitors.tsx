"use client";

import { CSSProperties, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

export interface LivePage {
    path: string;
    count: number;
}

export const defaultHistory = [
    52, 61, 48, 57, 66, 59, 71, 64, 55, 62, 74, 69, 58, 66, 80, 72, 63, 70, 77, 68,
    61, 73, 85, 78, 66, 74, 81, 76, 88, 92,
];

export const defaultPages: LivePage[] = [
    { path: "/pricing", count: 312 },
    { path: "/docs/install", count: 204 },
    { path: "/blog/launch", count: 156 },
    { path: "/changelog", count: 98 },
];

export interface LiveVisitorsProps {
    title?: string;
    icon?: ReactNode;
    count?: number;
    history?: number[];
    pages?: LivePage[];
    accentColor?: string;
    liveColor?: string;

    // Live updates
    simulate?: boolean;
    updateInterval?: number;

    // Labels
    countLabel?: string;
    startLabel?: string;
    endLabel?: string;
    pagesTitle?: string;
    locale?: string;

    // Chart
    showChart?: boolean;
    chartHeight?: number;
    barGap?: number;
    showTooltip?: boolean;

    // Pages
    showPages?: boolean;
    maxPages?: number;

    // Card
    showLive?: boolean;
    showChange?: boolean;
    width?: number;
    animate?: boolean;
    onPageClick?: (page: LivePage) => void;
}

type Bar = { id: number; value: number };

const rand = (min: number, max: number) => Math.round(min + Math.random() * (max - min));

export default function LiveVisitors({
    title = "Live visitors",
    icon,
    count = 1248,
    history = defaultHistory,
    pages = defaultPages,
    accentColor = "#16a34a",
    liveColor = "#16a34a",

    simulate = false,
    updateInterval = 3,

    countLabel = "on site now",
    startLabel,
    endLabel = "now",
    pagesTitle = "Top pages",
    locale = "en-US",

    showChart = true,
    chartHeight = 56,
    barGap = 3,
    showTooltip = true,

    showPages = true,
    maxPages = 3,

    showLive = true,
    showChange = true,
    width = 380,
    animate: animateProp = true,
    onPageClick,
}: LiveVisitorsProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;
    const fmt = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }), [locale]);

    // state (from props, or simulated) 
    const nextId = useRef(history.length);
    const [current, setCurrent] = useState(count);
    const [bars, setBars] = useState<Bar[]>(() => history.map((value, id) => ({ id, value })));
    const [livePages, setLivePages] = useState(pages);
    const [change, setChange] = useState<{ id: number; diff: number } | null>(null);

    // Follow the props when they change (real data)
    useEffect(() => setCurrent(count), [count]);
    useEffect(() => {
        nextId.current = history.length;
        setBars(history.map((value, id) => ({ id, value })));
    }, [history]);
    useEffect(() => setLivePages(pages), [pages]);

    // Demo mode: a gentle random walk every `updateInterval` seconds
    useEffect(() => {
        if (!simulate || reduceMotion) return;
        const id = setInterval(() => {
            setCurrent((c) => Math.max(0, c + rand(-9, 12)));
            setBars((b) => [...b.slice(1), { id: nextId.current++, value: Math.max(8, Math.min(120, b[b.length - 1].value + rand(-14, 14))) }]);
            setLivePages((ps) => ps.map((p) => ({ ...p, count: Math.max(1, p.count + rand(-6, 7)) })));
        }, updateInterval * 1000);
        return () => clearInterval(id);
    }, [simulate, reduceMotion, updateInterval]);

    // Flash the change next to the number
    const prevCount = useRef(current);
    useEffect(() => {
        const diff = current - prevCount.current;
        prevCount.current = current;
        if (!diff || !showChange) return;
        setChange({ id: Date.now(), diff });
        const t = setTimeout(() => setChange(null), 1600);
        return () => clearTimeout(t);
    }, [current, showChange]);

    // smooth number: motion value + reserved width 
    const countValue = useMotionValue(motionOn ? 0 : current);
    const countText = useTransform(countValue, (v) => fmt.format(Math.round(v)));
    useEffect(() => {
        if (!motionOn) {
            countValue.set(current);
            return;
        }
        const controls = animate(countValue, current, { duration: 0.8, ease: [0.22, 1, 0.36, 1] });
        return () => controls.stop();
    }, [current, motionOn, countValue]);

    // chart 
    const [hoverBar, setHoverBar] = useState<number | null>(null);
    const maxBar = Math.max(1, ...bars.map((b) => b.value));
    const hovered = hoverBar !== null ? bars[hoverBar] : null;
    const minutesAgo = hoverBar !== null ? bars.length - 1 - hoverBar : 0;

    // pages 
    const topPages = useMemo(() => [...livePages].sort((a, b) => b.count - a.count).slice(0, maxPages), [livePages, maxPages]);
    const maxPage = Math.max(1, ...topPages.map((p) => p.count));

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
                {showLive && (
                    <span className="flex items-center gap-2 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                        <span className="relative inline-block h-2 w-2">
                            {motionOn && (
                                <span className="absolute inset-0 animate-ping rounded-full" style={{ background: liveColor, animationDuration: "1.8s" }} />
                            )}
                            <span className="absolute inset-0 rounded-full" style={{ background: liveColor }} />
                        </span>
                        Live
                    </span>
                )}
            </div>

            {/* Count */}
            <div className="flex flex-wrap items-baseline gap-2" aria-live="polite">
                <span className="inline-grid text-4xl font-bold tracking-tight tabular-nums">
                    <span className="invisible col-start-1 row-start-1" aria-hidden="true">
                        {fmt.format(current)}
                    </span>
                    <motion.span className="col-start-1 row-start-1">{countText}</motion.span>
                </span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">{countLabel}</span>
                <AnimatePresence>
                    {change && (
                        <motion.span
                            key={change.id}
                            className={`font-mono text-[11px] font-medium ${change.diff > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.25 }}
                        >
                            {change.diff > 0 ? "+" : "−"}
                            {Math.abs(change.diff)}
                        </motion.span>
                    )}
                </AnimatePresence>
            </div>

            {/* Per-minute chart */}
            {showChart && bars.length > 0 && (
                <div className="flex flex-col gap-2">
                    <div className="relative">
                        <div className="flex items-end overflow-hidden" style={{ height: chartHeight, gap: barGap }} onMouseLeave={() => setHoverBar(null)}>
                            <AnimatePresence initial={false}>
                                {bars.map((bar, i) => {
                                    const latest = i === bars.length - 1;
                                    const dim = hoverBar !== null ? hoverBar !== i : !latest;
                                    return (
                                        <motion.span
                                            key={bar.id}
                                            layout={motionOn}
                                            onMouseEnter={() => setHoverBar(i)}
                                            className="min-w-0 flex-1 rounded-[2px]"
                                            style={{ background: accentColor, opacity: dim ? 0.35 : 1, transition: "opacity 150ms ease" }}
                                            initial={motionOn ? { height: 0 } : false}
                                            animate={{ height: `${(bar.value / maxBar) * 100}%` }}
                                            exit={{ flexGrow: 0, width: 0, opacity: 0 }}
                                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                        />
                                    );
                                })}
                            </AnimatePresence>
                        </div>

                        {showTooltip && hovered && hoverBar !== null && (
                            <div
                                className="pointer-events-none absolute bottom-full z-10 mb-2 whitespace-nowrap rounded-lg bg-neutral-900 dark:bg-white px-2.5 py-1.5 text-xs text-white dark:text-neutral-900 shadow-lg"
                                style={{
                                    left: `${((hoverBar + 0.5) / bars.length) * 100}%`,
                                    transform: `translateX(${hoverBar < 5 ? "0" : hoverBar > bars.length - 6 ? "-100%" : "-50%"})`,
                                }}
                            >
                                <span className="font-semibold tabular-nums">{fmt.format(hovered.value)}</span>{" "}
                                <span className="opacity-80">{minutesAgo === 0 ? "this minute" : `${minutesAgo} min ago`}</span>
                            </div>
                        )}
                    </div>
                    <div className="flex justify-between font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                        <span>{startLabel ?? `${bars.length} min ago`}</span>
                        <span>{endLabel}</span>
                    </div>
                </div>
            )}

            {/* Top pages */}
            {showPages && topPages.length > 0 && (
                <div className="flex flex-col gap-1 border-t border-neutral-100 dark:border-white/[0.06] pt-3">
                    <span className="px-2 pb-1 text-xs text-neutral-500 dark:text-neutral-400">{pagesTitle}</span>
                    {topPages.map((page) => (
                        <motion.button
                            key={page.path}
                            layout={motionOn ? "position" : false}
                            type="button"
                            onClick={() => onPageClick?.(page)}
                            className="relative flex items-center justify-between overflow-hidden rounded-md px-2 py-1.5 text-left focus-visible:outline-none focus-visible:ring-2"
                            style={{ "--tw-ring-color": accentColor } as CSSProperties}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <motion.span
                                className="absolute inset-y-0 left-0 rounded-md bg-neutral-100 dark:bg-white/[0.06]"
                                initial={motionOn ? { width: 0 } : false}
                                animate={{ width: `${(page.count / maxPage) * 100}%` }}
                                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            />
                            <span className="relative truncate font-mono text-xs text-neutral-700 dark:text-neutral-300">{page.path}</span>
                            <span className="relative text-[13px] font-semibold tabular-nums">{fmt.format(page.count)}</span>
                        </motion.button>
                    ))}
                </div>
            )}
        </motion.div>
    );
}