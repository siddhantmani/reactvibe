"use client";

import { CSSProperties, FormEvent, KeyboardEvent, useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, Variants } from "framer-motion";


// Types and default data
export interface PromptForgeExample {
    text: string; // what gets typed into the box
    file: string; // file name shown while "writing", e.g. "PricingPage.tsx"
    lines: number; // line count shown when ready
}

export interface PromptForgeSuggestion extends PromptForgeExample {
    label: string; // chip text
    icon: string; // SVG path "d" drawn in a 24×24 box
}

export const defaultForgeExamples: PromptForgeExample[] = [
    { text: "A pricing page with a yearly toggle and a glowing Pro card", file: "PricingPage.tsx", lines: 142 },
    { text: "An onboarding checklist that celebrates each finished step", file: "Onboarding.tsx", lines: 118 },
    { text: "A 404 page where the numbers drift like constellations", file: "LostInSpace.tsx", lines: 96 },
];

export const defaultForgeSuggestions: PromptForgeSuggestion[] = [
    { label: "Login screen", icon: "M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3", text: "A login screen with magic link and a soft gradient backdrop", file: "Login.tsx", lines: 104 },
    { label: "Analytics dashboard", icon: "M4 20V10M10 20V4M16 20v-7M22 20H2", text: "An analytics dashboard with animated KPI cards and a live chart", file: "Dashboard.tsx", lines: 186 },
    { label: "Pricing table", icon: "M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0L3 13V3h10l7.6 7.6a2 2 0 010 2.8zM7.5 7.5h.01", text: "A pricing table with three tiers and a monthly to yearly switch", file: "Pricing.tsx", lines: 131 },
    { label: "Waitlist page", icon: "M4 6h16v12H4zM4 7l8 6 8-6", text: "A waitlist page with a countdown and a confetti thank you", file: "Waitlist.tsx", lines: 112 },
];

export const defaultForgeSteps: string[] = ["Layout", "Motion", "Dark mode"];

export interface PromptForgeProps {
    badge?: string;
    title?: string;
    titleAccent?: string;
    titleEnd?: string;
    description?: string;
    placeholder?: string;
    tip?: string;
    modelName?: string;
    modelDetail?: string;
    stackLabel?: string;
    examples?: PromptForgeExample[];
    suggestions?: PromptForgeSuggestion[];
    steps?: string[];
    previewLabel?: string;
    previewHref?: string;
    autoDemo?: boolean;
    simulate?: boolean;
    onSubmit?: (prompt: string) => void;
    accentColor?: string;
    scrollX?: boolean;
    width?: number;
    height?: number;
    animateIn?: boolean;
    className?: string;
}

type Phase = "idle" | "gen" | "done";

// Builds a file name from the prompt, e.g. "A pricing page with..." → "PricingPage.tsx"
const fileFrom = (t: string) =>
    ((t.match(/[A-Za-z]+/g) || []).slice(1, 3).map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join("") || "Component") + ".tsx";


