"use client";

import { CSSProperties, ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export interface TerminalLine {
    label?: string; // dim prefix, e.g. "content-type:"
    text: string;
    tone?: "default" | "error" | "muted";
}

// What the "server" answers, one line each, shown after the command
export const defaultResponse: TerminalLine[] = [
    { text: "HTTP/2 404", tone: "error" },
    { label: "content-type:", text: "text/html; charset=utf-8" },
    { label: "x-request-id:", text: "7f3a92c1" },
    { text: "" },
    { text: "# This page doesn’t exist. Closest match:", tone: "muted" },
];

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

export interface TerminalProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string;

    // Terminal
    windowTitle?: string;
    command?: string; // leave empty to build "curl -I <the broken URL>"
    useRealPath?: boolean;
    host?: string;
    path?: string;
    response?: TerminalLine[];
    suggestion?: StatusAction | null; // last line, a clickable closest match
    typeSpeed?: number; // ms per character of the command
    lineDelay?: number; // ms between response lines
    loop?: boolean;
    loopDelay?: number; // seconds to wait before replaying
    showReplay?: boolean;
    colorfulDots?: boolean;

    // Actions
    primaryAction?: StatusAction | null; // defaults to the suggestion
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Page
    showGrid?: boolean;
    minHeight?: string | number;
    height?: string | number;
    animate?: boolean;
    preview?: boolean;
}

