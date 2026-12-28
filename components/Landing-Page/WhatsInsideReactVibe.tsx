"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import HoverPrefetchLink from "@/components/HoverPrefetchLink";

export type WhatsInsideCard = {
    title: string;
    description: string;
};

export type WhatsInsideMarqueeItem = {
    label: string;
    href?: string; // Where the chip goes when clicked. Internal paths ("/...") use HoverPrefetchLink
};

export type WhatsInsideCategory = {
    label: string;
    icon: string; // SVG path "d" drawn on a 24x24 grid
};

export const defaultCards: WhatsInsideCard[] = [
    {
        title: "100+ components",
        description: "Hero blocks, text effects, call to action, 404 and 500 pages, dashboards. The motion is already done.",
    },
    {
        title: "Light and dark, both done",
        description: "Every component ships with both themes. Flip the class and everything follows.",
    },
    {
        title: "Sorted by what you're building",
        description: "Hero, text, call to action, status pages, dashboards. Each in its own place, never a wall of everything.",
    },
    {
        title: "Respects reduced motion",
        description: "Every animation checks the visitor's settings and calms down when asked.",
    },
    {
        title: "Copy. Paste. Own it.",
        description: "One dependency, then every component is a file in your repo. Change anything you like.",
    },
    {
        title: "Built in the open",
        description: "Free forever, open source on GitHub, and still growing.",
    },
];

export const defaultMarqueeRows: WhatsInsideMarqueeItem[][] = [
    [
        { label: "Beam", href: "/docs/components/beam" },
        { label: "Horizon", href: "/docs/components/horizon" },
        { label: "Tiles", href: "/docs/components/tiles" },
        { label: "Synapse", href: "/docs/components/synapse" },
        { label: "Card Stack", href: "/docs/components/card-stack" },
        { label: "Rotating Words", href: "/docs/components/rotating-words" },
        { label: "Marquee", href: "/docs/components/marquee" },
        { label: "Install", href: "/docs/components/install" },
        { label: "Tiles Midnight", href: "/docs/components/tiles-midnight" },
    ],
    [
        { label: "Scramble", href: "/docs/components/scramble" },
        { label: "Shimmer", href: "/docs/components/shimmer" },
        { label: "Typewriter", href: "/docs/components/typewriter" },
        { label: "Split Flap", href: "/docs/components/split-flap" },
        { label: "Wave", href: "/docs/components/wave" },
        { label: "Gradient Flow", href: "/docs/components/gradient-flow" },
        { label: "Highlighter", href: "/docs/components/highlighter" },
        { label: "Odometer", href: "/docs/components/odometer" },
        { label: "Mask Rise", href: "/docs/components/mask-rise" },
        { label: "Meld", href: "/docs/components/meld" },
        { label: "Lantern", href: "/docs/components/lantern" },
        { label: "Outline Fill", href: "/docs/components/outline-fill" },
        { label: "Flip", href: "/docs/components/flip" },
    ],
    [
        { label: "Nebula", href: "/docs/components/nebula" },
        { label: "Limelight", href: "/docs/components/limelight" },
        { label: "Liquid", href: "/docs/components/liquid" },
        { label: "Constellation", href: "/docs/components/constellation" },
        { label: "Terminal", href: "/docs/components/terminal" },
        { label: "Search", href: "/docs/components/search" },
        { label: "Fracture", href: "/docs/components/fracture" },
        { label: "Fault Line", href: "/docs/components/fault-line" },
        { label: "Static", href: "/docs/components/static" },
        { label: "Mesh", href: "/docs/components/mesh" },
        { label: "Circuit", href: "/docs/components/circuit" },
    ],
];

export const defaultInnerCategories: WhatsInsideCategory[] = [
    { label: "Text", icon: "M4 7V5h16v2M9 19h6M12 5v14" },
    { label: "Hero", icon: "M3 4h18v16H3zM3 9h18" },
    { label: "Call to action", icon: "M5 3l14 7-6 2-2 6z" },
];

