"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export type FourStepsStep = {
    title: string;
    description: string;
};

export type FourStepsSidebarItem = {
    label: string;
    children?: string[];
};

export type FourStepsSidebarGroup = {
    heading: string;
    items: FourStepsSidebarItem[];
};

export type FourStepsSearchItem = {
    name: string;
    category: string;
    icon: string; // SVG path "d" on a 24x24 grid
};

export const defaultSteps: FourStepsStep[] = [
    { title: "Find it", description: "Press ⌘K and search 100+ components by name or by the section you need." },
    { title: "Preview it", description: "Watch it run live on desktop, tablet and mobile, and replay it as often as you like." },
    { title: "Copy it", description: "Copy the whole file with your props already in it. Paste it into /components." },
    { title: "Ship it", description: "Light and dark, reduced motion and every screen size are already handled." },
];

export const defaultSidebar: FourStepsSidebarGroup[] = [
    { heading: "Get started", items: [{ label: "Introduction" }, { label: "Installation" }] },
    {
        heading: "Components",
        items: [
            { label: "Hero sections" },
            { label: "Text animations" },
            { label: "Call to action", children: ["Beam", "Horizon", "Tiles", "Synapse"] },
            { label: "404 and 500 pages" },
            { label: "SaaS Dashboard" },
        ],
    },
];

export const defaultRecentItems: FourStepsSearchItem[] = [
    { name: "Horizon", category: "Call to action", icon: "M5 3l14 7-6 2-2 6z" },
    { name: "Split Flap", category: "Text", icon: "M4 7V5h16v2M9 19h6M12 5v14" },
    { name: "Nebula", category: "404 page", icon: "M12 4l9 16H3zM12 10v4M12 17h.01" },
];

export const defaultCodeLines: string[] = [
    `"use client";`,
    `import { motion, useReducedMotion } from "framer-motion";`,
    ``,
    `type BeamProps = {`,
    `  title?: string;`,
    `  beamColors?: string[];`,
    `  duration?: number;`,
    `  radius?: number;`,
    `};`,
    ``,
    `export default function Beam({`,
    `  title = "Ready to ship?",`,
    `  beamColors = ["#ffffff", "#38bdf8"],`,
    `  duration = 4.5,`,
    `  radius = 28,`,
];

export const defaultDeployChecks: string[] = [
    "Build finished",
    "Light and dark mode",
    "Reduced motion respected",
    "Live on yourproduct.com",
];

type FourStepsToUseReactVibeProps = {
    eyebrow?: string;
    title?: string;
    mutedTitle?: string;
    description?: string;
    steps?: FourStepsStep[];
    stepDuration?: number;
    autoPlay?: boolean;
    siteHost?: string;
    componentName?: string;
    componentCategory?: string;
    componentDescription?: string;
    searchQuery?: string;
    totalComponents?: string;
    sidebar?: FourStepsSidebarGroup[];
    recentItems?: FourStepsSearchItem[];
    codeLines?: string[];
    highlightFrom?: number;
    highlightCount?: number;
    highlightLabel?: string;
    beamColor?: string;
    productHost?: string;
    productName?: string;
    productHeadline?: string;
    deployChecks?: string[];
    className?: string;
};

