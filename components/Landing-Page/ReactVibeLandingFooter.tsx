"use client";

import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import HoverPrefetchLink from "@/components/HoverPrefetchLink";
import { DM_Serif_Display } from "next/font/google";

export type FooterLink = { label: string; href: string };
export type FooterColumn = { heading: string; links: FooterLink[] };

export const defaultColumns: FooterColumn[] = [
    {
        heading: "Library",
        links: [
            { label: "Components", href: "/docs/components" },
            { label: "Text animations", href: "/docs/text-animations" },
            { label: "Hero blocks", href: "/docs/hero" },
            { label: "Status pages", href: "/docs/status-pages" },
        ],
    },
    {
        heading: "Docs",
        links: [
            { label: "Introduction", href: "/docs" },
            { label: "Installation", href: "/docs/installation" },
            { label: "Light and dark", href: "/docs/theming" },
        ],
    },
    {
        heading: "Project",
        links: [
            { label: "GitHub", href: "https://github.com/" },
            { label: "Sponsor", href: "/sponsor" },
            { label: "Store", href: "/store" },
        ],
    },
];

export const defaultSparks: number[] = [12, 22, 31, 43, 55, 64, 76, 88];

type ReactVibeLandingFooterProps = {
    title?: string;
    description?: string;
    primaryLabel?: string;
    primaryHref?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
    brandName?: string;
    brandDescription?: string;
    columns?: FooterColumn[];
    copyright?: string;
    builtWith?: string;
    wordmark?: string;
    spotlightSize?: number;
    sparks?: number[];
    accentColor?: string;
    className?: string;
};

const KEYFRAMES = `
@keyframes rv-ft-grid{from{background-position:0 0,0 0}to{background-position:0 56px,0 0}}
@keyframes rv-ft-glow{0%,100%{opacity:.55;transform:scaleX(1)}50%{opacity:.9;transform:scaleX(1.08)}}
@keyframes rv-ft-rise{0%{transform:translateY(0);opacity:0}15%{opacity:.8}100%{transform:translateY(-220px);opacity:0}}
@keyframes rv-ft-idle{0%{-webkit-mask-position:-40% 50%;mask-position:-40% 50%}100%{-webkit-mask-position:140% 50%;mask-position:140% 50%}}
.rv-ft-root *{animation-play-state:var(--ft-play,running)!important}
`;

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

