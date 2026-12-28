"use client";

import { CSSProperties, ReactNode, useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, Variants } from "framer-motion";
import HoverPrefetchLink from "@/components/HoverPrefetchLink";

// Types and default data
export interface CodeToLifeAction {
    label: string;
    href: string;
    external?: boolean; // opens in a new tab with a plain <a>, e.g. GitHub
}

export interface CodeToLifeEdit {
    prop: "title" | "accent"; // which prop line in the code gets retyped
    value: string; // the new value; accents must be 6-digit hex
}

export const defaultCodePrimaryAction: CodeToLifeAction = { label: "Browse components", href: "/components" };
export const defaultCodeSecondaryAction: CodeToLifeAction = { label: "Star on GitHub", href: "https://github.com", external: true };
export const defaultCodeFeatures: string[] = ["One file per component", "TypeScript", "Light and dark"];

// The edits the editor types, in a loop. The last accent should bring it back to where it started.
export const defaultCodeEdits: CodeToLifeEdit[] = [
    { prop: "title", value: "Launch day" },
    { prop: "accent", value: "#22d3ee" },
    { prop: "title", value: "Go live" },
    { prop: "accent", value: "#f97316" },
    { prop: "title", value: "Ship it" },
    { prop: "accent", value: "#8b5cf6" },
];

export interface CodeToLifeProps {
    command?: string;
    title?: string;
    titleMuted?: string;
    description?: string;
    primaryAction?: CodeToLifeAction | null;
    secondaryAction?: CodeToLifeAction | null;
    features?: string[];
    fileName?: string;
    secondFileName?: string;
    filePath?: string;
    componentName?: string;
    importPath?: string;
    startTitle?: string;
    subtitle?: string;
    previewButton?: string;
    previewUrl?: string;
    edits?: CodeToLifeEdit[];
    editDelay?: number;
    accentColor?: string;
    scrollX?: boolean;
    width?: number;
    height?: number;
    animateIn?: boolean;
    className?: string;
}

const isHex = (v: string) => /^#[0-9a-f]{6}$/i.test(v);

