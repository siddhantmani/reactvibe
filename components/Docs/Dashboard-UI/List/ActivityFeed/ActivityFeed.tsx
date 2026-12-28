"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface FeedActor {
    name: string;
    initials?: string; // defaults to the first letters of the name
    color?: string; // avatar background
    avatar?: string; // image URL, replaces the initials
    icon?: ReactNode; // for bots and systems, replaces the initials
}

export interface FeedItem {
    id: string;
    actor: FeedActor;
    action: string; // e.g. "merged"
    target?: string; // e.g. "#482 Fix login redirect" (shown in bold)
    detail?: string; // text after the target
    time: string; // "2m", "Yesterday", or an ISO date like "2026-11-24T09:30:00Z"
    unread?: boolean;
}

const RocketIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2 M14 4c3-1 6-1 6-1s0 3-1 6l-6 6-5-5z M9 15l-2-2 M15 9a1 1 0 1 0 0-.01" />
    </svg>
);

// What the feed shows on load. Newest first.
export const defaultItems: FeedItem[] = [
    { id: "1", actor: { name: "Maya", color: "#4f46e5" }, action: "merged", target: "#482 Fix login redirect", time: "2m", unread: true },
    { id: "2", actor: { name: "Jon", color: "#0891b2" }, action: "commented on", target: "Q4 roadmap", time: "18m", unread: true },
    { id: "3", actor: { name: "Ana", color: "#ea580c" }, action: "invited", target: "3 teammates", detail: "to Design", time: "1h" },
    { id: "4", actor: { name: "Deploy", color: "#16a34a", icon: <RocketIcon /> }, action: "to production finished in 42s", time: "3h" },
];

// Used by `simulate` to add new activity every few seconds (demo only)
export const defaultIncoming: FeedItem[] = [
    { id: "n1", actor: { name: "Ravi", color: "#db2777" }, action: "opened", target: "#488 Add dark mode toggle", time: "now", unread: true },
    { id: "n2", actor: { name: "Lena", color: "#7c3aed" }, action: "resolved", target: "Billing page crash", time: "now", unread: true },
    { id: "n3", actor: { name: "Sam", color: "#0d9488" }, action: "uploaded", target: "brand-kit.zip", detail: "to Assets", time: "now", unread: true },
    { id: "n4", actor: { name: "Maya", color: "#4f46e5" }, action: "approved", target: "#486 Faster search", time: "now", unread: true },
];

const initialsOf = (name: string) =>
    name
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

// ISO dates become "5m", "3h", "2d"; anything else is shown as written
const relative = (time: string, now: number) => {
    const t = Date.parse(time);
    if (!/\d{4}-\d{2}-\d{2}/.test(time) || Number.isNaN(t)) return time;
    const s = Math.max(0, Math.round((now - t) / 1000));
    if (s < 60) return "now";
    if (s < 3600) return `${Math.floor(s / 60)}m`;
    if (s < 86400) return `${Math.floor(s / 3600)}h`;
    return `${Math.floor(s / 86400)}d`;
};

export interface ActivityFeedProps {
    title?: string;
    icon?: ReactNode;
    items?: FeedItem[];
    accentColor?: string;

    // Layout
    maxItems?: number;
    avatarSize?: number;
    showTimeline?: boolean;
    showUnread?: boolean;

    // View all
    viewAllLabel?: string;
    viewAllHref?: string;
    onViewAll?: () => void;
    emptyText?: string;

    // Demo
    simulate?: boolean;
    incoming?: FeedItem[];
    simulateInterval?: number;

    // Card
    width?: number;
    animate?: boolean;
    onItemClick?: (item: FeedItem) => void;
}