export default function Terminal({
    code = "404",
    eyebrow = "ERROR 404",
    title = "Nothing at this address",
    description = "The server answered, but there’s no page here. The closest match is just one click away.",
    accentColor = "#4ade80",

    windowTitle = "zsh — 80×24",
    command,
    useRealPath = true,
    host,
    path,
    response = defaultResponse,
    suggestion = { label: "pricing", href: "/pricing" },
    typeSpeed = 38,
    lineDelay = 320,
    loop = false,
    loopDelay = 4,
    showReplay = true,
    colorfulDots = false,

    primaryAction,
    secondaryAction = { label: "Back to home", href: "/" },
    links = defaultLinks,

    showGrid = true,
    minHeight = "100dvh",
    height,
    animate = true,
    preview = false,
}: TerminalProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;

    // the command: given, or built from the real URL after load 
    const [live, setLive] = useState<{ host: string; path: string } | null>(null);
    useEffect(() => {
        if (!useRealPath || preview) return;
        setLive({ host: window.location.host, path: window.location.pathname.replace(/^\//, "") });
    }, [useRealPath, preview]);
    const shownHost = host ?? live?.host ?? "reactvibe.com";
    const shownPath = path ?? (live?.path || "docs/old-pricing");
    const fullCommand = command ?? `curl -I ${shownHost}/${shownPath}`;
    const suggestionText = suggestion ? `${shownHost}${suggestion.href ?? ""}` : "";

    // playback: type the command, then reveal lines 
    const windowRef = useRef<HTMLDivElement>(null);
    const inView = useInView(windowRef, { once: true, amount: 0.4 });
    const totalLines = response.length + (suggestion ? 1 : 0);
    const [typed, setTyped] = useState(motionOn ? 0 : fullCommand.length);
    const [shownLines, setShownLines] = useState(motionOn ? 0 : totalLines);
    const [run, setRun] = useState(0); // bump to replay

    useEffect(() => {
        if (!motionOn) {
            setTyped(fullCommand.length);
            setShownLines(totalLines);
            return;
        }
        if (!inView) return;
        setTyped(0);
        setShownLines(0);
        const timers: ReturnType<typeof setTimeout>[] = [];
        let t = 400;
        for (let i = 1; i <= fullCommand.length; i++) {
            t += typeSpeed * (fullCommand[i - 1] === " " ? 1.6 : 1);
            timers.push(setTimeout(() => setTyped(i), t));
        }
        t += 450; // the "request" takes a moment
        for (let l = 1; l <= totalLines; l++) {
            t += lineDelay;
            timers.push(setTimeout(() => setShownLines(l), t));
        }
        if (loop) timers.push(setTimeout(() => setRun((r) => r + 1), t + loopDelay * 1000));
        return () => timers.forEach(clearTimeout);
    }, [motionOn, inView, run, fullCommand, totalLines, typeSpeed, lineDelay, loop, loopDelay]);

    const done = shownLines >= totalLines;

    // fit to height 
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [fitScale, setFitScale] = useState(1);
    useIsoLayoutEffect(() => {
        const section = sectionRef.current;
        const content = contentRef.current;
        if (!section || !content || height === undefined) {
            setFitScale(1);
            return;
        }
        const measure = () => {
            const cs = getComputedStyle(section);
            const available = section.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
            const natural = content.offsetHeight;
            setFitScale(natural > 0 ? Math.min(1, available / natural) : 1);
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(section);
        ro.observe(content);
        return () => ro.disconnect();
    }, [height, preview]);

    // shared bits 
    const fade = (delay: number) =>
        motionOn
            ? {
                initial: { opacity: 0, y: 10, filter: "blur(4px)" },
                whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                viewport: { once: true },
                transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
            }
            : {};

    const primary =
        primaryAction === undefined
            ? suggestion
                ? { label: `Go to ${suggestion.label}`, href: suggestion.href, onClick: suggestion.onClick }
                : null
            : primaryAction;

    const actionClass = (isPrimary: boolean) =>
        `inline-flex h-11 items-center rounded-[10px] px-[18px] text-sm no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050505] ${isPrimary
            ? "font-semibold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
            : "font-medium border border-neutral-300 text-neutral-900 hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-100 dark:hover:bg-white/[0.06]"
        }`;
    const renderAction = (a: StatusAction, isPrimary: boolean) => (
        <a
            key={a.label}
            href={a.href ?? "#"}
            onClick={(e) => {
                if (!a.href) e.preventDefault();
                a.onClick?.();
            }}
            className={actionClass(isPrimary)}
            style={{ "--tw-ring-color": accentColor } as CSSProperties}
        >
            {a.label}
        </a>
    );

    const toneClass = (tone?: TerminalLine["tone"]) =>
        tone === "error" ? "text-red-300" : tone === "muted" ? "text-neutral-500" : "text-neutral-200";
    const dots = colorfulDots ? ["#ff5f57", "#febc2e", "#28c840"] : ["#3f3f46", "#3f3f46", "#3f3f46"];
    const prompt = (
        <>
            <span className="text-neutral-400">~</span> <span style={{ color: accentColor }}>❯</span>
        </>
    );

    return (
        <section
            ref={sectionRef}
            className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100 ${preview ? "py-8" : "py-16"
                }`}
            style={height !== undefined ? { height, minHeight: 0 } : { minHeight: preview ? "100%" : minHeight }}
        >
            {/* Dot grid */}
            {showGrid && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 text-black/[0.08] dark:text-white/[0.09]"
                    style={{
                        backgroundImage: "radial-gradient(currentColor 1px, transparent 1.2px)",
                        backgroundSize: "18px 18px",
                        WebkitMask: "radial-gradient(ellipse 55% 55% at 50% 42%, #000 30%, transparent 100%)",
                        mask: "radial-gradient(ellipse 55% 55% at 50% 42%, #000 30%, transparent 100%)",
                    }}
                />
            )}

            <div
                ref={contentRef}
                className={`relative flex w-full flex-col items-center ${preview ? "gap-5" : "gap-8"}`}
                style={fitScale < 1 ? { transform: `scale(${fitScale})`, transformOrigin: "center" } : undefined}
            >
                {/* Terminal window (dark in both themes, like a real terminal) */}
                <motion.div
                    ref={windowRef}
                    className="w-full max-w-[560px] overflow-hidden rounded-[14px] border border-black/10 bg-gradient-to-b from-[#0f0f11] to-[#09090b] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.05)] dark:border-white/[0.12] dark:shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.05)]"
                    {...fade(0)}
                >
                    <div className="flex h-[38px] items-center gap-2 border-b border-white/[0.08] px-3.5">
                        {dots.map((c, i) => (
                            <span key={i} className="h-[11px] w-[11px] rounded-full" style={{ background: c }} />
                        ))}
                        <span className="mx-auto font-mono text-xs text-neutral-500">{windowTitle}</span>
                        {showReplay && motionOn ? (
                            <button
                                type="button"
                                onClick={() => setRun((r) => r + 1)}
                                disabled={!done}
                                aria-label="Replay"
                                className="flex h-6 w-[49px] items-center justify-end text-neutral-500 transition-colors hover:text-neutral-200 disabled:opacity-0 focus-visible:outline-none"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
                                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8 M3 3v5h5" />
                                </svg>
                            </button>
                        ) : (
                            <span className="w-[49px]" />
                        )}
                    </div>

                    <div
                        className={`overflow-x-auto font-mono leading-[1.9] text-neutral-200 ${preview ? "px-4 py-3.5 text-[11px]" : "px-5 pb-5 pt-[18px] text-[13px]"}`}
                        role="log"
                        aria-label="Server response"
                    >
                        {/* Command being typed */}
                        <div className="whitespace-nowrap">
                            {prompt} {fullCommand.slice(0, typed)}
                            {typed < fullCommand.length && <span className="ml-px inline-block h-4 w-2 translate-y-[3px] bg-neutral-200" />}
                        </div>

                        {/* Response, line by line */}
                        {response.slice(0, Math.min(shownLines, response.length)).map((line, i) => (
                            <motion.div
                                key={`${run}-${i}`}
                                className={`whitespace-nowrap ${toneClass(line.tone)}`}
                                initial={motionOn ? { opacity: 0, y: 4 } : false}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25 }}
                            >
                                {line.label && <span className="text-neutral-500">{line.label} </span>}
                                {line.text || " "}
                            </motion.div>
                        ))}

                        {/* Closest match, clickable */}
                        {suggestion && shownLines > response.length && (
                            <motion.a
                                key={`${run}-suggestion`}
                                href={suggestion.href ?? "#"}
                                onClick={suggestion.onClick}
                                className="block whitespace-nowrap text-neutral-200 no-underline hover:underline"
                                initial={motionOn ? { opacity: 0, y: 4 } : false}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25 }}
                            >
                                <span style={{ color: accentColor }}>→</span> {suggestionText}
                            </motion.a>
                        )}

                        {/* Idle prompt with blinking cursor */}
                        {done && (
                            <div className="flex items-center gap-1.5">
                                {prompt}
                                <span className={`inline-block h-4 w-2 bg-neutral-200 ${motionOn ? "animate-[terminal-caret_1s_steps(1)_infinite]" : ""}`} />
                            </div>
                        )}
                    </div>
                </motion.div>
                <style>{`@keyframes terminal-caret { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }`}</style>

                {/* Text */}
                <motion.div className="relative flex max-w-[30rem] flex-col items-center gap-3.5 text-center" {...fade(0.1)}>
                    {eyebrow && (
                        <span className="font-mono text-xs tracking-[0.08em] text-green-700 dark:text-[var(--term-accent)]" style={{ ["--term-accent" as string]: accentColor }}>
                            {eyebrow}
                        </span>
                    )}
                    <h1 className={`m-0 font-bold leading-[1.1] tracking-tight ${preview ? "text-2xl" : "text-[clamp(28px,5vw,40px)]"}`}>
                        <span className="sr-only">Error {code}: </span>
                        {title}
                    </h1>
                    {description && (
                        <p className={`m-0 leading-relaxed text-neutral-600 dark:text-neutral-400 ${preview ? "text-sm" : "text-base"}`}>{description}</p>
                    )}
                </motion.div>

                {/* Actions */}
                {(primary || secondaryAction) && (
                    <motion.div className="relative flex flex-wrap justify-center gap-2.5" {...fade(0.2)}>
                        {primary && renderAction(primary, true)}
                        {secondaryAction && renderAction(secondaryAction, false)}
                    </motion.div>
                )}

                {/* Footer links */}
                {links.length > 0 && !preview && (
                    <motion.nav className="relative flex gap-5 text-[13px]" aria-label="Help" {...fade(0.3)}>
                        {links.map((l) => (
                            <a
                                key={l.label}
                                href={l.href ?? "#"}
                                onClick={l.onClick}
                                className="text-neutral-500 no-underline transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                            >
                                {l.label}
                            </a>
                        ))}
                    </motion.nav>
                )}
            </div>
        </section>
    );
}