"use client";

import { CSSProperties, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, Variants } from "framer-motion";
import HoverPrefetchLink from "@/components/HoverPrefetchLink";


// Types and default data
export interface LogoCascadeLogo {
    name: string; // also the accessible label
    mark?: string; // SVG path "d" drawn in a 24×24 box, filled
    image?: string; // or an image URL instead of name + mark (use a monochrome SVG)
    className?: string; // font styling for the wordmark
}

export interface LogoCascadeAction {
    label: string;
    href: string;
}

export interface LogoCascadeRating {
    score: string; // e.g. "4.9"
    text: string; // e.g. "from 1,200+ reviews"
    stars?: number; // 0 to 5
}

// Made-up brands. Replace with your customers' logos.
export const defaultCascadeLogos: LogoCascadeLogo[] = [
    { name: "Arcline", mark: "M4 18a8 8 0 0116 0h-3.2a4.8 4.8 0 00-9.6 0z", className: "text-xl font-semibold tracking-[-0.03em]" },
    { name: "Halcyon", mark: "M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z", className: "font-serif text-[25px]" },
    { name: "Kitecraft", mark: "M12 2l7 9-7 11-7-11z", className: "font-mono text-[15px] font-medium uppercase tracking-[0.1em]" },
    { name: "Meridian", mark: "M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zm3 4v8h2.5v-5l1.5 3 1.5-3v5H16V8h-2.5L12 11 10.5 8z", className: "text-xl font-bold tracking-[-0.02em]" },
    { name: "driftwood", mark: "M3 14c3-4 6-4 9 0s6 4 9 0v3c-3 4-6 4-9 0s-6-4-9 0z", className: "text-[21px] font-semibold italic tracking-[-0.03em]" },
    { name: "Orbita", mark: "M12 4a8 8 0 110 16 8 8 0 010-16zm0 3.2a4.8 4.8 0 100 9.6 4.8 4.8 0 000-9.6z", className: "text-[17px] font-extrabold uppercase tracking-[0.14em]" },
    { name: "Nimbus", mark: "M7 18a4 4 0 01-.6-8 6 6 0 0111.4 1.6A3.3 3.3 0 0117.5 18z", className: "text-[21px] font-medium tracking-[-0.02em]" },
    { name: "Fernway", mark: "M20 4C10 4 4 9 4 20c3-6 7-9 12-10-4 2-7 5-8 9 8-1 12-6 12-15z", className: "text-xl font-semibold tracking-[-0.02em]" },
    { name: "Quillstack", mark: "M4 20l3-1 11-11-2-2L5 17zm13-15l2 2 1.5-1.5-2-2z", className: "font-serif text-2xl italic" },
    { name: "Voltaic", mark: "M13 2L5 13.5h5.5L9.5 22l8-11.5H12z", className: "text-xl font-bold tracking-[-0.04em]" },
    { name: "paperplane", mark: "M21 3L3 10.5l6.5 2.5L12 20l2.5-5.5z", className: "font-mono text-[15px] font-medium lowercase" },
    { name: "Tessel", mark: "M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 3.5L16.5 13 20 16.5 16.5 20z", className: "text-xl font-semibold tracking-[-0.02em]" },
];

export const defaultCascadeFaces: [string, string][] = [
    ["#fda4af", "#f43f5e"],
    ["#93c5fd", "#4f46e5"],
    ["#86efac", "#0d9488"],
    ["#fcd34d", "#f97316"],
];

export const defaultCascadeRating: LogoCascadeRating = { score: "4.9", text: "from 1,200+ reviews", stars: 5 };
export const defaultCascadePrimaryAction: LogoCascadeAction = { label: "Get started free", href: "/docs" };
export const defaultCascadeSecondaryAction: LogoCascadeAction = { label: "Talk to us", href: "/contact" };

