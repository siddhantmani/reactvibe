"use client";

import { CSSProperties, ReactNode, useEffect, useMemo, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

export interface ScoreGroup {
    id: "promoters" | "passives" | "detractors";
    label: string;
    count: number; // number of responses in this group
    range: string; // which answers fall here, e.g. "9–10"
    color: string;
}

export interface ScoreRating {
    min: number; // NPS from this value up gets this rating
    label: string;
    color: string;
}

// The three groups of an NPS survey. The score is worked out from these counts.
export const defaultGroups: ScoreGroup[] = [
    { id: "promoters", label: "Promoters", count: 646, range: "9–10", color: "#16a34a" },
    { id: "passives", label: "Passives", count: 250, range: "7–8", color: "#a1a1aa" },
    { id: "detractors", label: "Detractors", count: 146, range: "0–6", color: "#dc2626" },
];

// How a score is described. Each score uses the last rating whose `min` it reaches.
export const defaultRatings: ScoreRating[] = [
    { min: -100, label: "Needs work", color: "#dc2626" },
    { min: 0, label: "Good", color: "#f59e0b" },
    { min: 30, label: "Great", color: "#16a34a" },
    { min: 70, label: "Excellent", color: "#15803d" },
];

export interface SatisfactionScoreProps {
    title?: string;
    icon?: ReactNode;
    groups?: ScoreGroup[];
    ratings?: ScoreRating[];
    previousScore?: number; // shows "▲ 6 pts" when set
    scoreLabel?: string;
    responsesLabel?: string;
    locale?: string;

    // Gauge
    gaugeWidth?: number;
    gaugeThickness?: number;
    showMarker?: boolean;
    showRating?: boolean;

    // Breakdown
    showBreakdown?: boolean;
    barHeight?: number;

    // Card
    width?: number;
    animate?: boolean;
    onGroupClick?: (group: ScoreGroup) => void;
}

export default function SatisfactionScore({
    title = "Customer satisfaction",
    icon,
    groups = defaultGroups,
    ratings = defaultRatings,
    previousScore = 42,
    scoreLabel = "NPS",
    responsesLabel = "responses",
    locale = "en-US",

    gaugeWidth = 200,
    gaugeThickness = 14,
    showMarker = true,
    showRating = true,

    showBreakdown = true,
    barHeight = 10,

    width = 380,
    animate: animateProp = true,
    onGroupClick,
}: SatisfactionScoreProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;
    const [hovered, setHovered] = useState<string | null>(null);
    const fmt = useMemo(() => new Intl.NumberFormat(locale), [locale]);

    // NPS maths: % promoters − % detractors 
    const total = groups.reduce((s, g) => s + g.count, 0);
    const share = (id: ScoreGroup["id"]) => {
        const g = groups.find((x) => x.id === id);
        return total && g ? (g.count / total) * 100 : 0;
    };
    const score = Math.round(share("promoters") - share("detractors"));
    const change = previousScore !== undefined ? score - previousScore : null;
    const rating = ratings.reduce<ScoreRating | undefined>((found, r) => (score >= r.min ? r : found), undefined);
    const fillColor = rating?.color ?? "#16a34a";

    // smooth score number 
    const mv = useMotionValue(motionOn ? 0 : score);
    const scoreText = useTransform(mv, (v) => {
        const n = Math.round(v);
        return n > 0 ? `+${n}` : `${n}`;
    });
    useEffect(() => {
        if (!motionOn) {
            mv.set(score);
            return;
        }
        const c = animate(mv, score, { duration: 1.2, ease: [0.22, 1, 0.36, 1] });
        return () => c.stop();
    }, [score, motionOn, mv]);

    // gauge geometry (half circle from −100 to +100) 
    const r = (gaugeWidth - gaugeThickness) / 2;
    const cx = gaugeWidth / 2;
    const cy = r + gaugeThickness / 2;
    const arcPath = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
    const fraction = Math.min(1, Math.max(0, (score + 100) / 200));
    const gaugeH = cy + gaugeThickness / 2;

    const hoverProps = (id: string) => ({
        onMouseEnter: () => setHovered(id),
        onMouseLeave: () => setHovered(null),
        onFocus: () => setHovered(id),
        onBlur: () => setHovered(null),
    });
    const hoveredGroup = groups.find((g) => g.id === hovered);

    return (
        <motion.div
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-5 text-neutral-900 dark:text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)] transition-colors duration-300"
            style={{ width: "100%", maxWidth: width }}
            initial={motionOn ? { opacity: 0, filter: "blur(4px)", y: 8 } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                    {icon && <span className="text-neutral-500 dark:text-neutral-400">{icon}</span>}
                    {title}
                </span>
                {change !== null && change !== 0 && (
                    <span
                        className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${change > 0 ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" : "bg-red-500/15 text-red-700 dark:text-red-400"
                            }`}
                    >
                        {change > 0 ? "▲" : "▼"} {Math.abs(change)} pts
                    </span>
                )}
            </div>

            {/* Gauge */}
            <div className="flex flex-col items-center gap-1">
                <div className="relative" style={{ width: gaugeWidth, height: gaugeH }}>
                    <svg width={gaugeWidth} height={gaugeH} viewBox={`0 0 ${gaugeWidth} ${gaugeH}`} className="overflow-visible" aria-hidden="true">
                        <path d={arcPath} fill="none" strokeWidth={gaugeThickness} strokeLinecap="round" className="stroke-neutral-100 dark:stroke-white/[0.06]" />
                        <motion.path
                            d={arcPath}
                            fill="none"
                            strokeWidth={gaugeThickness}
                            strokeLinecap="round"
                            initial={motionOn ? { pathLength: 0, stroke: fillColor } : false}
                            animate={{ pathLength: Math.max(0.001, fraction), stroke: fillColor }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        />
                        {/* Zero mark at the top */}
                        <line
                            x1={cx}
                            y1={cy - r - gaugeThickness / 2 - 4}
                            x2={cx}
                            y2={cy - r - gaugeThickness / 2 - 9}
                            strokeWidth={1.5}
                            strokeLinecap="round"
                            className="stroke-neutral-300 dark:stroke-white/25"
                        />
                    </svg>

                    {/* Marker: a dot that rotates around the centre to the score */}
                    {showMarker && (
                        <motion.div
                            className="pointer-events-none absolute"
                            style={{ left: cx - r, top: cy - r, width: r * 2, height: r * 2, transformOrigin: "50% 50%" }}
                            initial={motionOn ? { rotate: 0 } : false}
                            animate={{ rotate: fraction * 180 }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <span
                                className="absolute rounded-full border-2 bg-white dark:bg-[#0c0c0e]"
                                style={{
                                    left: -gaugeThickness / 2 - 1,
                                    top: r - gaugeThickness / 2 - 1,
                                    width: gaugeThickness + 2,
                                    height: gaugeThickness + 2,
                                    borderColor: fillColor,
                                }}
                            />
                        </motion.div>
                    )}

                    {/* Score */}
                    <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
                        <span className="inline-grid text-[34px] font-bold leading-none tracking-tight tabular-nums">
                            <span className="invisible col-start-1 row-start-1" aria-hidden="true">
                                +100
                            </span>
                            <motion.span className="col-start-1 row-start-1 text-center">{scoreText}</motion.span>
                        </span>
                    </div>
                </div>

                <span className="flex items-center gap-1.5 text-[11px] text-neutral-500 dark:text-neutral-400">
                    {showRating && rating && (
                        <>
                            <span className="font-semibold" style={{ color: rating.color }}>
                                {rating.label}
                            </span>
                            ·
                        </>
                    )}
                    {scoreLabel} · {fmt.format(total)} {responsesLabel}
                </span>
            </div>

            {/* Breakdown */}
            {showBreakdown && total > 0 && (
                <div className="flex flex-col gap-3">
                    <div className="relative">
                        <div className="flex gap-[3px] overflow-hidden rounded-full" style={{ height: barHeight }}>
                            {groups.map((g, i) => (
                                <motion.span
                                    key={g.id}
                                    {...hoverProps(g.id)}
                                    className="h-full origin-left"
                                    style={{
                                        width: `${(g.count / total) * 100}%`,
                                        background: g.color,
                                        opacity: hovered && hovered !== g.id ? 0.3 : 1,
                                        transition: "opacity 200ms ease",
                                    }}
                                    initial={motionOn ? { scaleX: 0 } : false}
                                    animate={{ scaleX: 1 }}
                                    transition={{ duration: 0.8, delay: motionOn ? 0.3 + i * 0.1 : 0, ease: [0.22, 1, 0.36, 1] }}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-between gap-2">
                        {groups.map((g) => (
                            <button
                                key={g.id}
                                type="button"
                                onClick={() => onGroupClick?.(g)}
                                {...hoverProps(g.id)}
                                className="flex flex-col gap-0.5 rounded-md px-1.5 py-1 text-left transition-colors hover:bg-neutral-50 dark:hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2"
                                style={{ "--tw-ring-color": g.color, opacity: hovered && hovered !== g.id ? 0.5 : 1 } as CSSProperties}
                            >
                                <span className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                                    <span className="h-2 w-2 rounded-[2px]" style={{ background: g.color }} />
                                    {g.label}
                                </span>
                                <span className="pl-3.5 text-sm font-semibold tabular-nums">{Math.round((g.count / total) * 100)}%</span>
                            </button>
                        ))}
                    </div>

                    {/* Detail for the hovered group, in a fixed spot so nothing jumps */}
                    <div className="h-4 text-center text-[11px] text-neutral-500 dark:text-neutral-400" aria-live="polite">
                        {hoveredGroup && (
                            <>
                                <span className="font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">{fmt.format(hoveredGroup.count)}</span>{" "}
                                {hoveredGroup.label.toLowerCase()} answered {hoveredGroup.range}
                            </>
                        )}
                    </div>
                </div>
            )}
        </motion.div>
    );
}