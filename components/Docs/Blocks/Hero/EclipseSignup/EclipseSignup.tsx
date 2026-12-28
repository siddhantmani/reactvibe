"use client";

import { CSSProperties, FormEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, Variants } from "framer-motion";
import HoverPrefetchLink from "@/components/HoverPrefetchLink";


// Types and default data
export interface EclipseSignupAvatar {
    initials: string;
    from: string; // gradient start
    to: string; // gradient end
}

export const defaultEclipseAvatars: EclipseSignupAvatar[] = [
    { initials: "AK", from: "#f472b6", to: "#a855f7" },
    { initials: "JM", from: "#60a5fa", to: "#6366f1" },
    { initials: "SR", from: "#34d399", to: "#0d9488" },
    { initials: "LT", from: "#fbbf24", to: "#f97316" },
    { initials: "NB", from: "#f87171", to: "#e11d48" },
];

export const defaultEclipseUnits: string[] = ["Days", "Hours", "Minutes", "Seconds"];

export interface EclipseSignupProps {
    badge?: string;
    title?: string;
    titleMuted?: string;
    description?: string;
    launchDate?: string | Date;
    unitLabels?: string[];
    showCountdown?: boolean;
    placeholder?: string;
    buttonLabel?: string;
    helperText?: string;
    emptyError?: string;
    invalidError?: string;
    successTitle?: string;
    successHint?: string;
    shareLabel?: string;
    shareHref?: string;
    avatars?: EclipseSignupAvatar[];
    waitingCount?: number;
    countPrefix?: string;
    countSuffix?: string;
    onJoin?: (email: string) => void | Promise<void>;
    showDust?: boolean;
    contentScale?: number;
    eclipseSize?: number;
    accentColor?: string;
    scrollX?: boolean;
    width?: number;
    height?: number;
    animateIn?: boolean;
    className?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DIGIT_H = 36;


// Component
export default function EclipseSignup({
    badge = "Private beta opens soon",
    title = "Something new",
    titleMuted = "is coming.",
    description = "Join the waitlist for early access, founder pricing and a say in what we build first.",
    launchDate,
    unitLabels = defaultEclipseUnits,
    showCountdown = true,
    placeholder = "you@company.com",
    buttonLabel = "Join waitlist",
    helperText = "No spam. One email when we open.",
    emptyError = "Enter your email to join.",
    invalidError = "That email looks incomplete.",
    successTitle = "You are on the list.",
    successHint = "Invite a friend to move up the list.",
    shareLabel = "Share ↗",
    shareHref = "#",
    avatars = defaultEclipseAvatars,
    waitingCount = 2847,
    countPrefix = "Join",
    countSuffix = "people already waiting",
    onJoin,
    showDust = true,
    contentScale = 0.9,
    eclipseSize = 660,
    accentColor = "#8b5cf6",
    scrollX = true,
    width = 1280,
    height = 760,
    animateIn = true,
    className = "",
}: EclipseSignupProps) {
    const uid = useId().replace(/:/g, "");
    const reduceMotion = useReducedMotion();
    const reduced = !!reduceMotion;
    const animate = animateIn && !reduced;
    const ease = [0.22, 1, 0.36, 1] as const;

    // countdown 
    // Without a launchDate it counts down from 26 days 9 hours, so the demo always looks alive
    const target = useMemo(
        () => (launchDate ? new Date(launchDate).getTime() : Date.now() + ((26 * 24 + 9) * 3600 + 42 * 60 + 18) * 1000),
        [launchDate]
    );
    const [now, setNow] = useState<number | null>(null); // null on the server, so the first render matches
    useEffect(() => {
        if (!showCountdown) return;
        setNow(Date.now());
        const iv = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(iv);
    }, [showCountdown]);
    const left = now == null ? 0 : Math.max(0, Math.floor((target - now) / 1000));
    const parts = [Math.min(99, Math.floor(left / 86400)), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];

    // form 
    const [email, setEmail] = useState("");
    const [bad, setBad] = useState(false);
    const [shake, setShake] = useState(0);
    const [busy, setBusy] = useState(false);
    const [joined, setJoined] = useState(false);
    const [count, setCount] = useState(waitingCount);
    const [place, setPlace] = useState(0);
    useEffect(() => setCount(waitingCount), [waitingCount]);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        const v = email.trim();
        if (!EMAIL.test(v)) {
            setBad(true);
            setShake((s) => s + 1);
            return;
        }
        try {
            setBusy(true);
            await onJoin?.(v);
            setPlace(count + 1);
            setCount((c) => c + 1);
            setJoined(true);
        } finally {
            setBusy(false);
        }
    };