export default function ActivityFeed({
    title = "Recent activity",
    icon,
    items = defaultItems,
    accentColor = "#4f46e5",

    maxItems = 4,
    avatarSize = 30,
    showTimeline = true,
    showUnread = true,

    viewAllLabel = "View all",
    viewAllHref,
    onViewAll,
    emptyText = "No activity yet",

    simulate = false,
    incoming = defaultIncoming,
    simulateInterval = 4,

    width = 400,
    animate: animateProp = true,
    onItemClick,
}: ActivityFeedProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;

    const [list, setList] = useState(items);
    useEffect(() => setList(items), [items]);

    // Relative times are worked out in the browser only (no hydration mismatch)
    const [now, setNow] = useState<number | null>(null);
    useEffect(() => {
        setNow(Date.now());
        const id = setInterval(() => setNow(Date.now()), 60_000);
        return () => clearInterval(id);
    }, []);

    // Demo: push the next incoming item to the top every few seconds
    const nextIncoming = useRef(0);
    useEffect(() => {
        if (!simulate || reduceMotion || incoming.length === 0) return;
        const id = setInterval(() => {
            const source = incoming[nextIncoming.current % incoming.length];
            nextIncoming.current += 1;
            setList((l) => [{ ...source, id: `${source.id}-${Date.now()}` }, ...l.map((i) => ({ ...i, unread: false }))]);
        }, simulateInterval * 1000);
        return () => clearInterval(id);
    }, [simulate, reduceMotion, incoming, simulateInterval]);

    const shown = list.slice(0, maxItems);
    const unreadCount = list.filter((i) => i.unread).length;

    const viewAll = (viewAllHref || onViewAll) && (
        <a
            href={viewAllHref ?? "#"}
            onClick={(e) => {
                if (!viewAllHref) e.preventDefault();
                onViewAll?.();
            }}
            className="text-xs font-medium text-neutral-600 dark:text-neutral-400 no-underline hover:text-neutral-900 dark:hover:text-neutral-100"
        >
            {viewAllLabel}
        </a>
    );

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
                    {showUnread && unreadCount > 0 && (
                        <span className="rounded-full px-1.5 py-px text-[10px] font-semibold text-white tabular-nums" style={{ background: accentColor }}>
                            {unreadCount} new
                        </span>
                    )}
                </span>
                {viewAll}
            </div>

            {/* Items */}
            {shown.length === 0 ? (
                <div className="flex h-24 items-center justify-center rounded-xl border border-dashed border-neutral-200 dark:border-white/10 text-sm text-neutral-500 dark:text-neutral-400">
                    {emptyText}
                </div>
            ) : (
                <ul className="m-0 flex list-none flex-col p-0">
                    <AnimatePresence initial={false}>
                        {shown.map((item, i) => {
                            const last = i === shown.length - 1;
                            const a = item.actor;
                            return (
                                <motion.li
                                    key={item.id}
                                    layout={motionOn ? "position" : false}
                                    initial={motionOn ? { opacity: 0, y: -12 } : false}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                    className="relative"
                                >
                                    {/* Timeline line to the next item */}
                                    {showTimeline && !last && (
                                        <span
                                            className="absolute w-px bg-neutral-200 dark:bg-white/10"
                                            style={{ left: avatarSize / 2 + 8, top: avatarSize + 10, bottom: -4 }}
                                        />
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => onItemClick?.(item)}
                                        className="flex w-full items-start gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-neutral-50 dark:hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2"
                                        style={{ "--tw-ring-color": accentColor } as CSSProperties}
                                    >
                                        {/* Avatar */}
                                        <span
                                            className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full text-[11px] font-semibold text-white"
                                            style={{ width: avatarSize, height: avatarSize, background: a.color ?? accentColor }}
                                        >
                                            {a.avatar ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img src={a.avatar} alt="" className="h-full w-full object-cover" />
                                            ) : (
                                                a.icon ?? a.initials ?? initialsOf(a.name)
                                            )}
                                        </span>

                                        {/* Text */}
                                        <span className="flex min-w-0 flex-1 items-start justify-between gap-2" style={{ paddingTop: Math.max(0, (avatarSize - 20) / 2) }}>
                                            <span className="text-[13px] leading-5 text-neutral-600 dark:text-neutral-400">
                                                <span className="font-semibold text-neutral-900 dark:text-neutral-100">{a.name}</span> {item.action}
                                                {item.target && (
                                                    <>
                                                        {" "}
                                                        <span className="font-semibold text-neutral-900 dark:text-neutral-100">{item.target}</span>
                                                    </>
                                                )}
                                                {item.detail && <> {item.detail}</>}
                                            </span>
                                            <span className="flex shrink-0 items-center gap-1.5 pt-0.5">
                                                {showUnread && item.unread && (
                                                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: accentColor }} aria-label="Unread" />
                                                )}
                                                <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                                                    {now === null ? (/\d{4}-\d{2}-\d{2}/.test(item.time) ? "" : item.time) : relative(item.time, now)}
                                                </span>
                                            </span>
                                        </span>
                                    </button>
                                </motion.li>
                            );
                        })}
                    </AnimatePresence>
                </ul>
            )}
        </motion.div>
    );
}