const KEYFRAMES = `
@keyframes rv-fs-in{from{opacity:0;filter:blur(8px);transform:translateY(10px) scale(.99)}to{opacity:1;filter:blur(0);transform:none}}
@keyframes rv-fs-fade{from{opacity:0}to{opacity:1}}
@keyframes rv-fs-prog{from{width:0}to{width:100%}}
@keyframes rv-fs-ty{from{width:0}to{width:var(--fs-ty)}}
@keyframes rv-fs-caret{50%{opacity:0}}
@keyframes rv-fs-spin{to{transform:rotate(360deg)}}
@keyframes rv-fs-shine{0%{transform:translateX(-120%)}100%{transform:translateX(320%)}}
@keyframes rv-fs-live{0%{box-shadow:0 0 0 0 rgba(74,222,128,.55)}100%{box-shadow:0 0 0 7px rgba(74,222,128,0)}}
@keyframes rv-fs-pc{0%{transform:translate(-180px,200px);opacity:0}8%{opacity:1}15%{transform:translate(48px,14px) scale(1)}17%{transform:translate(48px,14px) scale(.8)}20%{transform:translate(48px,14px) scale(1)}38%{transform:translate(80px,14px) scale(1)}40%{transform:translate(80px,14px) scale(.8)}43%{transform:translate(80px,14px) scale(1)}60%{transform:translate(16px,14px) scale(1)}62%{transform:translate(16px,14px) scale(.8)}65%{transform:translate(16px,14px) scale(1)}80%{transform:translate(125px,14px) scale(1)}82%{transform:translate(125px,14px) scale(.8)}85%{transform:translate(125px,14px) scale(1)}100%{transform:translate(150px,70px) scale(1);opacity:1}}
@keyframes rv-fs-dv{0%,17%{transform:translateX(0)}20%,40%{transform:translateX(32px)}43%,62%{transform:translateX(64px)}65%,100%{transform:translateX(0)}}
@keyframes rv-fs-fw{0%,17%{width:100%}26%,40%{width:62%}49%,62%{width:36%}71%,100%{width:100%}}
@keyframes rv-fs-l1{0%,18%{opacity:1}21%,63%{opacity:0}66%,100%{opacity:1}}
@keyframes rv-fs-l2{0%,18%{opacity:0}21%,41%{opacity:1}44%,100%{opacity:0}}
@keyframes rv-fs-l3{0%,41%{opacity:0}44%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes rv-fs-rp{0%,82%{transform:rotate(0)}92%,100%{transform:rotate(-360deg)}}
@keyframes rv-fs-rc{0%,82%{opacity:1;filter:blur(0);transform:none}84%{opacity:0;filter:blur(8px);transform:translateY(10px)}95%,100%{opacity:1;filter:blur(0);transform:none}}
@keyframes rv-fs-cp{0%{transform:translate(-260px,190px);opacity:0}12%{opacity:1}38%{transform:translate(36px,15px) scale(1)}41%{transform:translate(36px,15px) scale(.82)}45%,100%{transform:translate(36px,15px) scale(1);opacity:1}}
@keyframes rv-fs-b1{0%,41%{opacity:1}44%,100%{opacity:0}}
@keyframes rv-fs-b2{0%,41%{opacity:0;transform:scale(.9)}46%,100%{opacity:1;transform:none}}
@keyframes rv-fs-tst{0%,46%{opacity:0;transform:translateY(14px)}54%,100%{opacity:1;transform:none}}
@keyframes rv-fs-band{0%,8%{opacity:0;transform:scaleX(.96)}18%,100%{opacity:1;transform:none}}
@keyframes rv-fs-pb{0%{width:0}70%,100%{width:100%}}
@keyframes rv-fs-r1{0%,14%{opacity:0;transform:translateY(4px)}19%,100%{opacity:1;transform:none}}
@keyframes rv-fs-r2{0%,30%{opacity:0;transform:translateY(4px)}35%,100%{opacity:1;transform:none}}
@keyframes rv-fs-r3{0%,46%{opacity:0;transform:translateY(4px)}51%,100%{opacity:1;transform:none}}
@keyframes rv-fs-r4{0%,62%{opacity:0;transform:translateY(4px)}67%,100%{opacity:1;transform:none}}
@keyframes rv-fs-s1{0%,70%{opacity:1}74%,100%{opacity:0}}
@keyframes rv-fs-s2{0%,70%{opacity:0;transform:scale(.85)}76%,100%{opacity:1;transform:none}}
.rv-fs-root *{animation-play-state:var(--fs-play,running)!important}
`;

const EASE = "cubic-bezier(.22,1,.36,1)";
const EASE_IO = "cubic-bezier(.65,0,.35,1)";

const TOKEN_RE =
    /("[^"]*"|\b\d+(?:\.\d+)?\b|\b(?:import|from|export|default|function|type|const|return)\b|\b(?:string|number|boolean)\b|\w+(?=\??:)|\w+(?=\s=))/g;

function highlight(line: string): ReactNode[] {
    const out: ReactNode[] = [];
    let last = 0;
    let m: RegExpExecArray | null;
    TOKEN_RE.lastIndex = 0;
    while ((m = TOKEN_RE.exec(line))) {
        if (m.index > last) out.push(line.slice(last, m.index));
        const t = m[0];
        let cls = "text-sky-700 dark:text-sky-300";
        if (t.startsWith('"')) cls = "text-green-700 dark:text-green-300";
        else if (/^\d/.test(t)) cls = "text-orange-600 dark:text-orange-300";
        else if (/^(import|from|export|default|function|type|const|return)$/.test(t)) cls = "text-purple-600 dark:text-purple-400";
        else if (/^(string|number|boolean)$/.test(t)) cls = "text-orange-600 dark:text-orange-300";
        out.push(
            <span key={m.index} className={cls}>
                {t}
            </span>,
        );
        last = m.index + t.length;
    }
    if (last < line.length) out.push(line.slice(last));
    return out;
}

const Icon = ({ d, size = 14, className = "" }: { d: string; size?: number; className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <path d={d} />
    </svg>
);

const Cursor = ({ style }: { style: CSSProperties }) => (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" className="absolute left-0 top-0 z-[2] drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]" style={style}>
        <path d="M5 3l14 7-6 2-2 6z" fill="#ffffff" stroke="#0a0a0a" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
);