export const defaultOuterCategories: WhatsInsideCategory[] = [
    { label: "404 and 500", icon: "M12 4l9 16H3zM12 10v4M12 17h.01" },
    { label: "Dashboard", icon: "M3 20h18M7 16v-5M12 16V6M17 16v-8" },
    { label: "Motion", icon: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" },
    { label: "Pricing", icon: "M3 6h18v13H3zM3 10h18" },
    { label: "Backgrounds", icon: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" },
];

type WhatsInsideReactVibeProps = {
    title?: string;
    description?: string;
    ctaLabel?: string;
    ctaHref?: string;
    cards?: WhatsInsideCard[];
    marqueeRows?: (string | WhatsInsideMarqueeItem)[][];
    innerCategories?: WhatsInsideCategory[];
    outerCategories?: WhatsInsideCategory[];
    installCommand?: string;
    componentName?: string;
    stars?: string;
    accentColor?: string;
    className?: string;
};

const KEYFRAMES = `
@property --rv-wi-amp{syntax:'<length>';inherits:true;initial-value:14px}
@property --rv-wi-s{syntax:'<number>';inherits:false;initial-value:0}
@keyframes rv-wi-ml{to{transform:translateX(-50%)}}
@keyframes rv-wi-mr{from{transform:translateX(-50%)}to{transform:translateX(0)}}
@keyframes rv-wi-spin{to{transform:rotate(360deg)}}
@keyframes rv-wi-pulse{0%{transform:scale(1);opacity:.5}100%{transform:scale(1.9);opacity:0}}
@keyframes rv-wi-wl{0%,8%,100%{left:16%}46%,58%{left:84%}}
@keyframes rv-wi-wc{0%,8%,100%{clip-path:inset(0 84% 0 0)}46%,58%{clip-path:inset(0 16% 0 0)}}
@keyframes rv-wi-amp{0%,38%,100%{--rv-wi-amp:14px}48%,88%{--rv-wi-amp:0px}}
@keyframes rv-wi-bob{0%,100%{--rv-wi-s:0}50%{--rv-wi-s:-1}}
@keyframes rv-wi-knob{0%,38%,100%{transform:translateX(0)}48%,88%{transform:translateX(18px)}}
@keyframes rv-wi-trk{0%,38%,100%{background:var(--wi-track)}48%,88%{background:var(--wi-accent)}}
@keyframes rv-wi-lbl{0%,38%,100%{transform:translateY(0)}48%,88%{transform:translateY(-50%)}}
@keyframes rv-wi-ty{0%,4%{width:0}16%,100%{width:var(--wi-ty)}}
@keyframes rv-wi-caret{50%{opacity:0}}
@keyframes rv-wi-a1{0%,18%{opacity:0;transform:translateY(4px)}22%,93%{opacity:1;transform:none}100%{opacity:0}}
@keyframes rv-wi-a2{0%,30%{opacity:0;transform:translateX(-8px)}35%,93%{opacity:1;transform:none}100%{opacity:0}}
@keyframes rv-wi-a3{0%,44%{opacity:0}48%,93%{opacity:1}100%{opacity:0}}
@keyframes rv-wi-a4{0%,54%{opacity:0}58%,93%{opacity:1}100%{opacity:0}}
@keyframes rv-wi-a5{0%,64%{opacity:0}68%,93%{opacity:1}100%{opacity:0}}
@keyframes rv-wi-hl{0%,30%{background:transparent}35%,60%{background:var(--wi-hl)}70%,100%{background:transparent}}
@keyframes rv-wi-fill{0%{opacity:.12}6%,86%{opacity:1}100%{opacity:.12}}
.rv-wi-root *{animation-play-state:var(--wi-play,running)!important}
.rv-wi-root .rv-wi-mq:hover .rv-wi-trk,.rv-wi-root .rv-wi-mq:focus-within .rv-wi-trk{animation-play-state:paused!important}
`;

const cardClass =
    "flex min-w-0 flex-col rounded-[20px] border border-black/[0.08] bg-white p-1.5 transition-colors duration-300 hover:border-black/20 dark:border-white/[0.08] dark:bg-[#0b0b0b] dark:hover:border-white/[0.16]";
const chipClass =
    "inline-flex h-8 items-center whitespace-nowrap rounded-[9px] border border-black/[0.07] bg-white px-3 text-[13px] font-semibold text-zinc-500 no-underline outline-none transition-colors duration-200 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white focus-visible:border-zinc-900 focus-visible:bg-zinc-900 focus-visible:text-white dark:border-white/[0.07] dark:bg-[#111] dark:text-zinc-400 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-900 dark:focus-visible:border-zinc-100 dark:focus-visible:bg-zinc-100 dark:focus-visible:text-zinc-900";
const wellClass =
    "relative h-[196px] overflow-hidden rounded-[15px] bg-zinc-50 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)] dark:bg-[#070707] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]";

function CtaLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
    if (href.startsWith("/")) {
        return (
            <HoverPrefetchLink href={href} className={className}>
                {children}
            </HoverPrefetchLink>
        );
    }
    return (
        <a href={href} className={className}>
            {children}
        </a>
    );
}

function ChipLink({ href, className, hidden, children }: { href: string; className: string; hidden: boolean; children: ReactNode }) {
    const extra = hidden ? { tabIndex: -1, "aria-hidden": true as const } : {};
    if (href.startsWith("/")) {
        return (
            <HoverPrefetchLink href={href} className={className} {...extra}>
                {children}
            </HoverPrefetchLink>
        );
    }
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...extra}>
            {children}
        </a>
    );
}

