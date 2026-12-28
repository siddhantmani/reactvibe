"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import HoverPrefetchLink from "@/components/HoverPrefetchLink";

export const defaultParagraphs: string[] = [
    "Hi, I'm Siddhant. I build React Vibe on my own, one component at a time.",
    "Most UI libraries hand you static pieces and leave the motion to you. I wanted the opposite: components that already feel alive, that you can paste in and make your own.",
    "It's free, and it will stay free. If it saves you a week, a star or a sponsorship keeps it going.",
];

type OpenSourceAndFromMakerNoteProps = {
    eyebrow?: string;
    title?: string;
    mutedTitle?: string;
    description?: string;
    graphCaption?: string;
    stars?: string;
    starsLabel?: string;
    githubLabel?: string;
    githubHref?: string;
    sponsorLabel?: string;
    sponsorHref?: string;
    name?: string;
    role?: string;
    avatarSrc?: string;
    paragraphs?: string[];
    signature?: string;
    signatureFont?: string;
    accentColor?: string;
    className?: string;
};

const KEYFRAMES = `
@keyframes rv-mn-fill{0%{opacity:.1}6%,86%{opacity:1}100%{opacity:.1}}
@keyframes rv-mn-now{0%,70%{box-shadow:0 0 0 0 transparent}80%{box-shadow:0 0 0 4px var(--mn-ring)}100%{box-shadow:0 0 0 0 transparent}}
@keyframes rv-mn-write{0%{clip-path:inset(0 100% 0 0);opacity:1}34%,88%{clip-path:inset(0 0 0 0);opacity:1}100%{clip-path:inset(0 0 0 0);opacity:0}}
@keyframes rv-mn-line{0%,32%{stroke-dashoffset:1;opacity:1}48%,88%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
.rv-mn-root *{animation-play-state:var(--mn-play,running)!important}
`;

const COLS = 26;
const ROWS = 14;

function SmartLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
    if (href.startsWith("/")) {
        return (
            <HoverPrefetchLink href={href} className={className}>
                {children}
            </HoverPrefetchLink>
        );
    }
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
            {children}
        </a>
    );
}

