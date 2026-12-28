"use client";

import { CSSProperties, ReactNode, useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export interface InstallCommand {
    id: string; // tab label, e.g. "npm"
    command: string;
}

// One tab per package manager. Remove all but one to hide the tabs.
export const defaultCommands: InstallCommand[] = [
    { id: "npm", command: "npm install framer-motion" },
    { id: "pnpm", command: "pnpm add framer-motion" },
    { id: "yarn", command: "yarn add framer-motion" },
    { id: "bun", command: "bun add framer-motion" },
];

export const defaultChecks = ["Free and open source", "TypeScript ready", "Light and dark mode"];

const CheckIcon = ({ color }: { color: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path d="M20 6L9 17l-5-5" />
    </svg>
);

export interface InstallProps {
    title?: ReactNode;
    description?: ReactNode;
    accentColor?: string; // prompt, glow, active tab and checks

    // Command
    commands?: InstallCommand[];
    defaultCommand?: string; // id of the tab selected first
    prompt?: string;
    typeSpeed?: number; // ms per character
    copyLabel?: string;
    copiedLabel?: string;
    onCopy?: (command: string) => void;

    // Extras
    checks?: string[];

    // Layout
    maxWidth?: number;
    animate?: boolean;
}

export default function Install({
    title = "Add it in under a minute",
    description = "Install the one dependency, then copy any component straight into your project. No signup, no config.",
    accentColor = "#4ade80",

    commands = defaultCommands,
    defaultCommand = "npm",
    prompt = "$",
    typeSpeed = 45,
    copyLabel = "Copy",
    copiedLabel = "Copied",
    onCopy,

    checks = defaultChecks,

    maxWidth = 720,
    animate = true,
}: InstallProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;

    const [activeId, setActiveId] = useState(commands.some((c) => c.id === defaultCommand) ? defaultCommand : commands[0]?.id);
    const active = commands.find((c) => c.id === activeId) ?? commands[0];
    const text = active?.command ?? "";

    // typing: starts when the bar scrolls into view, and again on each tab switch 
    const barRef = useRef<HTMLDivElement>(null);
    const inView = useInView(barRef, { once: true, amount: 0.5 });
    const [typed, setTyped] = useState(motionOn ? 0 : text.length);
    useEffect(() => {
        if (!motionOn) {
            setTyped(text.length);
            return;
        }
        if (!inView) return;
        setTyped(0);
        let i = 0;
        const id = setInterval(() => {
            i += 1;
            setTyped(i);
            if (i >= text.length) clearInterval(id);
        }, typeSpeed);
        return () => clearInterval(id);
    }, [text, inView, motionOn, typeSpeed]);

    // copy 
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            onCopy?.(text);
            setTimeout(() => setCopied(false), 1600);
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
                viewport: { once: true },
                transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
            }
            : {};

    const ring = { "--tw-ring-color": accentColor } as CSSProperties;

    return (
        <section className="relative w-full overflow-hidden bg-white px-6 py-20 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100">
            <style>{`@keyframes install-caret-${uid} { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }`}</style>

            <div className="mx-auto flex flex-col items-center gap-6 text-center" style={{ maxWidth }}>
                <motion.h2 className="m-0 text-[clamp(32px,6vw,52px)] font-bold leading-[1.04] tracking-[-0.035em]" {...fade(0.05)}>
                    {title}
                </motion.h2>
                {description && (
                    <motion.p className="m-0 max-w-[36rem] text-base leading-relaxed text-neutral-600 sm:text-[17px] dark:text-neutral-400" {...fade(0.15)}>
                        {description}
                    </motion.p>
                )}

                {/* Command bar (dark in both themes, like a terminal) */}
                <motion.div ref={barRef} className="flex w-full max-w-[560px] flex-col gap-2" {...fade(0.25)}>
                    {commands.length > 1 && (
                        <div className="flex justify-center gap-1" role="tablist" aria-label="Package manager">
                            {commands.map((c) => {
                                const on = c.id === active?.id;
                                return (
                                    <button
                                        key={c.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={on}
                                        onClick={() => setActiveId(c.id)}
                                        className={`relative h-8 rounded-lg px-3 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 ${on ? "text-neutral-900 dark:text-neutral-100" : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
                                            }`}
                                        style={ring}
                                    >
                                        {on && (
                                            <motion.span
                                                layoutId={`install-tab-${uid}`}
                                                className="absolute inset-0 rounded-lg bg-neutral-100 dark:bg-white/[0.08]"
                                                transition={motionOn ? { type: "spring", stiffness: 500, damping: 38 } : { duration: 0 }}
                                            />
                                        )}
                                        <span className="relative">{c.id}</span>
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    <div
                        className="flex h-14 items-center gap-3 rounded-[14px] border border-black/10 bg-gradient-to-b from-[#111113] to-[#0a0a0b] pl-[18px] pr-2 font-mono text-sm dark:border-white/[0.14]"
                        style={{ boxShadow: `0 20px 50px -20px color-mix(in srgb, ${accentColor} 40%, transparent)` }}
                    >
                        <span style={{ color: accentColor }} aria-hidden="true">
                            {prompt}
                        </span>
                        <code className="flex min-w-0 flex-1 items-center overflow-hidden whitespace-nowrap text-left text-neutral-200" aria-label={text}>
                            <span className="truncate">{text.slice(0, typed)}</span>
                            <span
                                aria-hidden="true"
                                className="ml-0.5 inline-block h-[18px] w-2 shrink-0 bg-neutral-200"
                                style={{ animation: motionOn ? `install-caret-${uid} 1s steps(1) infinite` : undefined }}
                            />
                        </code>
                        <button
                            type="button"
                            onClick={copy}
                            aria-live="polite"
                            className="flex h-10 shrink-0 items-center gap-1.5 rounded-[10px] border border-white/[0.14] px-3.5 font-sans text-[13px] font-medium text-neutral-100 transition-colors hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2"
                            style={ring}
                        >
                            {copied && <CheckIcon color={accentColor} />}
                            {copied ? copiedLabel : copyLabel}
                        </button>
                    </div>
                </motion.div>

                {checks.length > 0 && (
                    <motion.ul className="m-0 flex list-none flex-wrap justify-center gap-x-5 gap-y-2 p-0 text-sm text-neutral-700 dark:text-neutral-300" {...fade(0.35)}>
                        {checks.map((c) => (
                            <li key={c} className="inline-flex items-center gap-1.5">
                                <CheckIcon color={accentColor} />
                                {c}
                            </li>
                        ))}
                    </motion.ul>
                )}
            </div>
        </section>
    );
}