const Check = ({ size = 12 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12l5 5 9-10" />
    </svg>
);

const Logo = ({ className = "" }: { className?: string }) => (
    <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <rect x="3" y="11" width="4" height="10" rx="2" />
        <rect x="10" y="7" width="4" height="12" rx="2" />
        <rect x="17" y="3" width="4" height="12" rx="2" />
    </svg>
);

function BeamCard({ color, children, radius = 28, style }: { color: string; children: ReactNode; radius?: number; style?: CSSProperties }) {
    return (
        <div className="relative overflow-hidden p-px" style={{ borderRadius: radius, ...style }}>
            <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -ml-[230px] -mt-[230px] h-[460px] w-[460px]"
                style={{
                    background: `conic-gradient(transparent 0deg 270deg, ${color} 335deg, var(--fs-tip) 360deg)`,
                    animation: "rv-fs-spin 4.5s linear infinite",
                }}
            />
            <div className="relative bg-white dark:bg-[#0b0b0b]" style={{ borderRadius: radius - 1 }}>
                {children}
            </div>
        </div>
    );
}

export default function FourStepsToUseReactVibe({
    eyebrow = "How it works",
    title = "From idea to shipped",
    mutedTitle = "in four steps.",
    description = "No setup wizard and no config. Find a component, make it yours and ship it the same afternoon.",
    steps = defaultSteps,
    stepDuration = 6000,
    autoPlay = true,
    siteHost = "reactvibe.com",
    componentName = "Beam",
    componentCategory = "Call to action",
    componentDescription = "A light that runs around the card border",
    searchQuery = "beam",
    totalComponents = "100+",
    sidebar = defaultSidebar,
    recentItems = defaultRecentItems,
    codeLines = defaultCodeLines,
    highlightFrom = 12,
    highlightCount = 3,
    highlightLabel = "your props",
    beamColor = "#38bdf8",
    productHost = "yourproduct.com",
    productName = "Yourproduct",
    productHeadline = "Launch day,\nfinally moving.",
    deployChecks = defaultDeployChecks,
    className = "",
}: FourStepsToUseReactVibeProps) {
    const rootRef = useRef<HTMLElement>(null);
    const inView = useInView(rootRef, { amount: 0.25 });
    const reduce = useReducedMotion();
    const [step, setStep] = useState(0);
    const [run, setRun] = useState(0);
    const count = Math.max(1, Math.min(4, steps.length));
    const playing = autoPlay && !reduce && inView;

    useEffect(() => {
        if (!playing) return;
        const t = window.setTimeout(() => setStep((s) => (s + 1) % count), stepDuration);
        return () => window.clearTimeout(t);
    }, [playing, step, run, count, stepDuration]);

    useEffect(() => {
        if (inView) setRun((r) => r + 1);
    }, [inView]);

    const pick = (i: number) => {
        setStep(i);
        setRun((r) => r + 1);
    };

    const d = `${stepDuration}ms`;
    const a = (name: string, timing = "ease", extra = "") => (reduce ? "none" : `${name} ${d} ${timing}${extra} both`);
    const loop = (value: string) => (reduce ? "none" : value);
    const slug = componentName.toLowerCase().replace(/\s+/g, "-");
    const paths = ["/docs/components", `/docs/components/${slug}`, `/docs/components/${slug}`, ""];
    const isDocs = step !== 3;
    const sceneKey = `${step}-${run}`;

    const enter = (delay = 0) =>
        reduce
            ? { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.4, delay } }
            : {
                initial: { opacity: 0, filter: "blur(4px)", y: 12 },
                whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
            };

    const rootStyle: CSSProperties = { ["--fs-play" as string]: inView ? "running" : "paused" };
    const tyStyle: CSSProperties = {
        ["--fs-ty" as string]: `${searchQuery.length}ch`,
        width: reduce ? `${searchQuery.length}ch` : undefined,
        animation: reduce ? "none" : `rv-fs-ty .5s steps(${searchQuery.length}) .45s both`,
    };

    const panel = "border-black/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#0a0a0a]";
    const mono = "font-mono";
    const segBtn = "relative flex h-7 w-8 items-center justify-center text-zinc-500 dark:text-zinc-400";

    return (
        <section
            ref={rootRef}
            style={rootStyle}
            className={`rv-fs-root overflow-hidden bg-white px-6 py-28 text-zinc-900 [--fs-tip:#0a0a0a] dark:bg-[#050505] dark:text-zinc-100 dark:[--fs-tip:#ffffff] ${className}`}
        >
            <style>{KEYFRAMES}</style>
            <div className="mx-auto flex max-w-xl flex-col gap-14">
                {/* Heading */}
                <motion.div {...enter()} className="flex flex-wrap items-end justify-between gap-6">
                    <div className="flex flex-col gap-3.5">
                        <span className={`${mono} text-xs uppercase tracking-[0.08em] text-zinc-500`}>{eyebrow}</span>
                        <h2 className="m-0 text-[clamp(32px,4.2vw,48px)] font-bold leading-[1.05] tracking-[-0.04em]">
                            {title}
                            <br />
                            <span className="text-zinc-400 dark:text-zinc-500">{mutedTitle}</span>
                        </h2>
                    </div>
                    <p className="m-0 max-w-[360px] text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
                </motion.div>

                {/* Step rail */}
                <motion.div {...enter(0.1)} role="tablist" aria-label="Steps" className="flex flex-wrap gap-y-7">
                    {steps.slice(0, count).map((s, i) => {
                        const active = i === step;
                        const done = i < step;
                        return (
                            <button
                                key={s.title}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => pick(i)}
                                className="group flex min-w-0 flex-[1_1_220px] cursor-pointer flex-col gap-[18px] border-0 bg-transparent p-0 pr-7 text-left text-inherit"
                            >
                                <span className="flex w-full items-center gap-3">
                                    <span
                                        className={`h-[9px] w-[9px] shrink-0 rounded-full transition-[background-color,box-shadow] duration-300 ${active || done ? "bg-zinc-900 dark:bg-zinc-100" : "bg-zinc-300 dark:bg-zinc-800"
                                            } ${active ? "shadow-[0_0_0_4px_rgba(0,0,0,0.06),0_0_14px_rgba(0,0,0,0.25)] dark:shadow-[0_0_0_4px_rgba(255,255,255,0.08),0_0_16px_rgba(255,255,255,0.45)]" : ""}`}
                                    />
                                    <span className="relative h-px flex-1 overflow-hidden bg-black/10 dark:bg-white/10">
                                        {done && <span className="absolute inset-0 bg-zinc-900/50 dark:bg-white/45" />}
                                        {active && (
                                            <span
                                                key={sceneKey}
                                                className="absolute inset-y-0 left-0 bg-gradient-to-r from-zinc-900/50 to-zinc-900 dark:from-white/45 dark:to-white"
                                                style={{ width: playing ? undefined : "100%", animation: playing ? `rv-fs-prog ${d} linear both` : "none" }}
                                            />
                                        )}
                                    </span>
                                </span>
                                <span className="flex flex-col gap-2">
                                    <span className={`${mono} text-xs ${active ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-500"}`}>0{i + 1}</span>
                                    <span
                                        className={`text-xl font-bold tracking-[-0.02em] transition-colors duration-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 ${active ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-500 dark:text-zinc-400"
                                            }`}
                                    >
                                        {s.title}
                                    </span>
                                    <span
                                        className={`text-sm leading-relaxed transition-colors duration-300 ${active ? "text-zinc-600 dark:text-zinc-400" : "text-zinc-500 dark:text-zinc-500"
                                            }`}
                                    >
                                        {s.description}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </motion.div>

                {/* Stage window */}
                <motion.div {...enter(0.2)} className="relative">
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-[6%] bottom-[-90px] top-[35%] bg-[radial-gradient(ellipse_at_50%_70%,rgba(0,0,0,0.06),transparent_65%)] blur-[24px] dark:bg-[radial-gradient(ellipse_at_50%_70%,rgba(255,255,255,0.07),transparent_65%)]"
                    />
                    <div
                        aria-live="polite"
                        className="relative flex h-[560px] flex-col overflow-hidden rounded-[22px] border border-black/10 bg-gradient-to-b from-white to-zinc-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_50px_120px_-30px_rgba(0,0,0,0.25)] dark:border-white/10 dark:from-[#0d0d0d] dark:to-[#090909] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_50px_120px_-30px_rgba(0,0,0,0.9)]"
                    >
                        {/* Chrome */}
                        <div className="flex h-[46px] shrink-0 items-center gap-3.5 border-b border-black/[0.07] bg-black/[0.015] px-4 dark:border-white/[0.07] dark:bg-white/[0.015]">
                            <span className="flex gap-[7px]">
                                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-800" />
                                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-800" />
                                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-800" />
                            </span>
                            <span className="flex flex-1 justify-center">
                                <span className={`inline-flex h-7 min-w-0 items-center justify-center gap-2 rounded-lg border border-black/[0.06] bg-zinc-100 px-3.5 ${mono} text-xs text-zinc-500 sm:min-w-[320px] dark:border-white/[0.06] dark:bg-[#141414]`}>
                                    {isDocs ? (
                                        <Logo className="fill-zinc-400" />
                                    ) : (
                                        <Icon d="M5 11h14v10H5zM8 11V7a4 4 0 018 0v4" size={11} className="text-green-600 dark:text-green-400" />
                                    )}
                                    <span className="truncate">
                                        {isDocs ? siteHost : productHost}
                                        <span className="text-zinc-800 dark:text-zinc-200">{paths[step]}</span>
                                    </span>
                                </span>
                            </span>
                            <span className={`rounded-md border border-black/10 px-[7px] py-[3px] ${mono} text-[11px] text-zinc-500 dark:border-white/10`}>⌘K</span>
                        </div>

                        {/* Body */}
                        <div className="relative flex min-h-0 flex-1">
                            {isDocs && (
                                <aside className="hidden w-[220px] shrink-0 flex-col gap-0.5 border-r border-black/[0.06] px-3 py-[18px] text-[13px] text-zinc-500 md:flex dark:border-white/[0.06] dark:text-zinc-400">
                                    {sidebar.map((group, gi) => (
                                        <div key={group.heading} className={`flex flex-col gap-0.5 ${gi > 0 ? "mt-3" : ""}`}>
                                            <span className={`px-2.5 py-1.5 ${mono} text-[10.5px] uppercase tracking-[0.06em] text-zinc-400 dark:text-zinc-500`}>{group.heading}</span>
                                            {group.items.map((item) =>
                                                item.children ? (
                                                    <div key={item.label} className="flex flex-col gap-0.5">
                                                        <span className="flex items-center justify-between rounded-[7px] px-2.5 py-1.5 text-zinc-800 dark:text-zinc-200">
                                                            {item.label}
                                                            <Icon d="M6 9l6 6 6-6" size={12} />
                                                        </span>
                                                        <span className="ml-3.5 flex flex-col gap-0.5 border-l border-black/[0.08] pl-2.5 dark:border-white/[0.08]">
                                                            {item.children.map((child) =>
                                                                child === componentName ? (
                                                                    <span key={child} className="relative rounded-[7px] bg-black/[0.05] px-2.5 py-1.5 font-semibold text-zinc-900 dark:bg-white/[0.06] dark:text-zinc-100">
                                                                        <span className="absolute -left-[11px] bottom-[7px] top-[7px] w-px bg-zinc-900 dark:bg-zinc-100" />
                                                                        {child}
                                                                    </span>
                                                                ) : (
                                                                    <span key={child} className="rounded-[7px] px-2.5 py-1.5">
                                                                        {child}
                                                                    </span>
                                                                ),
                                                            )}
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <span key={item.label} className="rounded-[7px] px-2.5 py-1.5">
                                                        {item.label}
                                                    </span>
                                                ),
                                            )}
                                        </div>
                                    ))}
                                </aside>
                            )}

                            <div className="relative flex min-w-0 flex-1 flex-col">
                                {/* Step 1 backdrop: docs skeleton */}
                                {step === 0 && (
                                    <div aria-hidden="true" className="flex flex-col gap-3.5 px-8 py-[26px]">
                                        <span className={`${mono} text-xs text-zinc-400 dark:text-zinc-500`}>Docs / Components</span>
                                        <span className="text-[28px] font-extrabold tracking-[-0.03em]">Components</span>
                                        <span className="h-2 w-3/5 rounded bg-zinc-200 dark:bg-[#1a1a1a]" />
                                        <div className="mt-2 grid grid-cols-3 gap-3">
                                            {Array.from({ length: 6 }, (_, i) => (
                                                <span key={i} className="h-[130px] rounded-xl border border-black/[0.05] bg-zinc-100 dark:border-white/[0.05] dark:bg-[#0f0f0f]" />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Steps 2 and 3: component page header */}
                                {(step === 1 || step === 2) && (
                                    <>
                                        <div className="flex shrink-0 flex-col gap-3 px-7 pt-[22px]">
                                            <span className={`${mono} text-xs text-zinc-400 dark:text-zinc-500`}>
                                                Components / {componentCategory} / <span className="text-zinc-800 dark:text-zinc-200">{componentName}</span>
                                            </span>
                                            <div className="flex flex-wrap items-center justify-between gap-4">
                                                <span className="flex items-center gap-3">
                                                    <span className="text-[26px] font-extrabold tracking-[-0.03em]">{componentName}</span>
                                                    <span className="inline-flex h-6 items-center rounded-full border border-black/10 px-2.5 text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                                                        {componentCategory}
                                                    </span>
                                                </span>
                                                <span className="relative inline-flex rounded-[10px] border border-black/[0.07] bg-zinc-100 p-[3px] dark:border-white/[0.07] dark:bg-[#121212]">
                                                    <span
                                                        className="absolute left-[3px] top-[3px] h-[30px] w-[82px] rounded-[7px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-transform duration-[450ms] dark:bg-[#232323] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                                                        style={{ transform: `translateX(${step === 2 ? 82 : 0}px)`, transitionTimingFunction: EASE }}
                                                    />
                                                    {["Preview", "Code"].map((label, i) => (
                                                        <span
                                                            key={label}
                                                            className={`relative flex h-[30px] w-[82px] items-center justify-center text-[12.5px] font-semibold transition-colors duration-300 ${step === i + 1 ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-500 dark:text-zinc-400"
                                                                }`}
                                                        >
                                                            {label}
                                                        </span>
                                                    ))}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex min-h-0 flex-1 px-7 pb-6 pt-4">
                                            {/* Step 2: preview */}
                                            {step === 1 && (
                                                <div key={sceneKey} className="flex min-w-0 flex-1 flex-col gap-3" style={{ animation: loop(`rv-fs-in .5s ${EASE} both`) }}>
                                                    <div className="flex items-center justify-between gap-3">
                                                        <span className={`inline-flex items-center gap-2.5 ${mono} text-[11.5px] text-zinc-400 dark:text-zinc-500`}>
                                                            viewport
                                                            <span className="relative inline-block h-4 w-[60px] text-zinc-900 dark:text-zinc-100">
                                                                <span className="absolute left-0" style={{ animation: a("rv-fs-l1") }}>1280px</span>
                                                                <span className="absolute left-0" style={{ opacity: reduce ? 0 : undefined, animation: a("rv-fs-l2") }}>768px</span>
                                                                <span className="absolute left-0" style={{ opacity: reduce ? 0 : undefined, animation: a("rv-fs-l3") }}>375px</span>
                                                            </span>
                                                        </span>
                                                        <span className="relative flex items-center gap-2">
                                                            <span className="relative inline-flex rounded-[9px] border border-black/[0.07] bg-zinc-100 p-[3px] dark:border-white/[0.07] dark:bg-[#121212]">
                                                                <span
                                                                    className="absolute left-[3px] top-[3px] h-7 w-8 rounded-md bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] dark:bg-[#262626] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                                                                    style={{ animation: a("rv-fs-dv", EASE) }}
                                                                />
                                                                <span className={segBtn}>
                                                                    <Icon d="M3 4h18v12H3zM8 20h8M12 16v4" size={15} />
                                                                </span>
                                                                <span className={segBtn}>
                                                                    <Icon d="M5 3h14v18H5zM11 18h2" size={15} />
                                                                </span>
                                                                <span className={segBtn}>
                                                                    <Icon d="M7 3h10v18H7zM11 18h2" size={15} />
                                                                </span>
                                                            </span>
                                                            <span className="box-border flex h-[34px] w-[34px] items-center justify-center rounded-[9px] border border-black/[0.07] bg-zinc-100 text-zinc-500 dark:border-white/[0.07] dark:bg-[#121212] dark:text-zinc-400">
                                                                <span className="flex" style={{ animation: a("rv-fs-rp", EASE_IO) }}>
                                                                    <Icon d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7" size={15} />
                                                                </span>
                                                            </span>
                                                            {!reduce && <Cursor style={{ animation: a("rv-fs-pc", EASE_IO) }} />}
                                                        </span>
                                                    </div>
                                                    <div
                                                        aria-hidden="true"
                                                        className="relative box-border flex min-h-0 flex-1 justify-center overflow-hidden rounded-[14px] border border-black/[0.07] bg-zinc-50 bg-[radial-gradient(rgba(0,0,0,0.07)_1px,transparent_1px)] bg-[length:20px_20px] p-4 dark:border-white/[0.07] dark:bg-[#080808] dark:bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)]"
                                                    >
                                                        <div
                                                            className={`relative flex w-full items-center justify-center self-stretch overflow-hidden rounded-xl border shadow-[0_20px_60px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.6)] ${panel}`}
                                                            style={{ animation: a("rv-fs-fw", EASE_IO) }}
                                                        >
                                                            <span className="absolute left-3 top-3 inline-flex h-[26px] items-center gap-[7px] whitespace-nowrap rounded-full border border-black/[0.08] bg-zinc-50 px-2.5 text-[11.5px] font-semibold text-zinc-700 dark:border-white/[0.08] dark:bg-[#121212] dark:text-zinc-300">
                                                                <span className="h-1.5 w-1.5 rounded-full bg-green-500" style={{ animation: loop("rv-fs-live 1.6s ease-out infinite") }} />
                                                                Live preview
                                                            </span>
                                                            <span className="absolute left-1/2 top-1/2 -ml-[180px] -mt-[110px] h-[220px] w-[360px] rounded-full opacity-10 blur-[50px]" style={{ background: beamColor }} />
                                                            <BeamCard color={beamColor} style={{ width: 270, maxWidth: "88%", animation: a("rv-fs-rc", EASE) }}>
                                                                <div className="flex flex-col gap-2 p-7">
                                                                    <span className="text-[21px] font-bold tracking-[-0.02em]">Ready to ship?</span>
                                                                    <span className="text-[13px] text-zinc-500 dark:text-zinc-400">Copy it. Make it yours.</span>
                                                                    <span className="mt-2.5 inline-flex h-9 items-center self-start rounded-full bg-zinc-900 px-4 text-[13px] font-bold text-white dark:bg-zinc-100 dark:text-zinc-900">
                                                                        Get started
                                                                    </span>
                                                                </div>
                                                            </BeamCard>
                                                            <span className="absolute right-[5px] top-1/2 -mt-[15px] h-[30px] w-1.5 rounded-[3px] border border-black/10 bg-zinc-200 dark:border-white/10 dark:bg-[#1f1f1f]" />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Step 3: code */}
                                            {step === 2 && (
                                                <div
                                                    key={sceneKey}
                                                    className={`relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[14px] border ${panel}`}
                                                    style={{ animation: loop(`rv-fs-in .5s ${EASE} both`) }}
                                                >
                                                    <div className="flex h-11 shrink-0 items-center gap-2.5 border-b border-black/[0.07] pl-4 pr-2 dark:border-white/[0.07]">
                                                        <Icon d="M6 3h8l4 4v14H6zM14 3v4h4" className="text-zinc-400" />
                                                        <span className={`${mono} text-xs text-zinc-700 dark:text-zinc-300`}>components/{componentName}.tsx</span>
                                                        <span className={`rounded-[5px] bg-sky-500/10 px-1.5 py-0.5 ${mono} text-[10px] font-semibold text-sky-600 dark:text-sky-300`}>TSX</span>
                                                        <span className="relative ml-auto inline-flex h-[30px] w-[92px] rounded-lg bg-zinc-900 text-xs font-bold text-white dark:bg-zinc-100 dark:text-zinc-900">
                                                            <span className="absolute inset-0 flex items-center justify-center gap-1.5" style={{ opacity: reduce ? 0 : undefined, animation: a("rv-fs-b1") }}>
                                                                <Icon d="M8 8h12v12H8zM16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3" size={12} />
                                                                Copy
                                                            </span>
                                                            <span className="absolute inset-0 flex items-center justify-center gap-[5px]" style={{ animation: a("rv-fs-b2") }}>
                                                                <Check />
                                                                Copied
                                                            </span>
                                                            {!reduce && <Cursor style={{ animation: a("rv-fs-cp", EASE_IO) }} />}
                                                        </span>
                                                    </div>
                                                    <div className="relative min-h-0 flex-1 overflow-hidden">
                                                        <span
                                                            aria-hidden="true"
                                                            className="absolute inset-x-0 origin-left border-l-2"
                                                            style={{
                                                                top: 14 + highlightFrom * 21,
                                                                height: highlightCount * 21,
                                                                borderColor: beamColor,
                                                                backgroundImage: `linear-gradient(90deg, color-mix(in srgb, ${beamColor} 12%, transparent), color-mix(in srgb, ${beamColor} 2%, transparent))`,
                                                                animation: a("rv-fs-band"),
                                                            }}
                                                        >
                                                            <span className={`absolute right-3.5 top-1/2 -mt-2 ${mono} text-[10.5px]`} style={{ color: beamColor }}>
                                                                {highlightLabel}
                                                            </span>
                                                        </span>
                                                        <pre className={`relative m-0 px-[18px] py-3.5 ${mono} text-xs leading-[21px] text-zinc-500 dark:text-zinc-400`}>
                                                            {codeLines.map((line, i) => (
                                                                <div key={i}>
                                                                    <span className="select-none text-zinc-300 dark:text-zinc-600">{String(i + 1).padStart(2, " ")}{"  "}</span>
                                                                    {highlight(line)}
                                                                </div>
                                                            ))}
                                                        </pre>
                                                        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-white dark:to-[#0a0a0a]" />
                                                    </div>
                                                    <div
                                                        className="absolute bottom-4 right-4 flex items-center gap-3 rounded-xl border border-black/10 bg-white px-3.5 py-[11px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.12] dark:bg-[#161616] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
                                                        style={{ animation: a("rv-fs-tst", EASE) }}
                                                    >
                                                        <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-green-500/15 text-green-600 dark:text-green-400">
                                                            <Check />
                                                        </span>
                                                        <span className="flex flex-col gap-px">
                                                            <span className="text-[13px] font-bold">Copied to clipboard</span>
                                                            <span className={`${mono} text-[11px] text-zinc-500 dark:text-zinc-400`}>Paste into /components</span>
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </>
                                )}

                                {/* Step 4: shipped site */}
                                {step === 3 && (
                                    <div
                                        key={sceneKey}
                                        className="relative flex-1 overflow-hidden"
                                        style={{
                                            background: `radial-gradient(ellipse 60% 50% at 50% 0%, color-mix(in srgb, ${beamColor} 8%, transparent), transparent 70%)`,
                                            animation: loop(`rv-fs-in .55s ${EASE} both`),
                                        }}
                                    >
                                        <div className="flex items-center justify-between px-8 py-[18px]">
                                            <span className="inline-flex items-center gap-[9px] text-sm font-extrabold">
                                                <span className="h-[18px] w-[18px] rounded-md bg-zinc-900 dark:bg-zinc-100" />
                                                {productName}
                                            </span>
                                            <span className="flex items-center gap-[22px] text-[13px] text-zinc-500 dark:text-zinc-400">
                                                <span className="hidden sm:inline">Product</span>
                                                <span className="hidden sm:inline">Pricing</span>
                                                <span className="hidden sm:inline">Docs</span>
                                                <span className="inline-flex h-[30px] items-center rounded-lg border border-black/[0.12] px-3 text-zinc-900 dark:border-white/[0.12] dark:text-zinc-100">Sign in</span>
                                            </span>
                                        </div>
                                        <div className="flex flex-col items-center gap-3.5 px-6 pt-[34px] text-center">
                                            <span className="inline-flex h-[26px] items-center gap-2 rounded-full border border-black/10 px-3 text-xs text-zinc-700 dark:border-white/10 dark:text-zinc-300">
                                                <span className="h-1.5 w-1.5 rounded-full" style={{ background: beamColor }} />
                                                Now live
                                            </span>
                                            <span className="whitespace-pre-line text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.045em]">{productHeadline}</span>
                                            <span className="text-sm text-zinc-500 dark:text-zinc-400">Built in an afternoon with React Vibe blocks.</span>
                                            <BeamCard color={beamColor} style={{ marginTop: 12 }}>
                                                <span className="flex items-center gap-[18px] py-3.5 pl-[22px] pr-3.5">
                                                    <span className="text-sm font-bold">Ready to ship?</span>
                                                    <span className="inline-flex h-8 items-center rounded-full bg-zinc-900 px-3.5 text-[12.5px] font-bold text-white dark:bg-zinc-100 dark:text-zinc-900">Get started</span>
                                                </span>
                                            </BeamCard>
                                        </div>
                                        <div
                                            className="absolute bottom-6 right-6 hidden w-[290px] flex-col gap-3 rounded-2xl border border-black/10 bg-white/95 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.18)] sm:flex dark:border-white/[0.12] dark:bg-[#121212]/95 dark:shadow-[0_30px_80px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.05)]"
                                            style={{ animation: loop(`rv-fs-in .5s ${EASE} .35s both`) }}
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="text-[13px] font-bold">Deployment</span>
                                                <span className="relative h-[22px] w-[74px]">
                                                    <span className="absolute inset-0 flex items-center justify-center rounded-full bg-zinc-100 text-[11px] font-semibold text-zinc-500 dark:bg-[#1f1f1f] dark:text-zinc-400" style={{ opacity: reduce ? 0 : undefined, animation: a("rv-fs-s1") }}>
                                                        Building
                                                    </span>
                                                    <span className="absolute inset-0 flex items-center justify-center gap-1.5 rounded-full bg-green-500/[0.12] text-[11px] font-bold text-green-600 dark:text-green-400" style={{ animation: a("rv-fs-s2") }}>
                                                        <span className="h-1.5 w-1.5 rounded-full bg-green-500" style={{ animation: loop("rv-fs-live 1.6s ease-out infinite") }} />
                                                        Ready
                                                    </span>
                                                </span>
                                            </div>
                                            <span className="relative h-[3px] overflow-hidden rounded-sm bg-zinc-200 dark:bg-[#222]">
                                                <span className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-zinc-900 to-green-500 dark:from-white dark:to-green-400" style={{ animation: a("rv-fs-pb", "cubic-bezier(.45,0,.25,1)") }} />
                                            </span>
                                            {deployChecks.slice(0, 4).map((label, i) => (
                                                <span key={label} className="flex items-center gap-2.5 text-[12.5px] text-zinc-700 dark:text-zinc-300" style={{ animation: a(`rv-fs-r${i + 1}`) }}>
                                                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-500/15 text-green-600 dark:text-green-400">
                                                        <Check size={9} />
                                                    </span>
                                                    {label}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Step 1: search palette over everything */}
                            {step === 0 && (
                                <div
                                    key={sceneKey}
                                    className="absolute inset-0 flex items-start justify-center bg-white/55 pt-[52px] backdrop-blur-[4px] dark:bg-[#050505]/55"
                                    style={{ animation: loop("rv-fs-fade .35s ease both") }}
                                >
                                    <div
                                        className="w-[500px] max-w-[90%] overflow-hidden rounded-2xl border border-black/[0.12] bg-white/95 shadow-[0_40px_100px_rgba(0,0,0,0.2)] dark:border-white/[0.12] dark:bg-[#121212]/95 dark:shadow-[0_40px_100px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.06)]"
                                        style={{ animation: loop(`rv-fs-in .45s ${EASE} .1s both`) }}
                                    >
                                        <div className="flex h-[54px] items-center gap-2.5 border-b border-black/[0.07] px-4 dark:border-white/[0.07]">
                                            <Icon d="M11 4a7 7 0 110 14 7 7 0 010-14zM20 20l-4-4" size={16} className="text-zinc-400" />
                                            <span className="inline-block overflow-hidden whitespace-nowrap text-[15px] font-medium" style={tyStyle}>
                                                {searchQuery}
                                            </span>
                                            <span className="h-[18px] w-0.5 bg-zinc-900 dark:bg-zinc-100" style={{ animation: loop("rv-fs-caret 1s steps(1) infinite") }} />
                                            <span className={`ml-auto rounded-md border border-black/[0.12] px-1.5 py-0.5 ${mono} text-[11px] text-zinc-500 dark:border-white/[0.12]`}>esc</span>
                                        </div>
                                        <div className="flex flex-col gap-0.5 p-2">
                                            <span className={`px-2.5 pb-1.5 pt-2 ${mono} text-[10.5px] uppercase tracking-[0.05em] text-zinc-400 dark:text-zinc-500`} style={{ animation: loop(`rv-fs-in .35s ease 1s both`) }}>
                                                Best match
                                            </span>
                                            <span
                                                className="relative flex h-[50px] items-center gap-3 overflow-hidden rounded-[10px] bg-black/[0.05] px-2.5 dark:bg-white/[0.07]"
                                                style={{ animation: loop(`rv-fs-in .4s ${EASE} 1.05s both`) }}
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute inset-y-0 left-0 w-[30%] bg-gradient-to-r from-transparent via-black/[0.05] to-transparent dark:via-white/[0.06]"
                                                    style={{ animation: loop("rv-fs-shine 2.4s ease-in-out 1.6s infinite") }}
                                                />
                                                <span className="flex h-[30px] w-[30px] items-center justify-center rounded-lg border border-black/10 bg-white text-zinc-900 dark:border-white/10 dark:bg-[#1c1c1c] dark:text-zinc-100">
                                                    <Icon d="M5 3l14 7-6 2-2 6z" />
                                                </span>
                                                <span className="flex min-w-0 flex-col gap-px">
                                                    <span className="text-sm font-bold">{componentName}</span>
                                                    <span className="truncate text-xs text-zinc-500 dark:text-zinc-400">{componentDescription}</span>
                                                </span>
                                                <span className={`ml-auto flex shrink-0 items-center gap-2 ${mono} text-[11px] text-zinc-500`}>
                                                    <span className="hidden sm:inline">{componentCategory}</span>
                                                    <span className="rounded-[5px] border border-black/[0.14] px-1.5 py-px text-zinc-800 dark:border-white/[0.14] dark:text-zinc-200">↵</span>
                                                </span>
                                            </span>
                                            <span className={`px-2.5 pb-1.5 pt-2.5 ${mono} text-[10.5px] uppercase tracking-[0.05em] text-zinc-400 dark:text-zinc-500`} style={{ animation: loop(`rv-fs-in .35s ease 1.15s both`) }}>
                                                Recently viewed
                                            </span>
                                            {recentItems.slice(0, 3).map((r, i) => (
                                                <span key={r.name} className="flex h-10 items-center gap-3 rounded-[10px] px-2.5" style={{ animation: loop(`rv-fs-in .4s ${EASE} ${(1.2 + i * 0.06).toFixed(2)}s both`) }}>
                                                    <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[7px] border border-black/[0.07] bg-zinc-50 text-zinc-500 dark:border-white/[0.07] dark:bg-[#161616] dark:text-zinc-400">
                                                        <Icon d={r.icon} size={12} />
                                                    </span>
                                                    <span className="text-[13.5px] font-semibold text-zinc-700 dark:text-zinc-300">{r.name}</span>
                                                    <span className={`ml-auto ${mono} text-[11px] text-zinc-400 dark:text-zinc-500`}>{r.category}</span>
                                                </span>
                                            ))}
                                        </div>
                                        <div className={`flex h-10 items-center gap-4 border-t border-black/[0.07] px-4 ${mono} text-[11px] text-zinc-400 dark:border-white/[0.07] dark:text-zinc-500`}>
                                            <span>↑↓ navigate</span>
                                            <span>↵ open</span>
                                            <span className="ml-auto">{totalComponents} components</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}