// Components
export default function CodeToLife({
    command = "npm i framer-motion",
    title = "Paste the code.",
    titleMuted = "Watch it come alive.",
    description = "Every component is one file you own. No package to update, no lock-in, nothing hidden. Change a prop and see it move.",
    primaryAction = defaultCodePrimaryAction,
    secondaryAction = defaultCodeSecondaryAction,
    features = defaultCodeFeatures,
    fileName = "Hero.tsx",
    secondFileName = "Beam.tsx",
    filePath = "app/page.tsx",
    componentName = "Beam",
    importPath = "@/components/beam",
    startTitle = "Ship it",
    subtitle = "Your first component, live.",
    previewButton = "Get started",
    previewUrl = "localhost:3000",
    edits = defaultCodeEdits,
    editDelay = 2300,
    accentColor = "#8b5cf6",
    scrollX = true,
    width = 1280,
    height = 760,
    animateIn = true,
    className = "",
}: CodeToLifeProps) {
    const uid = useId().replace(/:/g, "");
    const reduceMotion = useReducedMotion();
    const reduced = !!reduceMotion;
    const animate = animateIn && !reduced;
    const ease = [0.22, 1, 0.36, 1] as const;

    // the live edit loop 
    // What the code shows
    const [codeTitle, setCodeTitle] = useState(startTitle);
    const [codeAccent, setCodeAccent] = useState(accentColor);
    // What the preview shows (updates on save, like hot reload)
    const [liveTitle, setLiveTitle] = useState(startTitle);
    const [liveAccent, setLiveAccent] = useState(accentColor);
    const [selected, setSelected] = useState<"" | "title" | "accent">("");
    const [typing, setTyping] = useState<"" | "title" | "accent">("");
    const [phase, setPhase] = useState<"ready" | "editing" | "saved">("ready");
    const [saveCount, setSaveCount] = useState(0);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setCodeAccent(accentColor);
        setLiveAccent(accentColor);
    }, [accentColor]);

    const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
    const later = useCallback((fn: () => void, ms: number) => {
        timers.current.push(setTimeout(fn, ms));
        if (timers.current.length > 40) timers.current = timers.current.slice(-20);
    }, []);
    useEffect(() => () => timers.current.forEach(clearTimeout), []);

    const editIndex = useRef(0);
    const codeRef = useRef({ title: startTitle, accent: accentColor });
    const next = useCallback(() => {
        if (!edits.length) return;
        const { prop, value } = edits[editIndex.current % edits.length];
        editIndex.current += 1;
        const set = prop === "title" ? setCodeTitle : setCodeAccent;
        setSelected(prop);
        setTyping(prop);
        later(() => {
            setSelected("");
            setPhase("editing");
            set("");
            let i = 0;
            const tick = () => {
                i += 1;
                const v = value.slice(0, i);
                set(v);
                codeRef.current = { ...codeRef.current, [prop]: v };
                if (i < value.length) return later(tick, 55 + Math.random() * 45);
                later(() => {
                    setTyping("");
                    setPhase("saved");
                    setLiveTitle(codeRef.current.title);
                    if (isHex(codeRef.current.accent)) setLiveAccent(codeRef.current.accent);
                    setSaveCount((c) => c + 1);
                    later(next, editDelay);
                }, 380);
            };
            later(tick, 200);
        }, 650);
    }, [edits, editDelay, later]);

    useEffect(() => {
        if (reduced) return;
        later(next, 2200);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [reduced]);

    const copy = () => {
        navigator.clipboard?.writeText(command).catch(() => { });
        setCopied(true);
        later(() => setCopied(false), 1600);
    };

    // narrow stage: the preview drops under the editor instead of covering it 
    const scrollRef = useRef<HTMLDivElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const [compact, setCompact] = useState(false);
    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;
        const fit = () => setCompact(el.offsetWidth < 560);
        fit();
        const ro = new ResizeObserver(fit);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    // motion 
    const item: Variants = {
        hidden: animate ? { opacity: 0, y: 12, filter: "blur(4px)" } : { opacity: 1 },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease } },
    };
    const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

    const line = typing === "accent" || selected === "accent" ? 8 : 6;
    const col = line === 6 ? 15 + codeTitle.length : 16 + codeAccent.length;
    const vars = { ["--cl-accent" as string]: accentColor, ["--cl-live" as string]: liveAccent } as CSSProperties;

    // Syntax colors
    const kw = "text-violet-600 dark:text-violet-300";
    const fn = "text-blue-600 dark:text-blue-300";
    const str = "text-green-700 dark:text-green-300";
    const tag = "text-cyan-600 dark:text-cyan-300";
    const attr = "text-amber-700 dark:text-amber-300";
    const num = "text-orange-700 dark:text-orange-300";
    const caret = <span className="inline-block h-4 w-0.5 align-[-3px] bg-neutral-950 dark:bg-zinc-100" style={{ animation: `cl-blink-${uid} 1s steps(1) infinite` }} />;
    const sel = "rounded-[3px] bg-blue-600/20 dark:bg-blue-400/30";

    const codeLines: ReactNode[] = [
        <>
            <span className={kw}>import</span> {"{ "}
            <span className={fn}>{componentName}</span>
            {" }"} <span className={kw}>from</span> <span className={str}>&quot;{importPath}&quot;</span>
        </>,
        "\u00a0",
        <>
            <span className={kw}>export default function</span> <span className={fn}>Hero</span>() {"{"}
        </>,
        <>
            {"  "}
            <span className={kw}>return</span> (
        </>,
        <>
            {"    <"}
            <span className={tag}>{componentName}</span>
        </>,
        <>
            {"      "}
            <span className={attr}>title</span>=<span className={str}>&quot;<span className={selected === "title" ? sel : ""}>{codeTitle}</span>{typing === "title" && phase === "editing" && caret}&quot;</span>
        </>,
        <>
            {"      "}
            <span className={attr}>subtitle</span>=<span className={str}>&quot;{subtitle}&quot;</span>
        </>,
        <>
            {"      "}
            <span className={attr}>accent</span>=
            <span className={str}>
                &quot;
                <span className="mx-[5px] ml-px inline-block h-[11px] w-[11px] rounded-[3px] border border-black/25 align-[-1px] dark:border-white/30" style={{ background: isHex(codeAccent) ? codeAccent : "transparent" }} />
                <span className={selected === "accent" ? sel : ""}>{codeAccent}</span>
                {typing === "accent" && phase === "editing" && caret}&quot;
            </span>
        </>,
        <>
            {"      "}
            <span className={attr}>speed</span>={"{"}
            <span className={num}>1.2</span>
            {"}"}
        </>,
        "    />",
        "  )",
        "}",
    ];

    const chrome = "rounded-2xl p-px [background:linear-gradient(180deg,rgba(0,0,0,0.14),rgba(0,0,0,0.07)_50%)] dark:[background:linear-gradient(180deg,rgba(255,255,255,0.2),rgba(255,255,255,0.06)_50%)]";
    const dot = "h-2.5 w-2.5 rounded-full bg-black/[0.12] dark:bg-white/[0.14]";
    const check = (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--cl-accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
    );

    return (
        <div className={`bg-[#fafafa] dark:bg-[#050506] overflow-hidden transition-colors duration-300 ${className}`} style={vars}>
            <style>{`
                @keyframes cl-blink-${uid} { 50% { opacity: 0 } }
                @keyframes cl-beam-${uid} { to { stroke-dashoffset: -1 } }
                @keyframes cl-ping-${uid} { 0% { transform: scale(1); opacity: .7 } 100% { transform: scale(2.8); opacity: 0 } }
                @media (prefers-reduced-motion: reduce) { .cl-${uid} * { animation: none !important } }
            `}</style>

            <div ref={scrollRef} className={scrollX ? "w-full overflow-x-auto flex" : "w-full"}>
                <section
                    className={`cl-${uid} relative isolate flex items-center overflow-hidden mx-auto ${scrollX ? "shrink-0" : "w-full"} text-neutral-950 dark:text-zinc-100`}
                    style={{ ...(scrollX ? { width } : {}), minHeight: height }}
                >
                    {/* Grid and glow behind the editor; the glow follows the preview's accent */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.045)_1px,transparent_1px)] [background-size:64px_64px] dark:bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)]"
                        style={{ maskImage: "radial-gradient(ellipse 55% 65% at 68% 50%, #000, transparent 78%)", WebkitMaskImage: "radial-gradient(ellipse 55% 65% at 68% 50%, #000, transparent 78%)" }}
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-[4%] top-1/2 -mt-[280px] h-[560px] w-[760px] rounded-full opacity-75 transition-[background] duration-700 dark:opacity-100"
                        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--cl-live) 16%, transparent), transparent)" }}
                    />

                    <div className="relative mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-14 px-6 py-16 sm:px-10">
                        {/* Copy */}
                        <motion.div className="flex min-w-0 max-w-[520px] flex-[1_1_420px] flex-col" variants={group} initial="hidden" animate="show">
                            {command && (
                                <motion.div
                                    variants={item}
                                    className="inline-flex h-9 items-center gap-2.5 self-start rounded-[10px] border border-black/10 bg-white/80 pl-3.5 pr-1 font-mono text-[12.5px] font-medium text-neutral-600 dark:border-white/[0.12] dark:bg-white/[0.03] dark:text-zinc-400"
                                >
                                    <span className="text-[var(--cl-accent)]">$</span>
                                    <span>{command}</span>
                                    <button
                                        type="button"
                                        onClick={copy}
                                        aria-label="Copy install command"
                                        className="inline-flex h-7 items-center gap-1.5 rounded-[7px] px-[9px] text-[11.5px] text-neutral-400 transition-colors hover:bg-black/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-[var(--cl-accent)] dark:text-zinc-500 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
                                    >
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <rect x="9" y="9" width="12" height="12" rx="2" />
                                            <path d="M5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1" />
                                        </svg>
                                        {copied ? "Copied" : "Copy"}
                                    </button>
                                </motion.div>
                            )}

                            <h1 className="mt-[26px] text-[clamp(38px,4.4vw,54px)] font-semibold leading-[1.04] tracking-[-0.05em]">
                                <motion.span variants={item} className="block">
                                    {title}
                                </motion.span>
                                <motion.span variants={item} className="block text-neutral-400 dark:text-zinc-500">
                                    {titleMuted}
                                </motion.span>
                            </h1>

                            {description && (
                                <motion.p variants={item} className="mt-5 text-[17px] leading-relaxed text-neutral-600 dark:text-zinc-400 [text-wrap:pretty]">
                                    {description}
                                </motion.p>
                            )}

                            {(primaryAction || secondaryAction) && (
                                <motion.div variants={item} className="mt-[30px] flex flex-wrap gap-2.5">
                                    {primaryAction && <ActionLink action={primaryAction} primary />}
                                    {secondaryAction && <ActionLink action={secondaryAction} />}
                                </motion.div>
                            )}

                            {features.length > 0 && (
                                <motion.div variants={item} className="mt-[34px] flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-neutral-600 dark:text-zinc-400">
                                    {features.map((f) => (
                                        <span key={f} className="inline-flex items-center gap-[7px]">
                                            {check}
                                            {f}
                                        </span>
                                    ))}
                                </motion.div>
                            )}
                        </motion.div>

                        {/* Editor + preview */}
                        <motion.div
                            ref={stageRef}
                            aria-hidden="true"
                            className={`relative min-w-0 flex-[1_1_500px] ${compact ? "" : "pb-24"}`}
                            initial={animate ? { opacity: 0, y: 12, filter: "blur(4px)" } : false}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 1, delay: 0.3, ease }}
                        >
                            <div className={`${chrome} shadow-[0_40px_100px_-40px_rgba(24,24,27,0.3)] dark:shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]`}>
                                <div className="overflow-hidden rounded-[15px] bg-white dark:bg-[#0b0b0d]">
                                    {/* Tabs */}
                                    <div className="flex h-[42px] items-center gap-4 border-b border-black/[0.07] px-3.5 dark:border-white/[0.07]">
                                        <span className="flex gap-1.5">
                                            <span className={dot} />
                                            <span className={dot} />
                                            <span className={dot} />
                                        </span>
                                        <span className="flex h-[42px] items-stretch font-mono text-xs font-medium">
                                            <span className="inline-flex items-center gap-[7px] border-b-[1.5px] border-[var(--cl-accent)] bg-black/[0.02] px-3 dark:bg-white/[0.03]">
                                                <span className="text-blue-500 dark:text-blue-400">TS</span>
                                                {fileName}
                                                {phase === "editing" && <span className="h-1.5 w-1.5 rounded-full bg-neutral-500 dark:bg-zinc-400" />}
                                            </span>
                                            {secondFileName && (
                                                <span className="inline-flex items-center gap-[7px] px-3 text-neutral-400 dark:text-zinc-500">
                                                    <span className="text-blue-500/60 dark:text-blue-400/60">TS</span>
                                                    {secondFileName}
                                                </span>
                                            )}
                                        </span>
                                        <span className="ml-auto font-mono text-[11px] font-medium text-neutral-400 dark:text-zinc-500">{filePath}</span>
                                    </div>

                                    {/* Code */}
                                    <div className="grid grid-cols-[44px_minmax(0,1fr)] py-3 pb-3.5 font-mono text-[13px] leading-6">
                                        <div className="pr-1 text-right text-neutral-300 dark:text-zinc-600">
                                            {codeLines.map((_, i) => (
                                                <div key={i}>{i + 1}</div>
                                            ))}
                                        </div>
                                        <div className="overflow-hidden whitespace-pre text-neutral-700 dark:text-zinc-400">
                                            {codeLines.map((l, i) => (
                                                <div
                                                    key={i}
                                                    className={`mr-3 rounded-[5px] pl-2.5 transition-colors duration-300 ${typing && i + 1 === line ? "bg-black/[0.035] dark:bg-white/[0.04]" : ""}`}
                                                >
                                                    {l}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Status bar */}
                                    <div className="flex h-[30px] items-center gap-3.5 border-t border-black/[0.07] px-3.5 font-mono text-[11px] font-medium text-neutral-400 dark:border-white/[0.07] dark:text-zinc-500">
                                        <span className={`inline-flex items-center gap-1.5 ${phase === "saved" ? "text-emerald-600 dark:text-emerald-400" : ""}`}>
                                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                            {phase === "saved" ? "Saved · reloaded in 38 ms" : phase === "editing" ? "Editing" : "Ready"}
                                        </span>
                                        <span>
                                            Ln {line}, Col {col}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Preview window */}
                            <div className={`${compact ? "relative ml-auto mt-4 w-full max-w-[330px]" : "absolute -right-[18px] bottom-0 w-[330px]"} ${chrome} rounded-[14px] shadow-[0_30px_70px_-20px_rgba(24,24,27,0.3)] dark:shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)]`}>
                                <div className="overflow-hidden rounded-[13px] bg-white dark:bg-[#0e0e11]">
                                    <div className="flex h-[34px] items-center gap-2 border-b border-black/[0.07] px-2.5 dark:border-white/[0.07]">
                                        <span className="flex gap-[5px]">
                                            <span className="h-2 w-2 rounded-full bg-black/[0.12] dark:bg-white/[0.14]" />
                                            <span className="h-2 w-2 rounded-full bg-black/[0.12] dark:bg-white/[0.14]" />
                                            <span className="h-2 w-2 rounded-full bg-black/[0.12] dark:bg-white/[0.14]" />
                                        </span>
                                        <span className="inline-flex h-[22px] flex-1 items-center justify-center gap-1.5 rounded-md bg-black/[0.045] font-mono text-[11px] font-medium text-neutral-400 dark:bg-white/[0.06] dark:text-zinc-500">
                                            <span className="relative h-1.5 w-1.5">
                                                <span className="absolute inset-0 rounded-full bg-emerald-500" />
                                                <span className="absolute inset-0 rounded-full bg-emerald-500" style={{ animation: `cl-ping-${uid} 2.2s cubic-bezier(0,0,.2,1) infinite` }} />
                                            </span>
                                            {previewUrl}
                                        </span>
                                    </div>
                                    <div className="bg-[radial-gradient(rgba(0,0,0,0.07)_1px,transparent_1.2px)] [background-size:14px_14px] p-[22px] dark:bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1.2px)]">
                                        <motion.div
                                            key={saveCount}
                                            className="relative rounded-[14px] bg-white px-5 pb-5 pt-[22px] text-center dark:bg-[#121215]"
                                            initial={saveCount && !reduced ? { boxShadow: "0 0 0 0 color-mix(in srgb, var(--cl-live) 45%, transparent)" } : false}
                                            animate={{ boxShadow: "0 0 0 14px color-mix(in srgb, var(--cl-live) 0%, transparent)" }}
                                            transition={{ duration: 0.9, ease: "easeOut" }}
                                        >
                                            {/* Beam running around the card border */}
                                            <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
                                                <rect x="0" y="0" width="100%" height="100%" rx="14" fill="none" className="stroke-black/10 dark:stroke-white/[0.12]" />
                                                <rect
                                                    x="0"
                                                    y="0"
                                                    width="100%"
                                                    height="100%"
                                                    rx="14"
                                                    fill="none"
                                                    stroke={liveAccent}
                                                    strokeWidth="1.5"
                                                    pathLength={1}
                                                    strokeDasharray=".22 .78"
                                                    strokeLinecap="round"
                                                    style={{ filter: `drop-shadow(0 0 6px ${liveAccent})`, animation: `cl-beam-${uid} 3.2s linear infinite`, transition: "stroke .5s ease" }}
                                                />
                                            </svg>
                                            <span
                                                className="inline-flex h-[22px] items-center rounded-full px-[9px] font-mono text-[11px] font-medium transition-colors duration-500"
                                                style={{ color: liveAccent, background: `color-mix(in srgb, ${liveAccent} 14%, transparent)` }}
                                            >
                                                {componentName}
                                            </span>
                                            <AnimatePresence mode="wait" initial={false}>
                                                <motion.div
                                                    key={liveTitle}
                                                    className="mt-3 text-2xl font-semibold tracking-[-0.035em]"
                                                    initial={reduced ? false : { opacity: 0, y: 6, filter: "blur(4px)" }}
                                                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                                    exit={{ opacity: 0, filter: "blur(4px)", transition: { duration: 0.15 } }}
                                                    transition={{ duration: 0.6, ease }}
                                                >
                                                    {liveTitle}
                                                </motion.div>
                                            </AnimatePresence>
                                            <div className="mt-1.5 text-[13px] text-neutral-400 dark:text-zinc-500">{subtitle}</div>
                                            <span
                                                className="mt-4 inline-flex h-8 items-center rounded-[9px] px-3.5 text-[12.5px] font-semibold text-white transition-[background-color,box-shadow] duration-500"
                                                style={{ background: liveAccent, boxShadow: `inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 20px -8px ${liveAccent}` }}
                                            >
                                                {previewButton}
                                            </span>
                                        </motion.div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
        </div>
    );
}

