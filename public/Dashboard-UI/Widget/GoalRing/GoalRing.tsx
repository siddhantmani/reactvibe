"use client";

import { CSSProperties, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";

export interface GoalSource {
    id: string;
    label: string;
    value: number;
    color?: string; // defaults to the accent at decreasing strength
}

export interface GoalStatusLabels {
    onTrack: string;
    atRisk: string;
    behind: string;
    done: string;
}

export const defaultSources: GoalSource[] = [
    { id: "organic", label: "Organic", value: 3840 },
    { id: "referral", label: "Referral", value: 2160 },
    { id: "paid", label: "Paid ads", value: 1200 },
];

export const defaultStatusLabels: GoalStatusLabels = {
    onTrack: "On track",
    atRisk: "At risk",
    behind: "Behind",
    done: "Goal reached",
};

const STATUS_STYLE = {
    onTrack: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
    atRisk: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
    behind: "bg-red-500/15 text-red-700 dark:text-red-400",
    done: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
};

export interface GoalRingProps {
    title?: string;
    icon?: ReactNode;
    target?: number;
    sources?: GoalSource[];
    accentColor?: string;

    // Timeline
    daysLeft?: number;
    daysTotal?: number;
    status?: "auto" | "onTrack" | "atRisk" | "behind" | "done";
    statusLabels?: GoalStatusLabels;

    // Number format
    prefix?: string;
    suffix?: string;
    locale?: string;
    unitPerDay?: string;

    // Ring
    ringSize?: number;
    ringThickness?: number;
    segmented?: boolean;
    segmentGap?: number;
    roundedCaps?: boolean;
    showPaceMarker?: boolean;

    // Content
    showLegend?: boolean;
    showFooter?: boolean;

    // Card
    width?: number;
    animate?: boolean;
    onSourceClick?: (source: GoalSource) => void;
}

export default function GoalRing({
    title = "Q4 signup goal",
    icon,
    target = 10000,
    sources = defaultSources,
    accentColor = "#4f46e5",

    daysLeft = 28,
    daysTotal = 92,
    status = "auto",
    statusLabels = defaultStatusLabels,

    prefix = "",
    suffix = "",
    locale = "en-US",
    unitPerDay = "/ day",

    ringSize = 140,
    ringThickness = 12,
    segmented = true,
    segmentGap = 3,
    roundedCaps = true,
    showPaceMarker = true,

    showLegend = true,
    showFooter = true,

    width = 400,
    animate: animateProp = true,
    onSourceClick,
}: GoalRingProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;
    const fmt = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }), [locale]);

    const current = sources.reduce((sum, s) => sum + s.value, 0);
    const ratio = target > 0 ? current / target : 0;
    const pct = Math.round(ratio * 100);

    /* ---------- pace & status ---------- */
    const elapsed = daysTotal > 0 ? Math.min(1, Math.max(0, (daysTotal - daysLeft) / daysTotal)) : 1;
    const remaining = Math.max(0, target - current);
    const perDay = daysLeft > 0 ? Math.ceil(remaining / daysLeft) : remaining;
    const autoStatus: keyof GoalStatusLabels =
        ratio >= 1 ? "done" : ratio >= elapsed ? "onTrack" : ratio >= elapsed * 0.85 ? "atRisk" : "behind";
    const statusKey = status === "auto" ? autoStatus : status;

    // draw-in progress (0 → 1) 
    const [progress, setProgress] = useState(motionOn ? 0 : 1);
    const progressRef = useRef(progress);
    useEffect(() => {
        if (!motionOn) {
            setProgress(1);
            return;
        }
        progressRef.current = 0;
        const controls = animate(0, 1, {
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (v) => {
                progressRef.current = v;
                setProgress(v);
            },
        });
        return () => controls.stop();
    }, [motionOn, current, target]);

    // ring geometry 
    const [hovered, setHovered] = useState<string | null>(null);
    const r = (ringSize - ringThickness) / 2;
    const c = 2 * Math.PI * r;
    const capped = Math.min(1, ratio);

    const segments = useMemo(() => {
        const list = segmented ? sources : [{ id: "all", label: "Total", value: current } as GoalSource];
        let offset = 0;
        return list.map((s, i) => {
            const share = target > 0 ? s.value / target : 0;
            const len = Math.max(0, Math.min(share, capped - offset / c) * c);
            const seg = {
                source: s,
                start: offset,
                len,
                color: s.color ?? accentColor,
                strength: s.color ? 1 : Math.max(0.3, 1 - i * 0.3),
            };
            offset += len;
            return seg;
        });
    }, [segmented, sources, current, target, capped, c, accentColor]);

    const drawn = capped * c * progress; // how much of the ring is visible right now
    const gap = segmented && segments.length > 1 ? segmentGap : 0;
    // Round caps poke out half the thickness on each end, so leave room for them between segments
    const capPad = gap > 0 && roundedCaps ? ringThickness / 2 : 0;
    const shownCurrent = current * progress;

    // Expected position today, as a small tick on the ring
    const paceAngle = elapsed * 360 - 90;
    const paceRad = (paceAngle * Math.PI) / 180;
    const inner = r - ringThickness / 2 - 3;
    const outer = r + ringThickness / 2 + 3;
    const cx = ringSize / 2;

    return (
        <motion.div
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-5 text-neutral-900 dark:text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)] transition-colors duration-300"
            style={{ width: "100%", maxWidth: width }}
            initial={motionOn ? { opacity: 0, filter: "blur(4px)", y: 8 } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                    {icon && <span className="text-neutral-500 dark:text-neutral-400">{icon}</span>}
                    {title}
                </span>
                <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLE[statusKey]}`}>
                    {statusLabels[statusKey]}
                </span>
            </div>

            <div className="flex flex-wrap items-center gap-6">
                {/* Ring */}
                <div className="relative shrink-0" style={{ width: ringSize, height: ringSize }}>
                    <svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`} aria-hidden="true">
                        <circle
                            cx={cx}
                            cy={cx}
                            r={r}
                            fill="none"
                            strokeWidth={ringThickness}
                            className="stroke-neutral-100 dark:stroke-white/[0.06]"
                        />
                        <g transform={`rotate(-90 ${cx} ${cx})`}>
                            {segments.map((seg) => {
                                const visible = Math.max(0, Math.min(seg.len, drawn - seg.start));
                                const len = visible - gap - capPad * 2;
                                if (len <= 0) return null;
                                const dim = hovered !== null && hovered !== seg.source.id;
                                return (
                                    <circle
                                        key={seg.source.id}
                                        cx={cx}
                                        cy={cx}
                                        r={r}
                                        fill="none"
                                        stroke={seg.color}
                                        strokeWidth={ringThickness}
                                        strokeLinecap={roundedCaps ? "round" : "butt"}
                                        strokeDasharray={`${len} ${c}`}
                                        strokeDashoffset={-(seg.start + gap / 2 + capPad)}
                                        style={{
                                            opacity: (dim ? 0.25 : 1) * seg.strength,
                                            transition: "opacity 250ms ease",
                                        }}
                                    />
                                );
                            })}
                        </g>
                        {showPaceMarker && statusKey !== "done" && (
                            <line
                                x1={cx + inner * Math.cos(paceRad)}
                                y1={cx + inner * Math.sin(paceRad)}
                                x2={cx + outer * Math.cos(paceRad)}
                                y2={cx + outer * Math.sin(paceRad)}
                                strokeWidth={2}
                                strokeLinecap="round"
                                className="stroke-neutral-900 dark:stroke-white"
                                style={{ opacity: progress }}
                            >
                                <title>Expected by today</title>
                            </line>
                        )}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-[26px] font-bold tabular-nums leading-tight">{Math.round(pct * progress)}%</span>
                        <span className="text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums">
                            {prefix}
                            {fmt.format(shownCurrent)}
                            {suffix} / {prefix}
                            {fmt.format(target)}
                            {suffix}
                        </span>
                    </div>
                </div>

                {/* Legend */}
                {showLegend && (
                    <div className="flex min-w-[140px] flex-1 flex-col gap-1">
                        {sources.map((s, i) => {
                            const strength = s.color ? 1 : Math.max(0.3, 1 - i * 0.3);
                            return (
                                <button
                                    key={s.id}
                                    type="button"
                                    onClick={() => onSourceClick?.(s)}
                                    onMouseEnter={() => segmented && setHovered(s.id)}
                                    onMouseLeave={() => setHovered(null)}
                                    onFocus={() => segmented && setHovered(s.id)}
                                    onBlur={() => setHovered(null)}
                                    className="flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-neutral-50 dark:hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2"
                                    style={{ "--tw-ring-color": accentColor } as CSSProperties}
                                >
                                    <span className="flex items-center gap-2 text-[13px] text-neutral-700 dark:text-neutral-300">
                                        <span className="h-2 w-2 rounded-[2px]" style={{ background: s.color ?? accentColor, opacity: strength }} />
                                        {s.label}
                                    </span>
                                    <span className="text-[13px] font-semibold tabular-nums">
                                        {prefix}
                                        {fmt.format(s.value)}
                                        {suffix}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Footer */}
            {showFooter && (
                <div className="flex justify-between border-t border-neutral-100 dark:border-white/[0.06] pt-3.5 text-xs text-neutral-500 dark:text-neutral-400">
                    <span>{statusKey === "done" ? "Target hit" : `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left`}</span>
                    <span>
                        {statusKey === "done" ? (
                            `${prefix}${fmt.format(current - target)}${suffix} over target`
                        ) : (
                            <>
                                Need{" "}
                                <span className="font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">
                                    {prefix}
                                    {fmt.format(perDay)}
                                    {suffix}
                                </span>{" "}
                                {unitPerDay}
                            </>
                        )}
                    </span>
                </div>
            )}
        </motion.div>
    );
}