function Logo({ size = 24 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="fill-zinc-900 dark:fill-zinc-100">
            <rect x="3" y="11" width="4" height="10" rx="2" />
            <rect x="10" y="7" width="4" height="12" rx="2" />
            <rect x="17" y="3" width="4" height="12" rx="2" />
        </svg>
    );
}

export default function WhatsInsideReactVibe({
    title = "What's inside",
    description = "Everything you need to make a page feel alive, without writing the motion yourself.",
    ctaLabel = "Browse components",
    ctaHref = "/docs/components",
    cards = defaultCards,
    marqueeRows = defaultMarqueeRows,
    innerCategories = defaultInnerCategories,
    outerCategories = defaultOuterCategories,
    installCommand = "npm i framer-motion",
    componentName = "Beam",
    stars,
    accentColor,
    className = "",
}: WhatsInsideReactVibeProps) {
    const rootRef = useRef<HTMLElement>(null);
    const inView = useInView(rootRef, { margin: "200px 0px" });
    const reduce = useReducedMotion();
    const on = !reduce;
    const anim = (value: string) => (on ? value : "none");
    const card = (i: number) => cards[i] ?? defaultCards[i];

    const rootStyle: CSSProperties = {
        ["--wi-play" as string]: inView ? "running" : "paused",
        ...(accentColor ? { ["--wi-accent" as string]: accentColor } : {}),
    };

    const enter = (delay = 0) =>
        reduce
            ? {
                initial: { opacity: 0 },
                whileInView: { opacity: 1 },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 0.4, delay },
            }
            : {
                initial: { opacity: 0, filter: "blur(4px)", y: 12 },
                whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
            };

    const place = (list: WhatsInsideCategory[], radius: number, offset: number) =>
        list.map((c, i) => {
            const a = Math.round((360 / list.length) * i + offset);
            return { ...c, transform: `rotate(${a}deg) translateX(${radius}px) rotate(${-a}deg)` };
        });
    const inner = place(innerCategories, 66, -90);
    const outer = place(outerCategories, 118, 20);

    const cells = Array.from({ length: 7 * 21 }, (_, idx) => {
        const r = Math.floor(idx / 21);
        const c = idx % 21;
        const n = ((c * 7 + r) * 2654435761) % 97;
        const level = n < 30 ? 0 : n < 55 ? 1 : n < 75 ? 2 : n < 89 ? 3 : 4;
        return { level, delay: `${(c * 0.09 + r * 0.02).toFixed(2)}s` };
    });
    const levelClass = [
        "bg-zinc-200 dark:bg-[#1c1c1c]",
        "bg-black/20 dark:bg-white/[0.22]",
        "bg-black/40 dark:bg-white/[0.45]",
        "bg-black/[0.65] dark:bg-white/70",
        "",
    ];

    const iconSvg = (d: string) => (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
        </svg>
    );

    const tyStyle: CSSProperties = {
        ["--wi-ty" as string]: `${installCommand.length}ch`,
        animation: on ? `rv-wi-ty 10s steps(${installCommand.length}) infinite` : "none",
        width: on ? 0 : `${installCommand.length}ch`,
    };

    return (
        <section
            ref={rootRef}
            style={rootStyle}
            className={`rv-wi-root bg-white px-6 py-24 text-zinc-900 [--wi-accent:#0a0a0a] [--wi-hl:rgba(0,0,0,0.06)] [--wi-track:#d4d4d8] dark:bg-[#050505] dark:text-zinc-100 dark:[--wi-accent:#ffffff] dark:[--wi-hl:rgba(255,255,255,0.08)] dark:[--wi-track:#27272a] ${className}`}
        >
            <style>{KEYFRAMES}</style>
            <div className="mx-auto flex max-w-xl flex-col gap-11">
                <motion.div {...enter()} className="flex flex-wrap items-end justify-between gap-5">
                    <div className="flex flex-col gap-3">
                        <h2 className="m-0 text-[clamp(32px,4.2vw,48px)] font-bold leading-[1.05] tracking-[-0.04em]">{title}</h2>
                        <p className="m-0 max-w-[480px] text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
                    </div>
                    <CtaLink
                        href={ctaHref}
                        className="inline-flex h-11 items-center gap-2 rounded-xl border border-black/[0.12] px-[18px] text-sm font-semibold no-underline transition-colors hover:bg-black/[0.04] dark:border-white/[0.12] dark:hover:bg-white/[0.04]"
                    >
                        {ctaLabel}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </CtaLink>
                </motion.div>

                <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap gap-3">
                        {/* 1 · Components marquee */}
                        <motion.article {...enter(0.05)} className={`${cardClass} flex-[2_1_420px]`}>
                            <div
                                className={`${wellClass} rv-wi-mq flex flex-col justify-center gap-2.5`}
                                style={{
                                    WebkitMaskImage: "linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)",
                                    maskImage: "linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)",
                                }}
                            >
                                {marqueeRows.map((rawRow, i) => {
                                    const row = rawRow.map((item) => (typeof item === "string" ? { label: item } : item));
                                    return (
                                        <div
                                            key={i}
                                            className="rv-wi-trk flex w-max gap-2"
                                            style={
                                                on
                                                    ? {
                                                        animationName: i % 2 ? "rv-wi-mr" : "rv-wi-ml",
                                                        animationDuration: `${46 + i * 6}s`,
                                                        animationTimingFunction: "linear",
                                                        animationIterationCount: "infinite",
                                                    }
                                                    : undefined
                                            }
                                        >
                                            {row.concat(row).map((item, j) => {
                                                // The second copy only exists to make the loop seamless: clickable, but hidden from screen readers and Tab
                                                const copy = j >= row.length;
                                                return item.href ? (
                                                    <ChipLink
                                                        key={j}
                                                        href={item.href}
                                                        className={chipClass}
                                                        hidden={copy}
                                                    >
                                                        {item.label}
                                                    </ChipLink>
                                                ) : (
                                                    <span key={j} aria-hidden={copy ? true : undefined} className={chipClass}>
                                                        {item.label}
                                                    </span>
                                                );
                                            })}
                                        </div>
                                    );
                                })}
                            </div>
                            <CardText {...card(0)} />
                        </motion.article>

                        {/* 2 · Light and dark wipe */}
                        <motion.article {...enter(0.1)} className={`${cardClass} flex-[1_1_260px]`}>
                            <div aria-hidden="true" className={`${wellClass} flex items-center justify-center`}>
                                <div className="relative h-32 w-52">
                                    <MiniCard dark />
                                    <div
                                        className="absolute inset-0"
                                        style={{
                                            clipPath: on ? undefined : "inset(0 50% 0 0)",
                                            animation: anim("rv-wi-wc 7s cubic-bezier(.65,0,.35,1) infinite"),
                                        }}
                                    >
                                        <MiniCard />
                                    </div>
                                    <div
                                        className="absolute -bottom-3.5 -top-3.5 w-0"
                                        style={{ left: on ? undefined : "50%", animation: anim("rv-wi-wl 7s cubic-bezier(.65,0,.35,1) infinite") }}
                                    >
                                        <span className="absolute inset-y-0 -left-px w-px bg-gradient-to-b from-transparent via-zinc-900/80 to-transparent dark:via-white/90" />
                                        <span className="absolute -left-[13px] top-1/2 -mt-[13px] flex h-[26px] w-[26px] items-center justify-center rounded-full border border-black/20 bg-white text-zinc-900 shadow-[0_0_18px_rgba(0,0,0,0.12)] dark:border-white/35 dark:bg-[#0a0a0a] dark:text-zinc-100 dark:shadow-[0_0_18px_rgba(255,255,255,0.25)]">
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                                <circle cx="12" cy="12" r="4" />
                                                <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
                                            </svg>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <CardText {...card(1)} />
                        </motion.article>

                        {/* 3 · Category orbit */}
                        <motion.article {...enter(0.15)} className={`${cardClass} flex-[1.3_1_300px]`}>
                            <div aria-hidden="true" className={wellClass}>
                                <span className="absolute left-1/2 top-1/2 -ml-[66px] -mt-[66px] h-[132px] w-[132px] rounded-full border border-black/[0.07] dark:border-white/[0.07]" />
                                <span className="absolute left-1/2 top-1/2 -ml-[118px] -mt-[118px] h-[236px] w-[236px] rounded-full border border-dashed border-black/[0.07] dark:border-white/[0.07]" />
                                <OrbitRing items={inner} duration={48} reverse={false} on={on} icon={iconSvg} />
                                <OrbitRing items={outer} duration={70} reverse on={on} icon={iconSvg} />
                                <span
                                    className="absolute left-1/2 top-1/2 -ml-[27px] -mt-[27px] h-[54px] w-[54px] rounded-[17px] border opacity-50"
                                    style={{ borderColor: "var(--wi-accent)", animation: anim("rv-wi-pulse 2.6s ease-out infinite") }}
                                />
                                <span className="absolute left-1/2 top-1/2 -ml-[27px] -mt-[27px] flex h-[54px] w-[54px] items-center justify-center rounded-[17px] border border-black/[0.12] bg-white shadow-[0_0_40px_rgba(0,0,0,0.06)] dark:border-white/[0.14] dark:bg-[#141414] dark:shadow-[0_0_40px_rgba(255,255,255,0.08)]">
                                    <Logo />
                                </span>
                            </div>
                            <CardText {...card(2)} />
                        </motion.article>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {/* 4 · Reduced motion */}
                        <motion.article {...enter(0.2)} className={`${cardClass} flex-[1_1_270px]`}>
                            <div aria-hidden="true" className={`${wellClass} flex flex-col items-center justify-center gap-[30px]`}>
                                <div className="flex h-11 items-end gap-[9px]" style={{ animation: anim("rv-wi-amp 7s cubic-bezier(.65,0,.35,1) infinite") }}>
                                    {[0, 1, 2, 3, 4, 5].map((i) => (
                                        <span
                                            key={i}
                                            className="h-3 w-3 rounded-full bg-zinc-900 dark:bg-zinc-100"
                                            style={{
                                                background: i === 2 ? "var(--wi-accent)" : undefined,
                                                transform: "translateY(calc(var(--rv-wi-amp) * var(--rv-wi-s) * 1.6))",
                                                animation: anim(`rv-wi-bob 1.1s ease-in-out ${(-i * 0.14).toFixed(2)}s infinite`),
                                            }}
                                        />
                                    ))}
                                </div>
                                <div className="flex h-10 items-center gap-3 rounded-xl border border-black/[0.08] bg-white pl-2.5 pr-3.5 dark:border-white/[0.08] dark:bg-[#101010]">
                                    <span
                                        className="relative h-[22px] w-10 rounded-full"
                                        style={{ background: "var(--wi-track)", animation: anim("rv-wi-trk 7s cubic-bezier(.65,0,.35,1) infinite") }}
                                    >
                                        <span
                                            className="absolute left-[3px] top-[3px] h-4 w-4 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.4)] ring-1 ring-black/10"
                                            style={{ animation: anim("rv-wi-knob 7s cubic-bezier(.65,0,.35,1) infinite") }}
                                        />
                                    </span>
                                    <span className="text-[13px] font-semibold text-zinc-700 dark:text-zinc-300">Reduce motion</span>
                                    <span className="inline-block h-[18px] overflow-hidden font-mono text-xs text-zinc-500 dark:text-zinc-400">
                                        <span className="flex flex-col leading-[18px]" style={{ animation: anim("rv-wi-lbl 7s cubic-bezier(.65,0,.35,1) infinite") }}>
                                            <span>off</span>
                                            <span className="text-zinc-900 dark:text-zinc-100">on</span>
                                        </span>
                                    </span>
                                </div>
                            </div>
                            <CardText {...card(3)} />
                        </motion.article>

                        {/* 5 · Copy, paste, own it */}
                        <motion.article {...enter(0.25)} className={`${cardClass} flex-[1.7_1_440px]`}>
                            <div aria-hidden="true" className={`${wellClass} p-2.5`}>
                                <div className="flex h-full flex-col overflow-hidden rounded-[10px] border border-black/[0.07] bg-white dark:border-white/[0.07] dark:bg-[#0d0d0d]">
                                    <div className="flex h-7 items-center gap-1.5 border-b border-black/[0.06] px-3 dark:border-white/[0.06]">
                                        <span className="h-[7px] w-[7px] rounded-full bg-zinc-300 dark:bg-zinc-700" />
                                        <span className="h-[7px] w-[7px] rounded-full bg-zinc-300 dark:bg-zinc-700" />
                                        <span className="h-[7px] w-[7px] rounded-full bg-zinc-300 dark:bg-zinc-700" />
                                        <span className="ml-2 text-[11px] text-zinc-500">my-launch</span>
                                    </div>
                                    <div className="flex h-8 items-center gap-2.5 border-b border-black/[0.06] px-3 font-mono text-xs text-zinc-700 dark:border-white/[0.06] dark:text-zinc-300">
                                        <span style={{ color: "var(--wi-accent)" }}>$</span>
                                        <span className="inline-block overflow-hidden whitespace-nowrap" style={tyStyle}>
                                            {installCommand}
                                        </span>
                                        <span
                                            className="-ml-1.5 h-3.5 w-[7px] bg-zinc-900 dark:bg-zinc-100"
                                            style={{ animation: anim("rv-wi-caret 1s steps(1) infinite") }}
                                        />
                                        <span
                                            className="ml-auto text-green-600 dark:text-green-400"
                                            style={{ opacity: on ? 0 : 1, animation: anim("rv-wi-a1 10s ease infinite") }}
                                        >
                                            added 1 package
                                        </span>
                                    </div>
                                    <div className="flex min-h-0 flex-1">
                                        <div className="flex w-[138px] flex-col gap-[3px] border-r border-black/[0.06] px-2 py-2.5 font-mono text-[11.5px] text-zinc-500 dark:border-white/[0.06]">
                                            <span className="px-1.5 py-0.5">app/</span>
                                            <span className="px-1.5 py-0.5">components/</span>
                                            <span
                                                className="flex items-center gap-1.5 rounded-[5px] py-0.5 pl-[18px] pr-1.5 text-zinc-900 dark:text-zinc-100"
                                                style={{
                                                    opacity: on ? 0 : 1,
                                                    animation: on ? "rv-wi-a2 10s cubic-bezier(.22,1,.36,1) infinite, rv-wi-hl 10s ease infinite" : "none",
                                                }}
                                            >
                                                {componentName}.tsx
                                                <span
                                                    className="rounded px-1 py-px font-sans text-[9px] font-semibold text-white dark:text-zinc-900"
                                                    style={{ background: "var(--wi-accent)" }}
                                                >
                                                    NEW
                                                </span>
                                            </span>
                                            <span className="px-1.5 py-0.5">package.json</span>
                                        </div>
                                        <div className="flex min-w-0 flex-1 flex-col gap-1 overflow-hidden whitespace-nowrap px-3 py-2.5 font-mono text-[11.5px] leading-normal text-zinc-500 dark:text-zinc-400">
                                            <CodeLine k="rv-wi-a3" on={on}>
                                                <span className="text-purple-600 dark:text-purple-400">import</span>{" "}
                                                <span className="text-zinc-900 dark:text-zinc-100">{componentName}</span>{" "}
                                                <span className="text-purple-600 dark:text-purple-400">from</span>{" "}
                                                <span className="text-green-700 dark:text-green-300">&quot;@/components/{componentName}&quot;</span>
                                            </CodeLine>
                                            <CodeLine k="rv-wi-a4" on={on}>
                                                <span className="text-purple-600 dark:text-purple-400">export default function</span>{" "}
                                                <span className="text-zinc-900 dark:text-zinc-100">Launch</span>() {"{"}
                                            </CodeLine>
                                            <CodeLine k="rv-wi-a5" on={on}>
                                                {"  "}
                                                <span className="text-purple-600 dark:text-purple-400">return</span> &lt;
                                                <span className="text-zinc-900 dark:text-zinc-100">{componentName}</span> /&gt;
                                            </CodeLine>
                                            <CodeLine k="rv-wi-a5" on={on}>
                                                {"}"}
                                            </CodeLine>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <CardText {...card(4)} />
                        </motion.article>

                        {/* 6 · Built in the open */}
                        <motion.article {...enter(0.3)} className={`${cardClass} flex-[1_1_270px]`}>
                            <div aria-hidden="true" className={`${wellClass} flex flex-col justify-between p-[18px]`}>
                                <div className="flex items-baseline justify-between">
                                    <span className="text-[11px] text-zinc-500">GitHub stars</span>
                                    <span className="inline-flex items-center gap-1.5 text-[28px] font-bold tracking-[-0.03em]">
                                        <svg width="16" height="16" viewBox="0 0 24 24" style={{ fill: "var(--wi-accent)" }}>
                                            <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                                        </svg>
                                        {stars ?? <span className="text-base font-semibold text-zinc-500">Open source</span>}
                                    </span>
                                </div>
                                <div className="grid grid-cols-[repeat(21,minmax(0,1fr))] gap-[3px]">
                                    {cells.map((cell, i) => (
                                        <span
                                            key={i}
                                            className={`aspect-square rounded-[2px] ${levelClass[cell.level]}`}
                                            style={{
                                                background: cell.level === 4 ? "var(--wi-accent)" : undefined,
                                                opacity: on ? 0.12 : 1,
                                                animation: anim(`rv-wi-fill 9s ease ${cell.delay} infinite both`),
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                            <CardText {...card(5)} />
                        </motion.article>
                    </div>
                </div>
            </div>
        </section>
    );
}

function CardText({ title, description }: WhatsInsideCard) {
    return (
        <div className="flex flex-col gap-1.5 px-4 pb-4 pt-[18px]">
            <h3 className="m-0 text-base font-bold tracking-[-0.01em]">{title}</h3>
            <p className="m-0 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
        </div>
    );
}

function MiniCard({ dark = false }: { dark?: boolean }) {
    return (
        <div
            className={`absolute inset-0 box-border flex flex-col gap-1.5 rounded-[14px] border p-4 ${dark ? "border-white/10 bg-[#121212]" : "border-zinc-200 bg-[#fafafa]"
                }`}
        >
            <span className={`text-sm font-bold ${dark ? "text-zinc-100" : "text-zinc-950"}`}>Ready to ship?</span>
            <span className={`text-[11px] ${dark ? "text-zinc-400" : "text-zinc-600"}`}>Copy it. Make it yours.</span>
            <span
                className={`mt-auto inline-flex h-[26px] items-center self-start rounded-full px-3 text-[11px] font-bold ${dark ? "bg-zinc-100 text-zinc-950" : "bg-zinc-950 text-zinc-50"
                    }`}
            >
                Get started
            </span>
        </div>
    );
}

function OrbitRing({
    items,
    duration,
    reverse,
    on,
    icon,
}: {
    items: (WhatsInsideCategory & { transform: string })[];
    duration: number;
    reverse: boolean;
    on: boolean;
    icon: (d: string) => ReactNode;
}) {
    const spin = `rv-wi-spin ${duration}s linear infinite${reverse ? " reverse" : ""}`;
    const counter = `rv-wi-spin ${duration}s linear infinite${reverse ? "" : " reverse"}`;
    return (
        <div className="absolute left-1/2 top-1/2 h-0 w-0" style={{ animation: on ? spin : "none" }}>
            {items.map((o) => (
                <span key={o.label} className="absolute -left-[17px] -top-[17px]" style={{ transform: o.transform }}>
                    <span
                        title={o.label}
                        className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-black/[0.09] bg-white text-zinc-500 dark:border-white/[0.09] dark:bg-[#111] dark:text-zinc-400"
                        style={{ animation: on ? counter : "none" }}
                    >
                        {icon(o.icon)}
                    </span>
                </span>
            ))}
        </div>
    );
}

function CodeLine({ k, on, children }: { k: string; on: boolean; children: ReactNode }) {
    return <span style={{ opacity: on ? 0 : 1, animation: on ? `${k} 10s ease infinite` : "none" }}>{children}</span>;
}