export default function ReactVibeLandingFooter({
    title = "Make your next launch move.",
    description = "Free forever. Copy, paste, ship.",
    primaryLabel = "Browse components",
    primaryHref = "/docs/components",
    secondaryLabel = "Star on GitHub",
    secondaryHref = "https://github.com/",
    brandName = "React Vibe",
    brandDescription = "Motion-first React components for creative interfaces. Free and open source.",
    columns = defaultColumns,
    copyright = "© 2026 React Vibe · Created by Siddhant Mani",
    builtWith = "Built with React, Framer Motion and Tailwind",
    wordmark = "React Vibe",
    spotlightSize = 190,
    sparks = defaultSparks,
    accentColor,
    className = "",
}: ReactVibeLandingFooterProps) {
    const rootRef = useRef<HTMLElement>(null);
    const markRef = useRef<HTMLDivElement>(null);
    const inView = useInView(rootRef, { margin: "200px 0px" });
    const reduce = useReducedMotion();
    const on = !reduce;

    const rootStyle: CSSProperties = {
        ["--ft-play" as string]: inView ? "running" : "paused",
        ...(accentColor ? { ["--ft-accent" as string]: accentColor } : {}),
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

    // Moves the spotlight without re-rendering. offsetWidth keeps it correct inside scaled previews.
    const onMove = (e: MouseEvent<HTMLDivElement>) => {
        const el = markRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const k = r.width ? el.offsetWidth / r.width : 1;
        el.style.setProperty("--ft-mx", `${(e.clientX - r.left) * k}px`);
        el.style.setProperty("--ft-my", `${(e.clientY - r.top) * k}px`);
    };

    const litText =
        "bg-gradient-to-b from-zinc-950 from-20% to-[var(--ft-accent)] bg-clip-text text-transparent dark:from-white";
    const spotMask = `radial-gradient(circle ${spotlightSize}px at var(--ft-mx, 50%) var(--ft-my, 50%), #000 20%, transparent 100%)`;
    const markStyle: CSSProperties = { ["--ft-mx" as string]: "50%", ["--ft-my" as string]: "50%" };

    return (
        <section
            ref={rootRef}
            style={rootStyle}
            className={`rv-ft-root overflow-hidden bg-white pt-24 text-zinc-900 [--ft-accent:#0a0a0a] [--ft-line:rgba(0,0,0,0.08)] dark:bg-[#050505] dark:text-zinc-100 dark:[--ft-accent:#ffffff] dark:[--ft-line:rgba(255,255,255,0.09)] ${className}`}
        >
            <style>{KEYFRAMES}</style>

            {/* Closing panel */}
            <div className="mx-auto max-w-xl px-0">
                <motion.div
                    {...enter()}
                    className="relative box-border flex h-[460px] flex-col items-center overflow-hidden rounded-[32px] border border-black/[0.08] bg-zinc-50 px-6 pt-[84px] text-center dark:border-white/[0.08] dark:bg-[#070707]"
                >
                    <div
                        aria-hidden="true"
                        className="absolute -bottom-10 -left-[30%] -right-[30%] h-[300px] origin-bottom"
                        style={{
                            transform: "perspective(420px) rotateX(62deg)",
                            backgroundImage: "linear-gradient(var(--ft-line) 1px, transparent 1px), linear-gradient(90deg, var(--ft-line) 1px, transparent 1px)",
                            backgroundSize: "56px 56px",
                            WebkitMaskImage: "linear-gradient(180deg, transparent, #000 45%)",
                            maskImage: "linear-gradient(180deg, transparent, #000 45%)",
                            animation: on ? "rv-ft-grid 2.4s linear infinite" : "none",
                        }}
                    />
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-[10%] top-[228px] h-0.5 rounded-sm"
                        style={{
                            background: "linear-gradient(90deg, transparent, var(--ft-accent), transparent)",
                            boxShadow: "0 0 40px 8px color-mix(in srgb, var(--ft-accent) 30%, transparent)",
                            animation: on ? "rv-ft-glow 5s ease-in-out infinite" : "none",
                        }}
                    />
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-40 h-[140px]"
                        style={{ background: "radial-gradient(ellipse 50% 60% at 50% 50%, color-mix(in srgb, var(--ft-accent) 14%, transparent), transparent 70%)" }}
                    />
                    {on &&
                        sparks.map((x, i) => (
                            <span
                                key={i}
                                aria-hidden="true"
                                className="absolute top-[236px] h-0.5 w-0.5 rounded-full opacity-0"
                                style={{
                                    left: `${x}%`,
                                    background: "var(--ft-accent)",
                                    animation: `rv-ft-rise ${3.2 + (i % 3) * 0.9}s ease-out ${i * 0.55}s infinite`,
                                }}
                            />
                        ))}

                    <h2 className="relative m-0 text-[clamp(34px,5vw,60px)] font-bold leading-[1.02] tracking-[-0.045em]">{title}</h2>
                    <p className="relative mt-4 mb-0 text-base text-zinc-600 dark:text-zinc-400">{description}</p>
                    <div className="relative mt-7 flex flex-wrap justify-center gap-2.5">
                        <SmartLink
                            href={primaryHref}
                            className="inline-flex h-12 items-center gap-2 rounded-full bg-zinc-900 px-[22px] text-sm font-bold text-white no-underline transition-transform duration-200 hover:-translate-y-px dark:bg-zinc-100 dark:text-zinc-900"
                        >
                            {primaryLabel}
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </SmartLink>
                        <SmartLink
                            href={secondaryHref}
                            className="inline-flex h-12 items-center rounded-full border border-black/15 bg-white/60 px-[22px] text-sm font-semibold no-underline transition-transform duration-200 hover:-translate-y-px dark:border-white/[0.16] dark:bg-[#050505]/90 z-50"
                        >
                            {secondaryLabel}
                        </SmartLink>
                    </div>
                </motion.div>
            </div>

            {/* Footer */}
            <motion.footer {...enter(0.1)} className="mx-auto max-w-[1120px] px-6 pt-[88px]">
                <div className="flex flex-wrap justify-between gap-10">
                    <div className="flex max-w-[320px] flex-[1_1_260px] flex-col gap-3">
                        <span className="inline-flex items-center gap-2.5 text-base font-bold">
                            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className="fill-zinc-900 dark:fill-zinc-100">
                                <rect x="3" y="11" width="4" height="10" rx="2" />
                                <rect x="10" y="7" width="4" height="12" rx="2" />
                                <rect x="17" y="3" width="4" height="12" rx="2" />
                            </svg>
                            {brandName}
                        </span>
                        <span className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{brandDescription}</span>
                    </div>
                    {columns.map((col) => (
                        <nav key={col.heading} aria-label={col.heading} className="flex flex-col gap-2.5 text-sm">
                            <span className="font-semibold">{col.heading}</span>
                            {col.links.map((link) => (
                                <SmartLink
                                    key={link.label}
                                    href={link.href}
                                    className="text-zinc-600 no-underline transition-colors duration-200 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                                >
                                    {link.label}
                                </SmartLink>
                            ))}
                        </nav>
                    ))}
                </div>

                <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-black/[0.08] pt-[22px] text-[13px] text-zinc-500 dark:border-white/[0.08]">
                    <span>{copyright}</span>
                </div>
            </motion.footer>

            {/* Spotlight wordmark */}
            <motion.div {...enter(0.2)}>
                <div
                    ref={markRef}
                    aria-hidden="true"
                    onMouseMove={onMove}
                    style={markStyle}
                    className="group relative mt-6 cursor-default select-none whitespace-nowrap text-center text-[clamp(64px,17vw,230px)] font-extrabold leading-[0.86] tracking-[-0.065em]"
                >
                    <span className="block pb-[0.1em] text-zinc-100 [-webkit-text-stroke:1px_rgba(0,0,0,0.08)] dark:text-[#0c0c0c] dark:[-webkit-text-stroke:1px_rgba(255,255,255,0.09)]">
                        {wordmark}
                    </span>
                    {/* Idle light that sweeps across when the cursor is away */}
                    <span
                        className={`absolute inset-0 block pb-[0.1em] opacity-75 transition-opacity duration-300 group-hover:opacity-0 ${litText}`}
                        style={{
                            WebkitMaskImage: "radial-gradient(circle closest-side, #000, transparent)",
                            maskImage: "radial-gradient(circle closest-side, #000, transparent)",
                            WebkitMaskSize: "380px 380px",
                            maskSize: "380px 380px",
                            WebkitMaskRepeat: "no-repeat",
                            maskRepeat: "no-repeat",
                            WebkitMaskPosition: on ? undefined : "50% 50%",
                            maskPosition: on ? undefined : "50% 50%",
                            animation: on ? "rv-ft-idle 7s cubic-bezier(.65,0,.35,1) infinite alternate" : "none",
                        }}
                    >
                        {wordmark}
                    </span>
                    {/* Light that follows the cursor */}
                    <span
                        className={`absolute inset-0 block pb-[0.1em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${litText}`}
                        style={{ WebkitMaskImage: spotMask, maskImage: spotMask }}
                    >
                        {wordmark}
                    </span>
                </div>
            </motion.div>
        </section >
    );
}