function ActionLink({ action, primary }: { action: CodeToLifeAction; primary?: boolean }) {
    const base =
        "group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-xl text-[14.5px] [transition-property:translate,transform,background-color,color,border-color] duration-300 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cl-accent)]";
    const look = primary
        ? "bg-neutral-950 pl-5 pr-[18px] font-semibold text-white dark:bg-zinc-100 dark:text-neutral-950"
        : "border border-black/10 px-[18px] font-medium hover:border-black/25 dark:border-white/[0.12] dark:hover:border-white/25";
    const style = primary ? { boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35), 0 10px 30px -12px color-mix(in srgb, var(--cl-accent) 45%, transparent)" } : undefined;
    const isGitHub = /github\.com/.test(action.href);
    const inner = (
        <>
            {primary && (
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.5)_50%,transparent_65%)] transition-transform duration-700 group-hover:translate-x-[120%]" />
            )}
            {!primary && isGitHub && (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5a11.5 11.5 0 00-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 015.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0012 .5z" />
                </svg>
            )}
            {action.label}
            {primary && (
                <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-[3px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            )}
        </>
    );
    return action.external ? (
        <a href={action.href} target="_blank" rel="noopener noreferrer" className={`${base} ${look}`} style={style}>
            {inner}
        </a>
    ) : (
        <HoverPrefetchLink href={action.href} className={`${base} ${look}`} style={style}>
            {inner}
        </HoverPrefetchLink>
    );
}