export default function OpenSourceAndFromMakerNote({
    eyebrow = "Open source",
    title = "Built in the open.",
    mutedTitle = "Free, forever.",
    description = "No signup, no paywall, no ads. Every component is free to use in personal and client work.",
    graphCaption = "Commits, last 6 months",
    stars,
    starsLabel = "stars on GitHub",
    githubLabel = "Star on GitHub",
    githubHref = "https://github.com/",
    sponsorLabel = "Sponsor",
    sponsorHref = "/sponsor",
    name = "Siddhant Mani",
    role = "Maker of React Vibe",
    avatarSrc,
    paragraphs = defaultParagraphs,
    signature = "Siddhant",
    signatureFont = "'Caveat', 'Segoe Script', 'Bradley Hand', cursive",
    accentColor,
    className = "",
}: OpenSourceAndFromMakerNoteProps) {
    const rootRef = useRef<HTMLElement>(null);
    const inView = useInView(rootRef, { margin: "200px 0px" });
    const reduce = useReducedMotion();
    const on = !reduce;

    const rootStyle: CSSProperties = {
        ["--mn-play" as string]: inView ? "running" : "paused",
        ...(accentColor ? { ["--mn-accent" as string]: accentColor } : {}),
    };

    const enter = (delay = 0) =>
        reduce
            ? { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.4, delay } }
            : {
                initial: { opacity: 0, filter: "blur(4px)", y: 12 },
                whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
            };

    const levelClass = [
        "bg-zinc-200 dark:bg-[#1c1c1c]",
        "bg-black/20 dark:bg-white/25",
        "bg-black/40 dark:bg-white/50",
        "bg-black/[0.65] dark:bg-white/75",
        "",
    ];

    const cells = Array.from({ length: ROWS * COLS }, (_, idx) => {
        const r = Math.floor(idx / COLS);
        const c = idx % COLS;
        const n = (((c + 3) * 7 + r * 13) * 2654435761) % 101;
        const g = (c / COLS) * 22;
        const level = n + g < 38 ? 0 : n + g < 62 ? 1 : n + g < 84 ? 2 : n + g < 104 ? 3 : 4;
        const isNow = c === COLS - 1 && r === 4;
        const delay = `${(c * 0.07 + r * 0.015).toFixed(2)}s`;
        return { level: isNow ? 4 : level, isNow, delay };
    });

    const initials = name
        .split(" ")
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <section
            ref={rootRef}
            style={rootStyle}
            className={`rv-mn-root bg-white px-6 py-24 text-zinc-900 [--mn-accent:#0a0a0a] [--mn-ring:rgba(0,0,0,0.15)] dark:bg-[#050505] dark:text-zinc-100 dark:[--mn-accent:#ffffff] dark:[--mn-ring:rgba(255,255,255,0.18)] ${className}`}
        >
            <style>{KEYFRAMES}</style>
            <div className="mx-auto flex max-w-xl flex-wrap gap-4">
                {/* Open source card */}
                <motion.article
                    {...enter()}
                    className="box-border flex min-w-0 flex-[1.15_1_460px] flex-col gap-7 rounded-3xl border border-black/[0.08] bg-zinc-50 p-[34px] dark:border-white/[0.08] dark:bg-[#0a0a0a]"
                >
                    <div className="flex flex-col gap-3.5">
                        <span className="font-mono text-xs uppercase tracking-[0.08em] text-zinc-500">{eyebrow}</span>
                        <h2 className="m-0 text-[clamp(30px,3.6vw,42px)] font-bold leading-[1.06] tracking-[-0.04em]">
                            {title}
                            <br />
                            <span className="text-zinc-400 dark:text-zinc-500">{mutedTitle}</span>
                        </h2>
                        <p className="m-0 max-w-[440px] text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
                    </div>

                    <div aria-hidden="true" className="flex flex-col gap-2.5">
                        <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
                            {cells.map((cell, i) => (
                                <span
                                    key={i}
                                    className={`aspect-square rounded-[3px] ${levelClass[cell.level]}`}
                                    style={{
                                        background: cell.level === 4 ? "var(--mn-accent)" : undefined,
                                        opacity: on ? 0.1 : 1,
                                        animation: on
                                            ? `rv-mn-fill 9s ease ${cell.delay} infinite both${cell.isNow ? `, rv-mn-now 9s ease ${cell.delay} infinite` : ""}`
                                            : "none",
                                    }}
                                />
                            ))}
                        </div>
                        <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
                            <span>{graphCaption}</span>
                            <span className="flex items-center gap-1">
                                Less
                                {levelClass.map((cls, i) => (
                                    <span
                                        key={i}
                                        className={`h-2.5 w-2.5 rounded-sm ${cls}`}
                                        style={{ background: i === 4 ? "var(--mn-accent)" : undefined }}
                                    />
                                ))}
                                More
                            </span>
                        </div>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                        {stars ? (
                            <span className="flex flex-col gap-0.5">
                                <span className="text-[30px] font-extrabold tracking-[-0.03em]">{stars}</span>
                                <span className="text-[13px] text-zinc-600 dark:text-zinc-400">{starsLabel}</span>
                            </span>
                        ) : (
                            <span />
                        )}
                        <span className="flex flex-wrap gap-2.5">
                            <SmartLink
                                href={githubHref}
                                className="inline-flex h-[46px] items-center gap-2 rounded-full bg-zinc-900 px-[18px] text-sm font-bold text-white no-underline transition-transform duration-200 hover:-translate-y-px dark:bg-zinc-100 dark:text-zinc-900"
                            >
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                                </svg>
                                {githubLabel}
                            </SmartLink>
                            <SmartLink
                                href={sponsorHref}
                                className="inline-flex h-[46px] items-center gap-2 rounded-full border border-black/15 px-[18px] text-sm font-semibold no-underline transition-transform duration-200 hover:-translate-y-px dark:border-white/[0.16]"
                            >
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
                                </svg>
                                {sponsorLabel}
                            </SmartLink>
                        </span>
                    </div>
                </motion.article>

                {/* Maker note card */}
                <motion.article
                    {...enter(0.12)}
                    className="box-border flex min-w-0 flex-[1_1_380px] flex-col gap-[22px] rounded-3xl border border-black/[0.08] bg-zinc-50 p-[34px] dark:border-white/[0.08] dark:bg-[#0a0a0a]"
                >
                    <div className="flex items-center gap-3.5">
                        {avatarSrc ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={avatarSrc} alt={name} width={52} height={52} className="h-[52px] w-[52px] shrink-0 rounded-full border border-black/10 object-cover dark:border-white/[0.12]" />
                        ) : (
                            <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-black/10 bg-zinc-200 text-sm font-bold text-zinc-600 dark:border-white/[0.12] dark:bg-[#1c1c1c] dark:text-zinc-300">
                                {initials}
                            </span>
                        )}
                        <span className="flex flex-col gap-0.5">
                            <span className="text-base font-bold">{name}</span>
                            <span className="text-[13px] text-zinc-600 dark:text-zinc-400">{role}</span>
                        </span>
                    </div>

                    <div className="flex flex-col gap-3.5 text-base leading-[1.7] text-zinc-700 dark:text-zinc-300">
                        {paragraphs.map((p, i) => (
                            <p key={i} className={`m-0 ${i === paragraphs.length - 1 && paragraphs.length > 1 ? "text-zinc-600 dark:text-zinc-400" : ""}`}>
                                {p}
                            </p>
                        ))}
                    </div>

                    <div role="img" aria-label={`Signed, ${signature}`} className="relative mt-auto h-[72px]">
                        <span
                            className="absolute left-0 top-0 text-[40px] font-semibold leading-none"
                            style={{ fontFamily: signatureFont, animation: on ? "rv-mn-write 8s cubic-bezier(.45,0,.25,1) infinite" : "none" }}
                        >
                            {signature}
                        </span>
                        <svg width="190" height="72" viewBox="0 0 190 72" fill="none" aria-hidden="true" className="absolute left-0 top-0">
                            <path
                                d="M6 58 C 50 48, 110 46, 176 54"
                                pathLength={1}
                                stroke="var(--mn-accent)"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeDasharray="1"
                                style={{ strokeDashoffset: on ? 1 : 0, animation: on ? "rv-mn-line 8s cubic-bezier(.45,0,.25,1) infinite" : "none" }}
                            />
                        </svg>
                    </div>
                </motion.article>
            </div>
        </section>
    );
}