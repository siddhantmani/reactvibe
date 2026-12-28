"use client";

import { CSSProperties, ReactNode, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface PlanUsage {
    id: string;
    label: string;
    used: number;
    limit: number;
    compact?: boolean; // show 42,000 as "42K"
}

export interface PlanAction {
    label: string;
    onClick?: () => void;
    href?: string;
}

// Each usage row on screen is one entry here
export const defaultUsage: PlanUsage[] = [
    { id: "projects", label: "Projects", used: 8, limit: 10 },
    { id: "seats", label: "Team seats", used: 5, limit: 5 },
    { id: "api", label: "API calls", used: 42000, limit: 50000, compact: true },
];

export interface PlanStatusProps {
    title?: string;
    icon?: ReactNode;
    planName?: string;
    trialEndsAt?: string | null; // ISO date; null for a paid plan (no countdown)
    trialDaysLeft?: number; // use instead of trialEndsAt when you already know the days (no clock)
    usage?: PlanUsage[];
    accentColor?: string;

    // Thresholds
    warnAt?: number;
    warnColor?: string;
    fullColor?: string;
    urgentDays?: number;

    // Text
    trialText?: string;
    expiredTitle?: string;
    expiredText?: string;
    locale?: string;

    // Actions
    primaryAction?: PlanAction | null;
    secondaryAction?: PlanAction | null;

    // Content
    showUsage?: boolean;
    barHeight?: number;

    // Card
    width?: number;
    animate?: boolean;
}

export default function PlanStatus({
    title = "Plan",
    icon,
    planName = "Pro",
    trialEndsAt = "2026-11-28T00:00:00",
    trialDaysLeft,
    usage = defaultUsage,
    accentColor = "#4f46e5",

    warnAt = 0.8,
    warnColor = "#f59e0b",
    fullColor = "#dc2626",
    urgentDays = 3,

    trialText = "Keep your projects and seats by upgrading.",
    expiredTitle = "Your trial has ended",
    expiredText = "Upgrade to keep using everything in your workspace.",
    locale = "en-US",

    primaryAction = { label: "Upgrade to Pro" },
    secondaryAction = { label: "Compare plans" },

    showUsage = true,
    barHeight = 6,

    width = 400,
    animate: animateProp = true,
}: PlanStatusProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;

    // countdown (browser only, so server and client agree) 
    const [now, setNow] = useState<number | null>(null);
    useEffect(() => {
        setNow(Date.now());
        const id = setInterval(() => setNow(Date.now()), 60_000);
        return () => clearInterval(id);
    }, []);

    // `trialDaysLeft` wins when set; otherwise count down to `trialEndsAt`
    const fixedDays = trialDaysLeft !== undefined;
    const endT = trialEndsAt ? Date.parse(trialEndsAt) : NaN;
    const onTrial = fixedDays || (!!trialEndsAt && !Number.isNaN(endT));
    const msLeft = fixedDays ? trialDaysLeft * 86_400_000 : onTrial && now !== null ? endT - now : null;
    const expired = msLeft !== null && msLeft <= 0;
    const hoursLeft = msLeft !== null ? Math.max(0, Math.ceil(msLeft / 3_600_000)) : null;
    const daysLeft = msLeft !== null ? Math.max(0, Math.ceil(msLeft / 86_400_000)) : null;
    const showHours = hoursLeft !== null && hoursLeft < 24 && !expired;
    const tileNumber = expired ? 0 : showHours ? hoursLeft : daysLeft;
    const tileUnit = showHours ? (hoursLeft === 1 ? "HOUR" : "HOURS") : daysLeft === 1 ? "DAY" : "DAYS";
    const urgent = expired || (daysLeft !== null && daysLeft <= urgentDays);
    const tileColor = expired ? fullColor : urgent ? warnColor : accentColor;

    const endLabel = fixedDays
        ? `in ${trialDaysLeft} ${trialDaysLeft === 1 ? "day" : "days"}`
        : onTrial
            ? new Date(endT).toLocaleDateString(locale, { month: "short", day: "numeric" })
            : "";

    const fmt = useMemo(() => new Intl.NumberFormat(locale), [locale]);
    const fmtCompact = useMemo(() => new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }), [locale]);

    const chip = !onTrial
        ? { text: `${planName} plan`, cls: "bg-neutral-100 dark:bg-white/[0.06] text-neutral-700 dark:text-neutral-300" }
        : expired
            ? { text: "Trial ended", cls: "bg-red-500/15 text-red-700 dark:text-red-400" }
            : { text: `${planName} trial`, cls: "bg-neutral-100 dark:bg-white/[0.06] text-neutral-700 dark:text-neutral-300" };

    const renderAction = (action: PlanAction, primary: boolean) => {
        const cls = `flex h-10 items-center justify-center rounded-[10px] px-3.5 text-[13px] no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 ${primary
            ? "flex-1 font-semibold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
            : "font-medium border border-neutral-200 dark:border-white/10 bg-white dark:bg-transparent text-neutral-900 dark:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-white/[0.04]"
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
            initial={motionOn ? { opacity: 0, filter: "blur(4px)", y: 8 } : false}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                    {icon && <span className="text-neutral-500 dark:text-neutral-400">{icon}</span>}
                    {title}
                </span>
                <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${chip.cls}`}>{chip.text}</span>
            </div>

            {/* Trial banner */}
            {onTrial && (
                <div className="flex items-center gap-3 rounded-xl bg-neutral-100 dark:bg-white/[0.06] p-3">
                    <div className="relative flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-[10px] border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e]">
                        {/* Gentle pulse when time is short */}
                        {urgent && motionOn && (
                            <span
                                className="absolute inset-0 animate-ping rounded-[10px] border-2"
                                style={{ borderColor: tileColor, animationDuration: "2.4s", opacity: 0.4 }}
                            />
                        )}
                        <span className="text-lg font-bold leading-none tabular-nums" style={{ color: tileColor }}>
                            {tileNumber ?? "–"}
                        </span>
                        <span className="text-[9px] font-semibold tracking-[0.04em] text-neutral-500 dark:text-neutral-400">{tileUnit}</span>
                    </div>
                    <div className="flex min-w-0 flex-col gap-0.5">
                        <span className="text-[13px] font-semibold">
                            {expired ? expiredTitle : `Your ${planName} trial ends ${endLabel}`}
                        </span>
                        <span className="text-xs text-neutral-500 dark:text-neutral-400">{expired ? expiredText : trialText}</span>
                    </div>
                </div>
            )}

            {/* Usage */}
            {showUsage && usage.length > 0 && (
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                    {usage.map((u, i) => {
                        const ratio = u.limit > 0 ? u.used / u.limit : 0;
                        const state = ratio >= 1 ? "full" : ratio >= warnAt ? "warn" : "ok";
                        const color = state === "full" ? fullColor : state === "warn" ? warnColor : accentColor;
                        const f = (n: number) => (u.compact ? fmtCompact.format(n) : fmt.format(n));
                        return (
                            <li key={u.id} className="flex flex-col gap-1.5">
                                <div className="flex justify-between gap-3 text-[13px]">
                                    <span className="text-neutral-700 dark:text-neutral-300">{u.label}</span>
                                    <span
                                        className={`font-mono text-xs ${state === "full" ? "font-semibold text-red-700 dark:text-red-400" : "text-neutral-900 dark:text-neutral-100"}`}
                                    >
                                        {f(u.used)} / {f(u.limit)}
                                        {state === "full" && <span className="ml-1.5 font-sans font-medium">· limit reached</span>}
                                    </span>
                                </div>
                                <div
                                    className="overflow-hidden rounded-full bg-neutral-100 dark:bg-white/[0.06]"
                                    style={{ height: barHeight }}
                                    role="progressbar"
                                    aria-label={u.label}
                                    aria-valuenow={u.used}
                                    aria-valuemin={0}
                                    aria-valuemax={u.limit}
                                >
                                    <motion.div
                                        className="h-full origin-left rounded-full"
                                        style={{ width: `${Math.min(1, ratio) * 100}%`, background: color }}
                                        initial={motionOn ? { scaleX: 0 } : false}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: 0.9, delay: motionOn ? 0.15 + i * 0.08 : 0, ease: [0.22, 1, 0.36, 1] }}
                                    />
                                </div>
                            </li>
                        );
                    })}
                </ul>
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