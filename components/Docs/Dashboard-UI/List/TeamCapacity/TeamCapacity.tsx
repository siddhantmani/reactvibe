"use client";

import { CSSProperties, ReactNode, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface TeamMember {
    id: string;
    name: string;
    role?: string;
    booked: number; // hours (or points) booked
    capacity: number; // hours (or points) available
    color?: string; // avatar background
    avatar?: string; // image URL, replaces the initials
}

// Each row on screen is one entry here
export const defaultMembers: TeamMember[] = [
    { id: "sara", name: "Sara R.", role: "Design", booked: 28, capacity: 40, color: "#4f46e5" },
    { id: "tom", name: "Tom K.", role: "Frontend", booked: 36, capacity: 40, color: "#0891b2" },
    { id: "lena", name: "Lena P.", role: "Backend", booked: 46, capacity: 40, color: "#ea580c" },
    { id: "mo", name: "Mo V.", role: "QA", booked: 18, capacity: 40, color: "#16a34a" },
];

const initialsOf = (name: string) =>
    name
        .replace(/\./g, "")
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

export interface TeamCapacityProps {
    title?: string;
    icon?: ReactNode;
    periodLabel?: string;
    members?: TeamMember[];
    accentColor?: string;

    // Load colors
    warnAt?: number;
    warnColor?: string;
    overColor?: string;
    overLabel?: string;

    // Layout
    unit?: string;
    sortBy?: "none" | "load" | "name";
    avatarSize?: number;
    barHeight?: number;

    // Content
    showRole?: boolean;
    showSummary?: boolean;

    // Card
    width?: number;
    animate?: boolean;
    onMemberClick?: (member: TeamMember) => void;
}

export default function TeamCapacity({
    title = "Team capacity",
    icon,
    periodLabel = "This week",
    members = defaultMembers,
    accentColor = "#4f46e5",

    warnAt = 0.85,
    warnColor = "#f59e0b",
    overColor = "#dc2626",
    overLabel = "Over",

    unit = "h",
    sortBy = "none",
    avatarSize = 32,
    barHeight = 6,

    showRole = true,
    showSummary = true,

    width = 400,
    animate: animateProp = true,
    onMemberClick,
}: TeamCapacityProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;
    const [hovered, setHovered] = useState<string | null>(null);

    const rows = useMemo(() => {
        const list = members.map((m) => {
            const load = m.capacity > 0 ? m.booked / m.capacity : 0;
            const state = load > 1 ? "over" : load >= warnAt ? "warn" : "ok";
            return { member: m, load, state } as const;
        });
        if (sortBy === "load") return [...list].sort((a, b) => b.load - a.load);
        if (sortBy === "name") return [...list].sort((a, b) => a.member.name.localeCompare(b.member.name));
        return list;
    }, [members, warnAt, sortBy]);

    const totalBooked = members.reduce((s, m) => s + m.booked, 0);
    const totalCapacity = members.reduce((s, m) => s + m.capacity, 0);
    const teamLoad = totalCapacity ? Math.round((totalBooked / totalCapacity) * 100) : 0;
    const overCount = rows.filter((r) => r.state === "over").length;

    const barColor = (state: string) => (state === "over" ? overColor : state === "warn" ? warnColor : accentColor);

    return (
        <motion.div
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-5 text-neutral-900 dark:text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)] transition-colors duration-300"
            style={{ width: "100%", maxWidth: width }}
            initial={motionOn ? { opacity: 0, filter: "blur(4px)", y: 8 } : false}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                    {icon && <span className="text-neutral-500 dark:text-neutral-400">{icon}</span>}
                    {title}
                </span>
                {periodLabel && (
                    <span className="whitespace-nowrap rounded-full bg-neutral-100 dark:bg-white/[0.06] px-2 py-0.5 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                        {periodLabel}
                    </span>
                )}
            </div>

            {/* Members */}
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {rows.map(({ member: m, load, state }, i) => {
                    const isHovered = hovered === m.id;
                    const diff = m.capacity - m.booked;
                    return (
                        <motion.li
                            key={m.id}
                            layout={motionOn ? "position" : false}
                            initial={motionOn ? { opacity: 0, y: 6 } : false}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: motionOn ? 0.1 + i * 0.06 : 0, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <button
                                type="button"
                                onClick={() => onMemberClick?.(m)}
                                onMouseEnter={() => setHovered(m.id)}
                                onMouseLeave={() => setHovered(null)}
                                onFocus={() => setHovered(m.id)}
                                onBlur={() => setHovered(null)}
                                className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-neutral-50 dark:hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2"
                                style={{ "--tw-ring-color": accentColor } as CSSProperties}
                            >
                                {/* Avatar */}
                                <span
                                    className="flex shrink-0 items-center justify-center overflow-hidden rounded-full text-[11px] font-semibold text-white"
                                    style={{ width: avatarSize, height: avatarSize, background: m.color ?? accentColor }}
                                >
                                    {m.avatar ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={m.avatar} alt="" className="h-full w-full object-cover" />
                                    ) : (
                                        initialsOf(m.name)
                                    )}
                                </span>

                                <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                                    {/* Name + hours */}
                                    <span className="flex items-center justify-between gap-2">
                                        <span className="truncate text-[13px] font-semibold">
                                            {m.name}
                                            {showRole && m.role && <span className="font-normal text-neutral-500 dark:text-neutral-400"> · {m.role}</span>}
                                        </span>
                                        <span className="flex shrink-0 items-center gap-1.5">
                                            {state === "over" && (
                                                <span className="rounded-full bg-red-500/15 px-1.5 py-px text-[10px] font-semibold text-red-700 dark:text-red-400">
                                                    {overLabel}
                                                </span>
                                            )}
                                            {/* Hover swaps "28/40h" for what's left (or how far over) */}
                                            <span className="relative inline-grid font-mono text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums">
                                                <span
                                                    className="col-start-1 row-start-1 text-right transition-opacity duration-150"
                                                    style={{ opacity: isHovered ? 0 : 1 }}
                                                >
                                                    {m.booked}/{m.capacity}
                                                    {unit}
                                                </span>
                                                <span
                                                    className="col-start-1 row-start-1 whitespace-nowrap text-right transition-opacity duration-150"
                                                    style={{ opacity: isHovered ? 1 : 0, color: diff < 0 ? overColor : undefined }}
                                                    aria-hidden={!isHovered}
                                                >
                                                    {diff >= 0 ? `${diff}${unit} free` : `${-diff}${unit} over`}
                                                </span>
                                            </span>
                                        </span>
                                    </span>

                                    {/* Load bar */}
                                    <span
                                        className="relative block w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-white/[0.06]"
                                        style={{ height: barHeight }}
                                        role="progressbar"
                                        aria-valuenow={Math.round(load * 100)}
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                        aria-label={`${m.name} is ${Math.round(load * 100)}% booked`}
                                    >
                                        <motion.span
                                            className="absolute inset-y-0 left-0 rounded-full"
                                            style={{
                                                width: `${Math.min(1, load) * 100}%`,
                                                backgroundColor: barColor(state),
                                                transformOrigin: "left",
                                                // Over capacity: stripes show the overflow
                                                backgroundImage:
                                                    state === "over"
                                                        ? "repeating-linear-gradient(-45deg, rgba(255,255,255,0.28) 0 4px, transparent 4px 8px)"
                                                        : undefined,
                                            }}
                                            initial={motionOn ? { scaleX: 0 } : false}
                                            animate={{ scaleX: 1 }}
                                            transition={{ duration: 0.9, delay: motionOn ? 0.2 + i * 0.08 : 0, ease: [0.22, 1, 0.36, 1] }}
                                        />
                                    </span>
                                </span>
                            </button>
                        </motion.li>
                    );
                })}
            </ul>

            {/* Summary */}
            {showSummary && members.length > 0 && (
                <div className="flex justify-between gap-3 border-t border-neutral-100 dark:border-white/[0.06] pt-3 text-xs text-neutral-500 dark:text-neutral-400">
                    <span>
                        <span className="font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">
                            {totalBooked}/{totalCapacity}
                            {unit}
                        </span>{" "}
                        booked · {teamLoad}%
                    </span>
                    <span>
                        {overCount > 0 ? (
                            <span className="font-medium text-red-700 dark:text-red-400">
                                {overCount} over capacity
                            </span>
                        ) : (
                            "Everyone within capacity"
                        )}
                    </span>
                </div>
            )}
        </motion.div>
    );
}