    // count-up, written straight to the DOM 
    const countRef = useRef<HTMLSpanElement>(null);
    const counted = useRef(false);
    useEffect(() => {
        const el = countRef.current;
        if (!el) return;
        if (!animate || counted.current) {
            el.textContent = count.toLocaleString("en-US");
            return;
        }
        counted.current = true;
        let raf = 0;
        const start = performance.now() + 500;
        const tick = (t: number) => {
            const p = Math.max(0, Math.min(1, (t - start) / 1800));
            el.textContent = Math.round(count * (1 - Math.pow(1 - p, 4))).toLocaleString("en-US");
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [count, animate]);

    // floating dust 
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const darkRef = useRef(false);
    useEffect(() => {
        const c = canvasRef.current;
        if (!c || !showDust) return;
        const ctx = c.getContext("2d");
        if (!ctx) return;
        const P = Array.from({ length: 80 }, () => ({
            x: Math.random(),
            y: Math.random(),
            r: 0.4 + Math.random() * 1.2,
            v: 0.004 + Math.random() * 0.012,
            ph: Math.random() * 6.28,
            sp: 0.6 + Math.random() * 1.6,
        }));
        let W = 0;
        let H = 0;
        let dpr = 1;
        let raf = 0;
        let running = false;
        const probe = document.createElement("canvas").getContext("2d");
        const accentRgb = (() => {
            if (!probe) return "139,92,246";
            probe.fillStyle = accentColor;
            const v = String(probe.fillStyle);
            return v[0] === "#" ? [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)).join(",") : "139,92,246";
        })();
        const size = () => {
            dpr = Math.min(2, window.devicePixelRatio || 1);
            W = c.offsetWidth;
            H = c.offsetHeight;
            c.width = Math.max(1, W * dpr);
            c.height = Math.max(1, H * dpr);
        };
        const draw = (t: number) => {
            darkRef.current = !!c.closest(".dark");
            const rgb = darkRef.current ? "255,255,255" : accentRgb;
            const base = darkRef.current ? 0.55 : 0.45;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, W, H);
            for (const p of P) {
                const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin((t / 1000) * p.sp + p.ph));
                const x = p.x * W + Math.sin(t / 4000 + p.ph) * 12;
                const edge = Math.abs(x - W / 2) / (W / 2);
                ctx.fillStyle = `rgba(${rgb},${(tw * base * (0.4 + 0.6 * (1 - edge * 0.6))).toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(x, p.y * H, p.r, 0, Math.PI * 2);
                ctx.fill();
            }
        };
        const loop = (t: number) => {
            if (!running) return;
            for (const p of P) {
                p.y -= p.v / 60;
                if (p.y < -0.02) {
                    p.y = 1.02;
                    p.x = Math.random();
                }
            }
            draw(t);
            raf = requestAnimationFrame(loop);
        };
        const start = () => {
            if (running || reduced || document.hidden) return;
            running = true;
            raf = requestAnimationFrame(loop);
        };
        const stop = () => {
            running = false;
            cancelAnimationFrame(raf);
        };
        size();
        draw(0);
        const ro = new ResizeObserver(() => {
            size();
            draw(performance.now());
        });
        ro.observe(c);
        // Only animate while on screen and while the tab is visible
        const io = new IntersectionObserver((en) => (en[0]?.isIntersecting ? start() : stop()));
        io.observe(c);
        const vis = () => (document.hidden ? stop() : start());
        document.addEventListener("visibilitychange", vis);
        return () => {
            stop();
            ro.disconnect();
            io.disconnect();
            document.removeEventListener("visibilitychange", vis);
        };
    }, [showDust, reduced, accentColor]);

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
    const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

    const vars = {
        ["--es-accent" as string]: accentColor,
        ["--es-accent-2" as string]: `color-mix(in oklch shorter hue, ${accentColor} 55%, #3b82f6)`,
    } as CSSProperties;
    const glass = "border border-black/10 bg-white/65 backdrop-blur-md dark:border-white/[0.12] dark:bg-white/[0.03]";
    const v = email.trim();

    return (
        <div className={`bg-[#fafafa] dark:bg-[#050506] overflow-hidden transition-colors duration-300 ${className}`} style={vars}>
            <style>{`
                @keyframes es-rot-${uid} { to { transform: rotate(360deg) } }
                @keyframes es-ping-${uid} { 0% { transform: scale(1); opacity: .7 } 100% { transform: scale(2.8); opacity: 0 } }
                @keyframes es-shake-a-${uid} { 10%,90% { transform: translateX(-1px) } 20%,80% { transform: translateX(3px) } 30%,50%,70% { transform: translateX(-6px) } 40%,60% { transform: translateX(6px) } }
                @keyframes es-shake-b-${uid} { 10%,90% { transform: translateX(-1px) } 20%,80% { transform: translateX(3px) } 30%,50%,70% { transform: translateX(-6px) } 40%,60% { transform: translateX(6px) } }
                .es-${uid} .es-field:focus-within { box-shadow: 0 0 0 4px color-mix(in srgb, var(--es-accent) 14%, transparent), 0 20px 60px -24px color-mix(in srgb, var(--es-accent) 35%, transparent) }
                @media (prefers-reduced-motion: reduce) { .es-${uid} * { animation: none !important } }
            `}</style>

            <div ref={scrollRef} className={scrollX ? "w-full overflow-x-auto flex" : "w-full"}>
                <section
                    className={`es-${uid} relative isolate flex items-center justify-center overflow-hidden mx-auto px-6 py-[72px] ${scrollX ? "shrink-0" : "w-full"} text-neutral-950 dark:text-zinc-100`}
                    style={{ ...(scrollX ? { width } : {}), minHeight: height }}
                >
                    {showDust && <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 block h-full w-full" />}

                    {/* Eclipse: rotating corona, a disc, and a light running around its rim */}
                    <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2"
                        style={{ width: eclipseSize, height: eclipseSize, marginLeft: -eclipseSize / 2, marginTop: -eclipseSize / 2 }}
                        initial={animate ? { opacity: 0, scale: 0.92, filter: "blur(4px)" } : false}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        transition={{ duration: 2, ease }}
                    >
                        <div
                            className="absolute -inset-[70px] rounded-full opacity-[0.35] blur-[46px] dark:opacity-[0.42]"
                            style={{
                                background: "conic-gradient(from 20deg, var(--es-accent), transparent 70deg, var(--es-accent-2) 150deg, transparent 210deg, var(--es-accent) 280deg, transparent 330deg, var(--es-accent))",
                                animation: `es-rot-${uid} 28s linear infinite`,
                            }}
                        />
                        <div className="absolute inset-0 overflow-hidden rounded-full p-px">
                            <div
                                className="absolute left-1/2 top-1/2"
                                style={{
                                    width: eclipseSize + 20,
                                    height: eclipseSize + 20,
                                    marginLeft: -(eclipseSize + 20) / 2,
                                    marginTop: -(eclipseSize + 20) / 2,
                                    background: "conic-gradient(from 0deg, transparent 0deg, color-mix(in srgb, var(--es-accent) 60%, white) 40deg, transparent 110deg, transparent 200deg, var(--es-accent) 250deg, transparent 320deg)",
                                    animation: `es-rot-${uid} 10s linear infinite`,
                                }}
                            />
                            <div className="relative h-full w-full rounded-full bg-[radial-gradient(circle_at_50%_18%,#ffffff,#fafafa_62%)] dark:bg-[radial-gradient(circle_at_50%_18%,#0e0e12,#050506_62%)]" style={{ boxShadow: "inset 0 0 80px color-mix(in srgb, var(--es-accent) 8%, transparent)" }} />
                        </div>
                    </motion.div>

                    {/* Everything inside the eclipse, scaled so it breathes inside the circle */}
                    <div className="relative z-[1] flex w-full justify-center" style={{ transform: `scale(${contentScale})`, transformOrigin: "50% 50%" }}>
                        <motion.div className="flex w-full max-w-[640px] flex-col items-center text-center" variants={group} initial="hidden" animate="show">
                            {badge && (
                                <motion.span variants={item} className={`inline-flex h-[30px] items-center gap-[9px] rounded-full px-[13px] text-[13px] text-neutral-600 dark:text-zinc-400 ${glass}`}>
                                    <span className="relative h-[7px] w-[7px]">
                                        <span className="absolute inset-0 rounded-full bg-[var(--es-accent)]" />
                                        <span className="absolute inset-0 rounded-full bg-[var(--es-accent)]" style={{ animation: `es-ping-${uid} 2.2s cubic-bezier(0,0,.2,1) infinite` }} />
                                    </span>
                                    {badge}
                                </motion.span>
                            )}

                            <h1 className="mt-6 text-[clamp(44px,7vw,80px)] font-semibold leading-[0.98] tracking-[-0.055em]">
                                <motion.span variants={item} className="block">
                                    {title}
                                </motion.span>
                                <motion.span
                                    variants={item}
                                    className="-mb-[0.1em] block bg-gradient-to-b from-neutral-950 from-10% to-neutral-400 bg-clip-text pb-[0.1em] text-transparent dark:from-zinc-100 dark:to-zinc-500"
                                >
                                    {titleMuted}
                                </motion.span>
                            </h1>

                            {description && (
                                <motion.p variants={item} className="mt-5 max-w-[28rem] text-[17px] leading-relaxed text-neutral-600 dark:text-zinc-400">
                                    {description}
                                </motion.p>
                            )}

                            {/* Countdown with rolling digits */}
                            {showCountdown && (
                                <motion.div
                                    variants={item}
                                    role="timer"
                                    aria-label={`${parts[0]} days, ${parts[1]} hours and ${parts[2]} minutes until launch`}
                                    className="mt-[30px] flex gap-2"
                                >
                                    {parts.map((n, i) => (
                                        <div key={i} className={`flex w-[84px] flex-col items-center gap-1.5 rounded-[14px] pb-2.5 pt-3 shadow-[inset_0_1px_0_#fff] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${glass}`}>
                                            <span aria-hidden="true" className="flex text-[32px] font-semibold tabular-nums tracking-[-0.03em]" style={{ height: DIGIT_H, lineHeight: `${DIGIT_H}px` }}>
                                                {String(n).padStart(2, "0")
                                                    .split("")
                                                    .map((d, j) => (
                                                        <span key={j} className="block w-[0.62em] overflow-hidden" style={{ height: DIGIT_H }}>
                                                            <span
                                                                className="flex flex-col transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
                                                                style={{ transform: `translateY(${-Number(d) * DIGIT_H}px)` }}
                                                            >
                                                                {"0123456789".split("").map((k) => (
                                                                    <span key={k}>{k}</span>
                                                                ))}
                                                            </span>
                                                        </span>
                                                    ))}
                                            </span>
                                            <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-neutral-400 dark:text-zinc-500">{unitLabels[i]}</span>
                                        </div>
                                    ))}
                                </motion.div>
                            )}

                            {/* Form, then the success card */}
                            <motion.div variants={item} className="mt-[26px] min-h-[60px] w-full max-w-[460px]">
                                <AnimatePresence mode="wait" initial={false}>
                                    {!joined ? (
                                        <motion.div key="form" exit={{ opacity: 0, filter: "blur(4px)", scale: 0.98, transition: { duration: 0.25 } }}>
                                            <form
                                                onSubmit={submit}
                                                noValidate
                                                className={`es-field flex items-center gap-1.5 rounded-2xl border bg-white/80 p-1.5 shadow-[inset_0_1px_0_#fff,0_20px_60px_-30px_rgba(24,24,27,0.2)] backdrop-blur-lg transition-[border-color,box-shadow] duration-300 dark:bg-[#0a0a0c]/60 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_60px_-30px_rgba(0,0,0,0.9)] ${bad ? "border-red-600 dark:border-red-400" : "border-black/10 focus-within:border-black/25 dark:border-white/[0.12] dark:focus-within:border-white/30"}`}
                                                style={shake && !reduced ? { animation: `es-shake-${shake % 2 ? "a" : "b"}-${uid} .45s cubic-bezier(.36,.07,.19,.97) both` } : undefined}
                                            >
                                                <label className="flex min-w-0 flex-1 items-center gap-2.5 pl-3">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-neutral-400 dark:text-zinc-500" aria-hidden="true">
                                                        <rect x="3" y="5" width="18" height="14" rx="2" />
                                                        <path d="M3 7l9 6 9-6" />
                                                    </svg>
                                                    <span className="sr-only">Email address</span>
                                                    <input
                                                        type="email"
                                                        value={email}
                                                        onChange={(e) => {
                                                            setEmail(e.target.value);
                                                            setBad(false);
                                                        }}
                                                        placeholder={placeholder}
                                                        autoComplete="email"
                                                        aria-invalid={bad}
                                                        aria-describedby={`es-hint-${uid}`}
                                                        className="h-[46px] min-w-0 flex-1 border-0 bg-transparent text-[15.5px] outline-none placeholder:text-neutral-400 dark:placeholder:text-zinc-500"
                                                    />
                                                </label>
                                                <button
                                                    type="submit"
                                                    disabled={busy}
                                                    className="group inline-flex h-[46px] shrink-0 items-center gap-2 rounded-[11px] bg-neutral-950 pl-[18px] pr-4 text-[14.5px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] [transition-property:translate,transform,background-color,opacity] duration-300 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--es-accent)] disabled:opacity-60 dark:bg-zinc-100 dark:text-neutral-950 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
                                                >
                                                    {buttonLabel}
                                                    <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-[3px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                        <path d="M5 12h14M13 6l6 6-6 6" />
                                                    </svg>
                                                </button>
                                            </form>
                                            <p id={`es-hint-${uid}`} aria-live="polite" className={`mt-2.5 h-[18px] font-mono text-xs font-medium ${bad ? "text-red-600 dark:text-red-400" : "text-neutral-400 dark:text-zinc-500"}`}>
                                                {bad ? (v ? invalidError : emptyError) : helperText}
                                            </p>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="done"
                                            role="status"
                                            initial={reduced ? false : { opacity: 0, scale: 0.96, filter: "blur(4px)" }}
                                            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                            transition={{ duration: 0.7, ease }}
                                        >
                                            <div className="flex items-center gap-3.5 rounded-2xl border border-black/10 bg-white/80 py-3 pl-3 pr-3.5 text-left shadow-[inset_0_1px_0_#fff] backdrop-blur-lg dark:border-white/[0.12] dark:bg-[#0a0a0c]/60 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                                                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                        <motion.path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} strokeDasharray="1 1" initial={reduced ? false : { strokeDashoffset: 1 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 0.6, delay: 0.25, ease: [0.65, 0, 0.35, 1] }} />
                                                    </svg>
                                                </span>
                                                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                                                    <span className="text-[15px] font-semibold">{successTitle}</span>
                                                    <span className="truncate text-[13px] text-neutral-600 dark:text-zinc-400">
                                                        You are <span className="font-semibold tabular-nums text-neutral-950 dark:text-zinc-100">#{place.toLocaleString("en-US")}</span>. We will email {v.length > 26 ? `${v.slice(0, 24)}…` : v} when it opens.
                                                    </span>
                                                </span>
                                                {shareLabel && (
                                                    <HoverPrefetchLink href={shareHref} className="shrink-0 text-[13px] font-medium hover:underline">
                                                        {shareLabel}
                                                    </HoverPrefetchLink>
                                                )}
                                            </div>
                                            <p className="mt-2.5 h-[18px] font-mono text-xs font-medium text-neutral-400 dark:text-zinc-500">{successHint}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>

                            {/* Social proof */}
                            {(avatars.length > 0 || countSuffix) && (
                                <motion.div variants={item} className="mt-2.5 flex items-center gap-3">
                                    <span className="flex">
                                        {avatars.map((a, i) => (
                                            <span
                                                key={a.initials + i}
                                                className={`inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#fafafa] text-[10.5px] font-semibold text-white dark:border-[#050506] ${i ? "-ml-2" : ""}`}
                                                style={{ background: `linear-gradient(135deg, ${a.from}, ${a.to})` }}
                                            >
                                                {a.initials}
                                            </span>
                                        ))}
                                    </span>
                                    <span className="text-sm text-neutral-600 dark:text-zinc-400">
                                        {countPrefix}{" "}
                                        <span ref={countRef} className="font-semibold tabular-nums text-neutral-950 dark:text-zinc-100">
                                            {animate ? "0" : count.toLocaleString("en-US")}
                                        </span>{" "}
                                        {countSuffix}
                                    </span>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>
                </section>
            </div>
        </div>
    );
}