// Component
export default function PromptForge({
    badge = "Vibe 2 now writes motion, too",
    title = "What will you",
    titleAccent = "build",
    titleEnd = "today?",
    description = "Describe it in a sentence. Get a working, animated React component back in seconds.",
    placeholder = "Describe a component, a page or a whole flow",
    tip = "Tip: name the colors, the motion and the layout you want.",
    modelName = "Vibe 2",
    modelDetail = "Fast",
    stackLabel = "React · Tailwind · Motion",
    examples = defaultForgeExamples,
    suggestions = defaultForgeSuggestions,
    steps = defaultForgeSteps,
    previewLabel = "Open preview",
    previewHref = "#",
    autoDemo = true,
    simulate = true,
    onSubmit,
    accentColor = "#8b5cf6",
    scrollX = true,
    width = 1280,
    height = 760,
    animateIn = true,
    className = "",
}: PromptForgeProps) {
    const uid = useId().replace(/:/g, "");
    const reduceMotion = useReducedMotion();
    const reduced = !!reduceMotion;
    const animate = animateIn && !reduced;
    const ease = [0.22, 1, 0.36, 1] as const;

    // state 
    const [text, setText] = useState("");
    const [phase, setPhase] = useState<Phase>("idle");
    const [demo, setDemo] = useState(true); // while true, the box types by itself
    const [file, setFile] = useState("");
    const [lines, setLines] = useState(0);
    const [step, setStep] = useState(0);

    const textRef = useRef("");
    textRef.current = text;
    const demoRef = useRef(true);
    demoRef.current = demo;
    const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
    const later = useCallback((fn: () => void, ms: number) => {
        timers.current.push(setTimeout(fn, ms));
    }, []);
    const clear = useCallback(() => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
    }, []);
    useEffect(() => clear, [clear]);

    // typing helpers 
    const typeOut = useCallback(
        (full: string, done: () => void) => {
            let i = full.indexOf(textRef.current) === 0 ? textRef.current.length : 0;
            if (!i) setText("");
            const tick = () => {
                i += 1;
                setText(full.slice(0, i));
                if (i < full.length) later(tick, (full[i - 1] === " " ? 70 : 28) + Math.random() * 38);
                else done();
            };
            later(tick, 120);
        },
        [later]
    );
    const erase = useCallback(
        (done: () => void) => {
            const tick = () => {
                const t = textRef.current;
                if (!t.length) return done();
                const next = t.slice(0, Math.max(0, t.length - 3));
                textRef.current = next;
                setText(next);
                later(tick, 16);
            };
            tick();
        },
        [later]
    );
    const generate = useCallback(
        (f: string, n: number, after?: () => void) => {
            setPhase("gen");
            setFile(f);
            setLines(n);
            setStep(0);
            steps.forEach((_, k) => later(() => setStep(k + 1), 520 * (k + 1)));
            later(() => {
                setPhase("done");
                after?.();
            }, 520 * steps.length + 540);
        },
        [later, steps]
    );

    // the self-typing demo 
    const exampleIndex = useRef(0);
    const runDemo = useCallback(() => {
        if (!demoRef.current || !examples.length) return;
        const ex = examples[exampleIndex.current % examples.length];
        exampleIndex.current += 1;
        typeOut(ex.text, () =>
            later(() => {
                if (!demoRef.current) return;
                generate(ex.file, ex.lines, () =>
                    later(() => {
                        if (!demoRef.current) return;
                        setPhase("idle");
                        erase(() => later(runDemo, 500));
                    }, 2400)
                );
            }, 650)
        );
    }, [examples, typeOut, generate, erase, later]);

    useEffect(() => {
        if (!autoDemo || !examples.length) {
            setDemo(false);
            return;
        }
        if (reduced) {
            setText(examples[0].text);
            return;
        }
        later(runDemo, 1300);
        return clear;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [autoDemo, reduced]);

    // The moment someone clicks or types, the demo stops and the box is theirs
    const takeOver = () => {
        if (!demoRef.current) return;
        clear();
        demoRef.current = false;
        setDemo(false);
        if (phase === "gen") setPhase("idle");
    };

    const send = (value: string) => {
        const t = value.trim();
        if (!t || phase === "gen") return;
        clear();
        onSubmit?.(t);
        if (simulate) generate(fileFrom(t), 80 + ((t.length * 7) % 90));
    };

    const pick = (s: PromptForgeSuggestion) => {
        clear();
        demoRef.current = true;
        setDemo(true);
        setPhase("idle");
        if (reduced) {
            setText(s.text);
            setDemo(false);
            return;
        }
        erase(() =>
            typeOut(s.text, () =>
                later(() => {
                    onSubmit?.(s.text);
                    if (simulate) generate(s.file, s.lines, () => setDemo(false));
                    else setDemo(false);
                }, 450)
            )
        );
    };

    // sideways scroll 
    const scrollRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = scrollRef.current;
        if (el && scrollX && el.scrollWidth > el.clientWidth + 1) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    }, [scrollX, width]);

    // motion 
    const item: Variants = {
        hidden: animate ? { opacity: 0, y: 12, filter: "blur(4px)" } : { opacity: 1 },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease } },
    };
    const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
    const status = {
        initial: reduced ? false : { opacity: 0, y: 4, filter: "blur(4px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: { opacity: 0, transition: { duration: 0.15 } },
        transition: { duration: 0.5, ease },
    };

    const has = text.trim().length > 0;
    const gen = phase === "gen";
    const done = phase === "done";
    const lit = has || gen || done;

    const vars = {
        ["--pf-accent" as string]: accentColor,
        ["--pf-accent-hi" as string]: `color-mix(in srgb, ${accentColor} 50%, white)`,
        // A second hue next to the accent, for the gradient word and the aurora
        ["--pf-accent-2" as string]: `color-mix(in oklch shorter hue, ${accentColor} 55%, #ec4899)`,
    } as CSSProperties;

    const typeFont = "text-[17px] leading-7 tracking-[-0.005em]";
    const startWords = title.split(" ").filter(Boolean);

    return (
        <div className={`bg-[#fafafa] dark:bg-[#050506] overflow-hidden transition-colors duration-300 ${className}`} style={vars}>
            <style>{`
                @keyframes pf-spin-${uid} { to { transform: rotate(360deg) } }
                @keyframes pf-blink-${uid} { 50% { opacity: 0 } }
                @keyframes pf-drift-${uid} { 0% { transform: translate(-40px,10px) scale(1) } 100% { transform: translate(50px,-20px) scale(1.12) } }
                @keyframes pf-shim-${uid} { 0% { transform: translateX(-100%) } 100% { transform: translateX(250%) } }
                @keyframes pf-hue-${uid} { from { background-position: 0% 50% } to { background-position: 100% 50% } }
                .pf-${uid} .pf-box:focus-within { box-shadow: 0 0 0 4px color-mix(in srgb, var(--pf-accent) 16%, transparent), 0 30px 80px -30px color-mix(in srgb, var(--pf-accent) 45%, transparent) }
                @media (prefers-reduced-motion: reduce) { .pf-${uid} * { animation: none !important } }
            `}</style>

            <div ref={scrollRef} className={scrollX ? "w-full overflow-x-auto flex" : "w-full"}>
                <section
                    className={`pf-${uid} relative isolate flex items-center justify-center overflow-hidden mx-auto px-6 py-[72px] ${scrollX ? "shrink-0" : "w-full"} text-neutral-950 dark:text-zinc-100`}
                    style={{ ...(scrollX ? { width } : {}), minHeight: height }}
                >
                    {/* Dot grid */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.08)_1px,transparent_1.2px)] [background-size:24px_24px] dark:bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1.2px)]"
                        style={{ maskImage: "radial-gradient(ellipse 55% 60% at 50% 55%, #000, transparent 80%)", WebkitMaskImage: "radial-gradient(ellipse 55% 60% at 50% 55%, #000, transparent 80%)" }}
                    />
                    {/* Aurora */}
                    <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[56%] h-0 w-0">
                        <div
                            className="absolute left-[-520px] top-[-220px] h-[420px] w-[620px] rounded-full blur-[20px] opacity-70 dark:opacity-100"
                            style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--pf-accent) 34%, transparent), transparent)", animation: `pf-drift-${uid} 16s ease-in-out infinite alternate` }}
                        />
                        <div
                            className="absolute left-[-60px] top-[-160px] h-[400px] w-[580px] rounded-full blur-[20px] opacity-70 dark:opacity-100"
                            style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--pf-accent-2) 22%, transparent), transparent)", animation: `pf-drift-${uid} 16s ease-in-out -8s infinite alternate-reverse` }}
                        />
                    </div>

                    <motion.div className="relative flex w-full max-w-[740px] flex-col items-center text-center" variants={group} initial="hidden" animate="show">
                        {badge && (
                            <motion.span
                                variants={item}
                                className="inline-flex h-[30px] items-center gap-2 rounded-full border border-black/10 bg-white/75 px-3 text-[13px] text-neutral-600 dark:border-white/[0.12] dark:bg-white/[0.03] dark:text-zinc-400"
                            >
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="var(--pf-accent)" aria-hidden="true">
                                    <path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z" />
                                </svg>
                                {badge}
                            </motion.span>
                        )}

                        <h1 className="mt-[22px] text-[clamp(40px,6vw,68px)] font-semibold leading-[1.02] tracking-[-0.05em]">
                            <motion.span variants={group}>
                                {startWords.map((w, i) => (
                                    <motion.span key={i} variants={item} className="inline-block">
                                        {w}
                                        {i < startWords.length - 1 ? "\u00a0" : ""}
                                    </motion.span>
                                ))}
                            </motion.span>
                            <br />
                            <motion.span variants={group}>
                                {titleAccent && (
                                    <motion.span
                                        variants={item}
                                        className="-mb-[0.1em] inline-block bg-clip-text pb-[0.1em] text-transparent"
                                        style={{
                                            backgroundImage: "linear-gradient(90deg, var(--pf-accent-hi), var(--pf-accent), var(--pf-accent-2), var(--pf-accent-hi))",
                                            backgroundSize: "300% 100%",
                                            animation: `pf-hue-${uid} 6s ease-in-out infinite alternate`,
                                        }}
                                    >
                                        {titleAccent}
                                    </motion.span>
                                )}
                                {titleEnd && (
                                    <motion.span variants={item} className="inline-block">
                                        {"\u00a0"}
                                        {titleEnd}
                                    </motion.span>
                                )}
                            </motion.span>
                        </h1>

                        {description && (
                            <motion.p variants={item} className="mt-[18px] max-w-[30rem] text-[17px] leading-relaxed text-neutral-600 dark:text-zinc-400">
                                {description}
                            </motion.p>
                        )}

                        {/* Prompt box */}
                        <motion.form
                            variants={item}
                            onSubmit={(e: FormEvent) => {
                                e.preventDefault();
                                takeOver();
                                send(textRef.current);
                            }}
                            className="pf-box relative mt-[34px] w-full overflow-hidden rounded-[22px] p-px text-left shadow-[0_30px_80px_-34px_rgba(24,24,27,0.25)] transition-shadow duration-500 dark:shadow-[0_30px_80px_-34px_rgba(0,0,0,0.9)]"
                        >
                            {/* Light running around the border; faster while generating */}
                            <span aria-hidden="true" className="absolute inset-0 bg-black/[0.07] dark:bg-white/[0.08]" />
                            <span
                                aria-hidden="true"
                                className={`absolute left-1/2 top-1/2 -ml-[500px] -mt-[500px] h-[1000px] w-[1000px] transition-opacity duration-500 ${gen ? "opacity-100" : "opacity-75"}`}
                                style={{
                                    background: "conic-gradient(from 0deg, transparent 0deg, transparent 200deg, var(--pf-accent) 290deg, var(--pf-accent-hi) 340deg, transparent 360deg)",
                                    animation: `pf-spin-${uid} ${gen ? 1.4 : 6}s linear infinite`,
                                }}
                            />

                            <div className="relative overflow-hidden rounded-[21px] bg-white/[0.94] shadow-[inset_0_1px_0_#fff] backdrop-blur-xl dark:bg-[#0e0e11]/[0.92] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                                <label className="relative block px-5 pb-1.5 pt-[18px]">
                                    <span className="sr-only">Describe what you want to build</span>
                                    <textarea
                                        rows={2}
                                        value={text}
                                        placeholder={placeholder}
                                        spellCheck={false}
                                        onFocus={takeOver}
                                        onChange={(e) => {
                                            takeOver();
                                            setText(e.target.value);
                                            if (phase === "done") setPhase("idle");
                                        }}
                                        onKeyDown={(e: KeyboardEvent<HTMLTextAreaElement>) => {
                                            if (e.key === "Enter" && !e.shiftKey) {
                                                e.preventDefault();
                                                send(textRef.current);
                                            }
                                        }}
                                        className={`block h-14 w-full resize-none border-0 bg-transparent p-0 outline-none placeholder:text-neutral-400 dark:placeholder:text-zinc-500 ${typeFont} ${demo ? "text-transparent" : "text-neutral-950 dark:text-zinc-100"} caret-[var(--pf-accent)]`}
                                    />
                                    {/* While the demo types, this copy shows the text with a blinking caret */}
                                    {demo && (
                                        <span aria-hidden="true" className={`pointer-events-none absolute left-5 right-5 top-[18px] whitespace-pre-wrap break-words ${typeFont}`}>
                                            {text}
                                            <span
                                                className="ml-px inline-block h-5 w-0.5 rounded-[1px] bg-[var(--pf-accent)] align-[-4px]"
                                                style={{ animation: `pf-blink-${uid} 1s steps(1) infinite` }}
                                            />
                                        </span>
                                    )}
                                </label>

                                {/* Toolbar */}
                                <div className="flex items-center gap-1.5 px-3 pb-3 pt-2">
                                    <button
                                        type="button"
                                        aria-label="Attach a file"
                                        className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[10px] border border-black/10 text-neutral-600 transition-colors hover:bg-black/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-[var(--pf-accent)] dark:border-white/[0.12] dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-zinc-100"
                                    >
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="M21 12l-8.5 8.5a5 5 0 01-7-7L14 5a3.3 3.3 0 014.7 4.7l-8.5 8.5a1.7 1.7 0 01-2.4-2.4L15 8.6" />
                                        </svg>
                                    </button>
                                    {modelName && (
                                        <button
                                            type="button"
                                            className="inline-flex h-[34px] items-center gap-[7px] rounded-[10px] border border-black/10 pl-[9px] pr-2.5 text-[13px] font-medium text-neutral-600 transition-colors hover:bg-black/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-[var(--pf-accent)] dark:border-white/[0.12] dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-zinc-100"
                                        >
                                            <span className="h-4 w-4 rounded-[5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]" style={{ background: "linear-gradient(135deg, var(--pf-accent-hi), var(--pf-accent))" }} />
                                            {modelName}
                                            {modelDetail && <span className="text-neutral-400 dark:text-zinc-500">· {modelDetail}</span>}
                                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M6 9l6 6 6-6" />
                                            </svg>
                                        </button>
                                    )}
                                    {stackLabel && (
                                        <span className="hidden h-[26px] items-center rounded-[7px] bg-black/[0.045] px-[9px] font-mono text-[11.5px] font-medium text-neutral-600 sm:inline-flex dark:bg-white/[0.07] dark:text-zinc-400">
                                            {stackLabel}
                                        </span>
                                    )}
                                    <span className="ml-auto hidden font-mono text-[11.5px] font-medium text-neutral-400 sm:inline dark:text-zinc-500">⏎ to send</span>
                                    <button
                                        type="submit"
                                        aria-label={gen ? "Generating" : "Generate"}
                                        disabled={!has || gen}
                                        className={`ml-auto inline-flex h-[38px] w-[38px] items-center justify-center rounded-xl transition-[background-color,color,box-shadow,transform] duration-300 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pf-accent)] sm:ml-0 ${lit ? "bg-[var(--pf-accent)] text-white" : "bg-black/[0.06] text-neutral-400 dark:bg-white/[0.08] dark:text-zinc-600"}`}
                                        style={lit ? { boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 24px -8px color-mix(in srgb, var(--pf-accent) 50%, transparent)" } : undefined}
                                    >
                                        {gen ? (
                                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" style={{ animation: `pf-spin-${uid} .8s linear infinite` }}>
                                                <path d="M12 3a9 9 0 019 9" />
                                                <path d="M21 12a9 9 0 11-9-9" opacity=".25" />
                                            </svg>
                                        ) : done ? (
                                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M5 12.5l4.5 4.5L19 7.5" />
                                            </svg>
                                        ) : (
                                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M12 19V5M5 12l7-7 7 7" />
                                            </svg>
                                        )}
                                    </button>
                                </div>

                                {/* Status strip */}
                                <div
                                    aria-live="polite"
                                    className="relative flex h-[42px] items-center overflow-hidden border-t border-black/[0.07] bg-black/[0.018] px-4 font-mono text-xs font-medium text-neutral-400 dark:border-white/[0.08] dark:bg-white/[0.015] dark:text-zinc-500"
                                >
                                    <AnimatePresence mode="wait" initial={false}>
                                        {phase === "idle" && (
                                            <motion.span key="tip" {...status} className="truncate">
                                                {tip}
                                            </motion.span>
                                        )}
                                        {gen && (
                                            <motion.span key={`gen-${file}`} {...status} className="flex min-w-0 items-center gap-3.5">
                                                <span className="shrink-0 text-neutral-950 dark:text-zinc-100">Writing {file}</span>
                                                {steps.map((s, i) => (
                                                    <span key={s} className={`hidden items-center gap-[5px] sm:inline-flex ${step > i ? "text-neutral-600 dark:text-zinc-400" : ""}`}>
                                                        {step > i ? (
                                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600 dark:text-emerald-400">
                                                                <path d="M5 12.5l4.5 4.5L19 7.5" />
                                                            </svg>
                                                        ) : (
                                                            <span className="h-1.5 w-1.5 rounded-full border-[1.5px] border-current" />
                                                        )}
                                                        {s}
                                                    </span>
                                                ))}
                                            </motion.span>
                                        )}
                                        {done && (
                                            <motion.span key={`done-${file}`} {...status} className="flex w-full min-w-0 items-center gap-2.5">
                                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-emerald-600 dark:text-emerald-400">
                                                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                                                </svg>
                                                <span className="truncate text-neutral-950 dark:text-zinc-100">{file} is ready</span>
                                                <span className="hidden shrink-0 sm:inline">3 files · {lines} lines</span>
                                                {previewLabel && (
                                                    <a href={previewHref} className="ml-auto inline-flex shrink-0 items-center gap-[5px] text-neutral-950 hover:underline dark:text-zinc-100">
                                                        {previewLabel}
                                                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                                        </svg>
                                                    </a>
                                                )}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                    {gen && (
                                        <span className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
                                            <span
                                                className="absolute left-0 top-0 h-px w-[40%]"
                                                style={{ background: "linear-gradient(90deg, transparent, var(--pf-accent), transparent)", animation: `pf-shim-${uid} 1.2s cubic-bezier(.65,0,.35,1) infinite` }}
                                            />
                                        </span>
                                    )}
                                </div>
                            </div>
                        </motion.form>

                        {/* Suggestions */}
                        {suggestions.length > 0 && (
                            <motion.div variants={item} className="mt-[18px] flex flex-wrap justify-center gap-2">
                                {suggestions.map((s) => (
                                    <button
                                        key={s.label}
                                        type="button"
                                        onClick={() => pick(s)}
                                        className="inline-flex h-[34px] items-center gap-2 rounded-full border border-black/10 bg-white/75 pl-[11px] pr-[13px] text-[13px] font-medium text-neutral-600 [transition-property:translate,transform,background-color,color,border-color] duration-300 hover:-translate-y-0.5 hover:border-black/25 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pf-accent)] dark:border-white/[0.12] dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:border-white/25 dark:hover:bg-white/[0.07] dark:hover:text-zinc-100"
                                    >
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d={s.icon} />
                                        </svg>
                                        {s.label}
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </motion.div>
                </section>
            </div>
        </div>
    );
}