"use client";

import { ReactNode, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Types and default values

export interface HowStep {
    title: string;
    description?: string;
    command?: string; // shown in a small terminal box under the description
}

export const defaultSteps: HowStep[] = [
    { title: "Install one thing", description: "Every component runs on Framer Motion and Tailwind CSS.", command: "npm i framer-motion" },
    { title: "Copy the files", description: "Open a component, switch to Source and copy the component and Page.tsx." },
    { title: "Make it yours", description: "Every prop is commented in Page.tsx. Change colors, timing and copy." },
];

export const defaultCode = `import Beam from "./Beam"

export default function Page() {
  return (
    <Beam
      title="Ship it this weekend" // Main heading
      accentColor="#6366f1" // Color of the moving light
      beamSpeed={5} // Seconds for one trip around the border
    />
  )
}`;

export interface HowItWorksProps {
    id?: string;
    label?: string;
    steps?: HowStep[];
    accentColor?: string; // code keywords and the demo's beam

    // Demo panel
    fileName?: string; // shown on the Preview tab
    codeFileName?: string; // shown on the Code tab
    preview?: ReactNode; // what the Preview tab shows (defaults to a small Beam card)
    code?: string; // what the Code tab shows
    defaultTab?: "preview" | "code";
    showCopy?: boolean;

    animate?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;


// Tiny code colouring: comments, strings, keywords and props

const TOKENS = /(\/\/[^\n]*|"[^"]*"|\b(?:import|from|export|default|function|return|const|let)\b|\b\w+(?==))/g;

function CodeLines({ code, accent }: { code: string; accent: string }) {
    const parts = code.split(TOKENS);
    return (
        <>
            {parts.map((p, i) => {
                if (!p) return null;
                if (p.startsWith("//")) return <span key={i} className="text-neutral-400 dark:text-neutral-500">{p}</span>;
                if (p.startsWith('"')) return <span key={i} className="text-emerald-700 dark:text-emerald-300">{p}</span>;
                if (/^(import|from|export|default|function|return|const|let)$/.test(p)) return <span key={i} style={{ color: accent }}>{p}</span>;
                if (i % 2 === 1) return <span key={i} className="text-sky-700 dark:text-sky-300">{p}</span>;
                return <span key={i}>{p}</span>;
            })}
        </>
    );
}

// Default preview: a small card with a beam running round its border   

function DemoBeam({ uid, accent, motionOn }: { uid: string; accent: string; motionOn: boolean }) {
    return (
        <div className="relative w-[min(340px,80%)] overflow-hidden rounded-[18px] p-px">
            <span
                aria-hidden="true"
                // Centred with margins (not translate) so the spin works the same in Tailwind v3 and v4
                className={`beam-${uid} absolute left-1/2 top-1/2 -ml-[100%] -mt-[100%] aspect-square w-[200%]`}
                style={{ animation: motionOn ? `spin-${uid} 4s linear infinite` : undefined }}
            />
            <div className="relative rounded-[17px] bg-white p-7 text-center dark:bg-[#0a0a0a]">
                <div className="text-xl font-bold tracking-[-0.02em] text-neutral-950 dark:text-neutral-50">Ship it this weekend</div>
                <div className="mt-1.5 text-[13px] text-neutral-500 dark:text-neutral-400">It already moves.</div>
                <span className="mt-4 inline-flex h-9 items-center rounded-[9px] bg-neutral-950 px-3.5 text-[13px] font-semibold text-white dark:bg-neutral-50 dark:text-neutral-950">
                    Start building
                </span>
            </div>
            <style>{`
                .beam-${uid} { background: conic-gradient(from 0deg, transparent 0deg, transparent 290deg, ${accent} 345deg, #0a0a0a 360deg); }
                .dark .beam-${uid} { background: conic-gradient(from 0deg, transparent 0deg, transparent 290deg, ${accent} 345deg, #fafafa 360deg); }
            `}</style>
        </div>
    );
}

// Component

export default function HowItWorks({
    id = "how-it-works",
    label = "02 — How it works",
    steps = defaultSteps,
    accentColor = "#6366f1",

    fileName = "Beam",
    codeFileName = "Page.tsx",
    preview,
    code = defaultCode,
    defaultTab = "preview",
    showCopy = true,

    animate = true,
}: HowItWorksProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [tab, setTab] = useState<"preview" | "code">(defaultTab);
    const [copied, setCopied] = useState<"" | "code" | "cmd">("");

    const copy = async (text: string, what: "code" | "cmd") => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(what);
            setTimeout(() => setCopied(""), 1600);
        } catch {
            /* clipboard not available */
        }
    };

    // Each part fades up and sharpens from a soft blur when it scrolls into view
    const fade = (delay: number) =>
        motionOn
            ? {
                initial: { opacity: 0, y: 12, filter: "blur(4px)" },
                whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 0.8, delay, ease: EASE },
            }
            : {};

    // Hairlines draw themselves in from the left
    const draw = (delay: number) =>
        motionOn
            ? {
                initial: { scaleX: 0 },
                whileInView: { scaleX: 1 },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] as const },
            }
            : {};

    // Step numbers rise out of a mask. The mask (parent) watches the viewport, because the
    // number itself starts hidden below the mask and would never count as "in view".
    const riseMask = motionOn ? { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.3 } } : {};
    const rise = (delay: number) =>
        motionOn
            ? {
                variants: {
                    hidden: { y: "110%", filter: "blur(4px)" },
                    show: { y: "0%", filter: "blur(0px)", transition: { duration: 1, delay, ease: EASE } },
                },
            }
            : {};

    const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-500";
    const tabs = [
        { key: "preview" as const, label: "Preview" },
        { key: "code" as const, label: "Code" },
    ];

    return (
        <section id={id} className="grid scroll-mt-24 gap-x-10 gap-y-6 text-neutral-950 md:grid-cols-[220px_minmax(0,1fr)] dark:text-neutral-50">
            <style>{`
                @keyframes spin-${uid} { to { transform: rotate(360deg); } }
                @keyframes blink-${uid} { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
            `}</style>

            <motion.h2 className="m-0 font-mono text-[13px] font-medium text-neutral-500 dark:text-neutral-400" {...fade(0)}>
                {label}
            </motion.h2>

            <div className="flex min-w-0 flex-col gap-8">
                {/* Steps */}
                <ol className="m-0 grid list-none gap-7 p-0 [grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))]">
                    {steps.map((s, i) => (
                        <li key={s.title} className="relative flex flex-col gap-2 pt-[18px]">
                            {/* Line above each step draws in */}
                            <motion.span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-neutral-300 dark:bg-white/15" {...draw(0.08 + i * 0.12)} />

                            {/* Outlined number */}
                            <motion.span aria-hidden="true" className="-mb-[0.1em] inline-block self-start overflow-hidden pb-[0.1em] align-top" {...riseMask}>
                                <motion.span
                                    className="inline-block text-[44px] font-semibold leading-none tracking-[-0.04em]"
                                    style={{ color: "transparent", WebkitTextStroke: "1px #8b8b94" }}
                                    {...rise(0.2 + i * 0.12)}
                                >
                                    {i + 1}
                                </motion.span>
                            </motion.span>

                            <motion.span className="mt-1.5 text-[17px] font-semibold tracking-[-0.015em]" {...fade(0.28 + i * 0.12)}>
                                {s.title}
                            </motion.span>
                            {s.description && (
                                <motion.span className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400" {...fade(0.28 + i * 0.12)}>
                                    {s.description}
                                </motion.span>
                            )}
                            {s.command && (
                                <motion.span
                                    className="mt-1 inline-flex h-[38px] items-center gap-2.5 self-start rounded-[10px] border border-neutral-200 bg-neutral-100 pl-3 pr-[5px] font-mono text-[12.5px] text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-neutral-200"
                                    {...fade(0.32 + i * 0.12)}
                                >
                                    <span className="text-neutral-400 dark:text-neutral-500">$</span>
                                    <span>
                                        {s.command}
                                        <span
                                            aria-hidden="true"
                                            className="ml-1 inline-block h-[13px] w-[7px] translate-y-0.5 bg-neutral-800 dark:bg-neutral-200"
                                            style={{ animation: motionOn ? `blink-${uid} 1s steps(1) infinite` : undefined }}
                                        />
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => copy(s.command!, "cmd")}
                                        aria-label={`Copy ${s.command}`}
                                        className={`inline-flex h-7 items-center rounded-[7px] border border-neutral-200 bg-white px-2.5 font-sans text-[11.5px] font-semibold text-neutral-600 transition-colors hover:text-neutral-950 dark:border-white/10 dark:bg-[#0b0b0b] dark:text-neutral-400 dark:hover:text-neutral-50 ${focusRing}`}
                                    >
                                        {copied === "cmd" ? "Copied" : "Copy"}
                                    </button>
                                </motion.span>
                            )}
                        </li>
                    ))}
                </ol>

                {/* Demo panel */}
                <motion.div className="overflow-hidden rounded-[18px] border border-neutral-200 dark:border-white/10" {...fade(0.42)}>
                    <div className="flex items-center gap-1 border-b border-neutral-200 p-2 dark:border-white/10" role="tablist" aria-label="Demo">
                        {tabs.map((t) => {
                            const on = tab === t.key;
                            return (
                                <button
                                    key={t.key}
                                    type="button"
                                    role="tab"
                                    id={`${uid}-tab-${t.key}`}
                                    aria-selected={on}
                                    aria-controls={`${uid}-panel`}
                                    onClick={() => setTab(t.key)}
                                    className={`relative h-[34px] rounded-lg px-3.5 text-[13px] font-medium transition-colors ${focusRing} ${on ? "text-neutral-950 dark:text-neutral-50" : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
                                        }`}
                                >
                                    {on && (
                                        <motion.span
                                            layoutId={`tab-${uid}`}
                                            className="absolute inset-0 rounded-lg bg-neutral-100 dark:bg-white/[0.07]"
                                            transition={motionOn ? { type: "spring", stiffness: 500, damping: 38 } : { duration: 0 }}
                                        />
                                    )}
                                    <span className="relative">{t.label}</span>
                                </button>
                            );
                        })}
                        <span className="ml-auto hidden pr-2 font-mono text-xs text-neutral-500 sm:inline dark:text-neutral-400">
                            {tab === "code" ? codeFileName : fileName}
                        </span>
                        {showCopy && tab === "code" && (
                            <button
                                type="button"
                                onClick={() => copy(code, "code")}
                                aria-live="polite"
                                className={`h-[34px] rounded-lg border border-neutral-200 px-3 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-white/10 dark:text-neutral-300 dark:hover:bg-white/[0.06] ${focusRing} ml-auto sm:ml-0`}
                            >
                                {copied === "code" ? "Copied" : "Copy"}
                            </button>
                        )}
                    </div>

                    <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`} className="relative h-[300px] overflow-hidden">
                        {/* Tabs swap with a short blur and lift */}
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={tab}
                                className="h-full"
                                {...(motionOn
                                    ? {
                                        initial: { opacity: 0, y: 8, filter: "blur(4px)" },
                                        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                                        exit: { opacity: 0, y: -6, filter: "blur(4px)" },
                                        transition: { duration: 0.28, ease: EASE },
                                    }
                                    : {})}
                            >
                                {tab === "preview" ? (
                                    <div className="flex h-full items-center justify-center bg-[radial-gradient(#e4e4e7_1px,transparent_1.2px)] [background-size:18px_18px] dark:bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1.2px)]">
                                        {preview ?? <DemoBeam uid={uid} accent={accentColor} motionOn={motionOn} />}
                                    </div>
                                ) : (
                                    <pre className="m-0 h-full overflow-auto px-6 py-5 font-mono text-[13px] leading-[1.9] text-neutral-800 dark:text-neutral-200">
                                        <code>
                                            <CodeLines code={code} accent={accentColor} />
                                            <span
                                                aria-hidden="true"
                                                className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-0.5 bg-neutral-800 dark:bg-neutral-200"
                                                style={{ animation: motionOn ? `blink-${uid} 1s steps(1) infinite` : undefined }}
                                            />
                                        </code>
                                    </pre>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}