export interface LogoCascadeProps {
    rating?: LogoCascadeRating | null;
    faces?: [string, string][];
    title?: string;
    titleHighlight?: string;
    description?: string;
    primaryAction?: LogoCascadeAction | null;
    secondaryAction?: LogoCascadeAction | null;
    caption?: string;
    logos?: LogoCascadeLogo[];
    columns?: number;
    swapInterval?: number;
    pauseOnHover?: boolean;
    showFrame?: boolean;
    accentColor?: string;
    scrollX?: boolean;
    width?: number;
    height?: number;
    animateIn?: boolean;
    className?: string;
}

const STAR = "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z";

// Component
export default function LogoCascade({
    rating = defaultCascadeRating,
    faces = defaultCascadeFaces,
    title = "The toolkit trusted by teams who",
    titleHighlight = "ship",
    description = "Join the product teams building faster, better-looking interfaces with React Vibe.",
    primaryAction = defaultCascadePrimaryAction,
    secondaryAction = defaultCascadeSecondaryAction,
    caption = "Powering 1,200+ product teams",
    logos = defaultCascadeLogos,
    columns = 6,
    swapInterval = 1500,
    pauseOnHover = true,
    showFrame = true,
    accentColor = "#4f46e5",
    scrollX = true,
    width = 1280,
    height = 760,
    animateIn = true,
    className = "",
}: LogoCascadeProps) {
    const uid = useId().replace(/:/g, "");
    const reduceMotion = useReducedMotion();
    const reduced = !!reduceMotion;
    const animate = animateIn && !reduced;
    const ease = [0.22, 1, 0.36, 1] as const;

    // logo swapping 
    const cols = Math.max(1, Math.min(columns, logos.length));
    const [shown, setShown] = useState<number[]>(() => Array.from({ length: cols }, (_, i) => i));
    useEffect(() => setShown(Array.from({ length: cols }, (_, i) => i)), [cols, logos.length]);

    const paused = useRef(false);
    const nextLogo = useRef(cols);
    const cellTurn = useRef(0);
    useEffect(() => {
        if (reduced || logos.length <= cols) return;
        // Cells swap one at a time in a scattered order, so it never feels like a row sliding
        const order = Array.from({ length: cols }, (_, i) => (i * 3 + 2) % cols);
        const iv = setInterval(() => {
            if (paused.current || document.hidden) return;
            const cell = order[cellTurn.current % order.length] ?? 0;
            cellTurn.current += 1;
            setShown((s) => {
                const next = s.slice();
                let n = nextLogo.current % logos.length;
                while (next.indexOf(n) >= 0) n = (n + 1) % logos.length;
                nextLogo.current = n + 1;
                next[cell] = n;
                return next;
            });
        }, Math.max(400, swapInterval));
        return () => clearInterval(iv);
    }, [reduced, logos.length, cols, swapInterval]);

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
    const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.055 } } };
    const underline: Variants = {
        hidden: animate ? { strokeDashoffset: 1 } : { strokeDashoffset: 0 },
        show: { strokeDashoffset: 0, transition: { duration: 1, delay: 0.75, ease: [0.65, 0, 0.35, 1] } },
    };

    const words = title.split(" ").filter(Boolean);
    const vars = {
        ["--lc-accent" as string]: accentColor,
        ["--lc-accent-dark" as string]: `color-mix(in srgb, ${accentColor} 65%, white)`,
    } as CSSProperties;

    return (
        <div className={`bg-white dark:bg-[#050506] overflow-hidden transition-colors duration-300 ${className}`} style={vars}>
            <style>{`
                .lc-${uid} .lc-ul { stroke: var(--lc-accent) }
                .dark .lc-${uid} .lc-ul, .lc-${uid}.dark .lc-ul { stroke: var(--lc-accent-dark) }
            `}</style>

            <div ref={scrollRef} className={scrollX ? "w-full overflow-x-auto flex" : "w-full"}>
                <section
                    className={`lc-${uid} relative isolate flex flex-col justify-center overflow-hidden mx-auto pb-14 pt-16 ${scrollX ? "shrink-0" : "w-full"} text-neutral-950 dark:text-zinc-100`}
                    style={{ ...(scrollX ? { width } : {}), minHeight: height }}
                >
                    {/* Light from the top and frame lines */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                        <div className="absolute left-1/2 top-[-300px] -ml-[550px] h-[620px] w-[1100px] rounded-full" style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--lc-accent) 10%, transparent), transparent)" }} />
                        {showFrame && <div className="absolute inset-y-0 left-6 right-6 mx-auto max-w-[1120px] border-x border-black/5 dark:border-white/5" />}
                    </div>

                    {/* Copy */}
                    <motion.div className="relative flex flex-col items-center px-6 text-center" variants={group} initial="hidden" animate="show">
                        {rating && (
                            <motion.div
                                variants={item}
                                className="inline-flex h-[34px] items-center gap-3 rounded-full border border-black/[0.07] bg-white/90 pl-[5px] pr-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:border-white/[0.08] dark:bg-white/[0.03] dark:shadow-none"
                            >
                                {faces.length > 0 && (
                                    <span className="flex">
                                        {faces.map((f, i) => (
                                            <span
                                                key={i}
                                                className={`h-6 w-6 rounded-full border-2 border-white dark:border-[#050506] ${i ? "-ml-[7px]" : ""}`}
                                                style={{ background: `linear-gradient(135deg, ${f[0]}, ${f[1]})` }}
                                            />
                                        ))}
                                    </span>
                                )}
                                <span className="inline-flex gap-px" aria-hidden="true">
                                    {Array.from({ length: Math.max(0, Math.min(5, rating.stars ?? 5)) }).map((_, i) => (
                                        <motion.svg
                                            key={i}
                                            width="13"
                                            height="13"
                                            viewBox="0 0 24 24"
                                            fill="#f5b400"
                                            initial={animate ? { opacity: 0, scale: 0.4, rotate: -30 } : false}
                                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                            transition={{ duration: 0.5, delay: 0.25 + i * 0.07, ease }}
                                        >
                                            <path d={STAR} />
                                        </motion.svg>
                                    ))}
                                </span>
                                <span className="text-[13px] text-neutral-600 dark:text-zinc-400">
                                    <span className="font-semibold text-neutral-950 dark:text-zinc-100">{rating.score}</span> {rating.text}
                                </span>
                            </motion.div>
                        )}

                        <h1 className="mt-[26px] max-w-[14ch] text-[clamp(42px,6.4vw,78px)] font-semibold leading-none tracking-[-0.055em]">
                            {words.map((w, i) => (
                                <motion.span key={i} variants={item} className="inline-block">
                                    {w}
                                    {"\u00a0"}
                                </motion.span>
                            ))}
                            {titleHighlight && (
                                <motion.span variants={item} className="relative inline-block">
                                    {titleHighlight}
                                    {/* Hand-drawn underline that draws in */}
                                    {/* <svg aria-hidden="true" viewBox="0 0 200 24" preserveAspectRatio="none" className="absolute -left-[4%] -bottom-[0.16em] h-[0.3em] w-[108%] overflow-visible">
                                        <motion.path
                                            className="lc-ul"
                                            d="M4 16 C 40 6, 90 4, 130 8 S 180 14, 196 9"
                                            fill="none"
                                            strokeWidth="7"
                                            strokeLinecap="round"
                                            pathLength={1}
                                            strokeDasharray="1 1"
                                            variants={underline}
                                        />
                                    </svg> */}
                                </motion.span>
                            )}
                        </h1>

                        {description && (
                            <motion.p variants={item} className="mt-[26px] max-w-[31rem] text-[17px] leading-relaxed text-neutral-600 dark:text-zinc-400">
                                {description}
                            </motion.p>
                        )}

                        {(primaryAction || secondaryAction) && (
                            <motion.div variants={item} className="mt-[30px] flex flex-wrap justify-center gap-2.5">
                                {primaryAction && (
                                    <HoverPrefetchLink
                                        href={primaryAction.href}
                                        className="group relative inline-flex h-[46px] items-center gap-2 overflow-hidden rounded-xl bg-neutral-950 pl-5 pr-[18px] text-[15px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_26px_-12px_rgba(0,0,0,0.45)] [transition-property:translate,transform,background-color,color,border-color] duration-300 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--lc-accent)] dark:bg-zinc-100 dark:text-neutral-950 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_10px_26px_-12px_color-mix(in_srgb,var(--lc-accent)_50%,transparent)]"
                                    >
                                        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.3)_50%,transparent_65%)] transition-transform duration-700 group-hover:translate-x-[120%] dark:bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.55)_50%,transparent_65%)]" />
                                        {primaryAction.label}
                                        <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-[3px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                        </svg>
                                    </HoverPrefetchLink>
                                )}
                                {secondaryAction && (
                                    <HoverPrefetchLink
                                        href={secondaryAction.href}
                                        className="inline-flex h-[46px] items-center rounded-xl border border-black/[0.12] bg-white/90 px-[18px] text-[15px] font-medium [transition-property:translate,transform,background-color,color,border-color] duration-300 hover:-translate-y-px hover:border-black/25 hover:bg-black/[0.02] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--lc-accent)] dark:border-white/[0.14] dark:bg-white/[0.03] dark:hover:border-white/[0.28]"
                                    >
                                        {secondaryAction.label}
                                    </HoverPrefetchLink>
                                )}
                            </motion.div>
                        )}
                    </motion.div>

                    {/* Logo ticker */}
                    <motion.div
                        className="relative mx-auto mt-16 w-[calc(100%-48px)] max-w-[1120px]"
                        initial={animate ? { opacity: 0, y: 12, filter: "blur(4px)" } : false}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 1, delay: 0.68, ease }}
                    >
                        {caption && (
                            <div className="mb-[18px] flex items-center gap-4 font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-neutral-400 dark:text-zinc-500">
                                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-black/[0.12] dark:to-white/[0.14]" />
                                {caption}
                                <span className="h-px flex-1 bg-gradient-to-r from-black/[0.12] to-transparent dark:from-white/[0.14]" />
                            </div>
                        )}
                        <ul
                            onMouseEnter={() => (paused.current = pauseOnHover)}
                            onMouseLeave={() => (paused.current = false)}
                            aria-label="Customer logos"
                            className="grid border-y border-black/[0.07] dark:border-white/[0.08]"
                            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
                        >
                            {shown.map((li, i) => {
                                const logo = logos[li];
                                if (!logo) return null;
                                return (
                                    <li
                                        key={i}
                                        className={`group relative h-24 overflow-hidden transition-colors duration-300 hover:bg-black/[0.018] dark:hover:bg-white/[0.03] ${i ? "border-l border-black/[0.07] dark:border-white/[0.08]" : ""}`}
                                    >
                                        <AnimatePresence initial={false}>
                                            <motion.span
                                                key={logo.name}
                                                className="absolute inset-0 flex items-center justify-center"
                                                initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                                exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
                                                transition={{ duration: 0.75, ease }}
                                            >
                                                <span className="flex items-center gap-2 text-neutral-600 opacity-75 transition-[opacity,color] duration-300 group-hover:text-neutral-950 group-hover:opacity-100 dark:text-zinc-400 dark:group-hover:text-zinc-100">
                                                    {logo.image ? (
                                                        // eslint-disable-next-line @next/next/no-img-element
                                                        <img src={logo.image} alt={logo.name} className="h-7 w-auto max-w-[80%] object-contain dark:invert" />
                                                    ) : (
                                                        <>
                                                            {logo.mark && (
                                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                                                    <path d={logo.mark} />
                                                                </svg>
                                                            )}
                                                            <span className={logo.className}>{logo.name}</span>
                                                        </>
                                                    )}
                                                </span>
                                            </motion.span>
                                        </AnimatePresence>
                                    </li>
                                );
                            })}
                        </ul>
                    </motion.div>
                </section>
            </div>
        </div>
    );
}