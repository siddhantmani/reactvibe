"use client";

import { ReactNode, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import Link from "@/components/HoverPrefetchLink";

// Types and default values

export interface CTADocsAction {
    label: string;
    href: string;
    external?: boolean; // opens in a new tab (e.g. a support or GitHub link)
}

export interface CTADocsSlide {
    label: string; // caption at the bottom-left, e.g. "Beam · Call to action"
    content?: ReactNode; // your own preview; leave out to use a built-in one
}

export const defaultSlides: CTADocsSlide[] = [
    { label: "Beam · Call to action" },
    { label: "Split Flap · Text" },
    { label: "Odometer · Text" },
];

export interface CTADocsProps {
    title?: string; // first line, rises in word by word
    titleMuted?: string; // second line, in the muted colour
    description?: ReactNode; // line under the title
    primaryAction?: CTADocsAction | null;
    secondaryAction?: CTADocsAction | null;
    showHeart?: boolean; // small heart on the secondary button
    slides?: CTADocsSlide[]; // previews that take turns on the right
    slideDuration?: number; // ms each preview stays
    showDivider?: boolean; // the thin line above the section
    animate?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

// Build in Previews

function BeamSlide({ uid }: { uid: string }) {
    return (
        <div className="relative w-[240px] rounded-[18px] bg-white dark:bg-[#0a0a0a]">
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
                <rect x="0.5" y="0.5" rx="17.5" fill="none" className="stroke-neutral-300 dark:stroke-white/15" style={{ width: "calc(100% - 1px)", height: "calc(100% - 1px)" }} />
                <rect
                    x="0.5"
                    y="0.5"
                    rx="17.5"
                    fill="none"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="0.14 0.86"
                    className={`stroke-neutral-950 dark:stroke-neutral-50 beam-${uid}`}
                    style={{ width: "calc(100% - 1px)", height: "calc(100% - 1px)" }}
                />
            </svg>
            <div className="relative flex flex-col items-center gap-1.5 p-[26px] text-center">
                <span className="text-lg font-bold tracking-[-0.02em]">Ship it this weekend</span>
                <span className="text-[12.5px] text-neutral-500 dark:text-neutral-400">It already moves.</span>
                <span className="mt-2 inline-flex h-8 items-center rounded-full bg-neutral-950 px-3.5 text-xs font-bold text-white dark:bg-neutral-50 dark:text-neutral-950">
                    Start building
                </span>
            </div>
        </div>
    );
}

function FlapSlide({ uid }: { uid: string }) {
    return (
        <span className="flex gap-1.5 [perspective:400px]">
            {["V", "I", "B", "E"].map((ch, i) => (
                <span
                    key={ch}
                    className={`flap-${uid} flex h-[62px] w-[46px] items-center justify-center rounded-[9px] border border-neutral-200 bg-[linear-gradient(180deg,#f4f4f5_50%,#ffffff_50%)] text-4xl font-bold dark:border-white/[0.08] dark:bg-[linear-gradient(180deg,#171717_50%,#0a0a0a_50%)]`}
                    style={{ animationDelay: `${i * 0.12}s` }}
                >
                    {ch}
                </span>
            ))}
        </span>
    );
}

function OdometerSlide({ motionOn }: { motionOn: boolean }) {
    const reels = [
        ["0", "4", "8", "1"],
        ["0", "5", "9", "2"],
        ["0", "3", "6", "8"],
    ];
    return (
        <span className="flex text-[72px] font-bold leading-none tracking-[-0.04em] tabular-nums">
            {reels.map((reel, i) => (
                <span key={i} className="h-[1.1em] overflow-hidden">
                    <motion.span
                        className="flex flex-col leading-[1.1em]"
                        initial={motionOn ? { y: "0%" } : { y: "-75%" }}
                        animate={{ y: "-75%" }}
                        transition={motionOn ? { duration: 1.4, delay: 0.25 + i * 0.1, ease: [0.65, 0, 0.35, 1] } : { duration: 0 }}
                    >
                        {reel.map((d, j) => (
                            <span key={j}>{d}</span>
                        ))}
                    </motion.span>
                </span>
            ))}
        </span>
    );
}

// Component

export default function CTADocs({
    title = "Start with one",
    titleMuted = "component.",
    description = "Pick anything from the library. It already moves. Free forever, no signup, no ads.",
    primaryAction = { label: "Browse components", href: "/docs/explore-components" },
    secondaryAction = { label: "Support React Vibe", href: "https://github.com/sponsors/siddhantmani" },
    showHeart = true,
    slides = defaultSlides,
    slideDuration = 3000,
    showDivider = false,
    animate = true,
}: CTADocsProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;

    // Previews take turns, only while the section is on screen
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { amount: 0.3 });
    const [slide, setSlide] = useState(0);
    const count = Math.max(1, slides.length);
    useEffect(() => {
        if (!motionOn || !inView || count < 2) return;
        const t = window.setTimeout(() => setSlide((s) => (s + 1) % count), slideDuration);
        return () => window.clearTimeout(t);
    }, [motionOn, inView, slide, count, slideDuration]);

    // Each part fades up and sharpens from a soft blur when it scrolls into view
    const fade = (delay: number) =>
        motionOn
            ? {
                initial: { opacity: 0, y: 12, filter: "blur(4px)" },
                whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                viewport: { once: true, amount: 0.4 },
                transition: { duration: 0.8, delay, ease: EASE },
            }
            : {};

    // Headline words rise out of a mask. The heading watches the viewport and tells each word when to go.
    let wordIndex = 0;
    const words = (text: string, muted = false) =>
        text.split(" ").map((word, i, all) => {
            const delay = 0.08 + wordIndex++ * 0.06;
            return (
                <span key={`${word}-${i}`}>
                    <span className={`-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-top ${muted ? "text-[#8b8b94] dark:text-[#6b6b73]" : ""}`}>
                        <motion.span
                            className="inline-block"
                            variants={
                                motionOn
                                    ? {
                                        hidden: { y: "110%", filter: "blur(4px)" },
                                        show: { y: "0%", filter: "blur(0px)", transition: { duration: 1, delay, ease: EASE } },
                                    }
                                    : undefined
                            }
                        >
                            {word}
                        </motion.span>
                    </span>
                    {i < all.length - 1 ? " " : null}
                </span>
            );
        });

    const focusRing =
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-neutral-500 dark:focus-visible:ring-offset-[#0a0a0a]";
    const lift = "[transition-property:translate,transform,background-color,color,border-color] duration-200 hover:-translate-y-px";

    const button = (a: CTADocsAction, primary: boolean) => {
        const className = `inline-flex h-[42px] items-center gap-2 rounded-[11px] px-4 text-[13.5px] font-semibold no-underline ${lift} ${focusRing} ${primary
                ? "bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-white"
                : "border border-neutral-300 text-neutral-950 hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-50 dark:hover:bg-white/[0.06]"
            }`;
        const inner = (
            <>
                {!primary && showHeart && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
                    </svg>
                )}
                {a.label}
                {primary && (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                )}
            </>
        );
        // External links are plain anchors; internal ones keep prefetch-on-hover
        return a.external ? (
            <a key={a.label} href={a.href} target="_blank" rel="noopener noreferrer" className={className}>
                {inner}
            </a>
        ) : (
            <Link key={a.label} href={a.href} className={className}>
                {inner}
            </Link>
        );
    };

    const current = slides[slide] ?? slides[0];
    const builtIn = [<BeamSlide key="b" uid={uid} />, <FlapSlide key="f" uid={uid} />, <OdometerSlide key="o" motionOn={motionOn} />];

    return (
        <section
            ref={ref}
            className={`text-neutral-950 dark:text-neutral-50 ${showDivider ? "border-t border-neutral-200 pt-10 dark:border-white/10" : ""}`}
        >
            <style>{`
                @keyframes beam-${uid} { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
                @keyframes flap-${uid} { 0%, 62% { transform: rotateX(0); } 74% { transform: rotateX(-90deg); } 75% { transform: rotateX(90deg); } 88%, 100% { transform: rotateX(0); } }
                .beam-${uid} { animation: beam-${uid} 4.5s linear infinite; }
                .flap-${uid} { animation: flap-${uid} 3s ease-in-out infinite; }
                @media (prefers-reduced-motion: reduce) { .beam-${uid}, .flap-${uid} { animation: none !important; } }
            `}</style>

            <motion.div
                className="flex flex-wrap items-stretch gap-2 rounded-[26px] border border-neutral-200 bg-neutral-50 p-2 dark:border-white/[0.08] dark:bg-[#101010]"
                {...fade(0)}
            >
                {/* Left: message and actions */}
                <div className="flex flex-[1_1_360px] flex-col justify-center gap-3 px-7 py-8">
                    <motion.h2
                        className="m-0 text-[clamp(30px,3.6vw,42px)] font-semibold leading-[1.04] tracking-[-0.045em]"
                        {...(motionOn ? { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.4 } } : {})}
                    >
                        {title && words(title)}
                        {titleMuted && (
                            <>
                                <br />
                                {words(titleMuted, true)}
                            </>
                        )}
                    </motion.h2>

                    {description && (
                        <motion.p className="m-0 max-w-[32rem] text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400" {...fade(0.34)}>
                            {description}
                        </motion.p>
                    )}

                    {(primaryAction || secondaryAction) && (
                        <motion.div className="mt-2.5 flex flex-wrap gap-2" {...fade(0.4)}>
                            {primaryAction && button(primaryAction, true)}
                            {secondaryAction && button(secondaryAction, false)}
                        </motion.div>
                    )}
                </div>

                {/* Right: live previews taking turns */}
                <div
                    aria-hidden="true"
                    className="relative min-h-[280px] flex-[1_1_380px] overflow-hidden rounded-[20px] border border-neutral-200 bg-white bg-[radial-gradient(rgba(0,0,0,0.07)_1px,transparent_1px)] [background-size:20px_20px] dark:border-white/[0.08] dark:bg-[#0c0c0c] dark:bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)]"
                >
                    <AnimatePresence mode="popLayout" initial={false}>
                        <motion.div
                            key={slide}
                            className="absolute inset-0 flex items-center justify-center"
                            initial={motionOn ? { opacity: 0, filter: "blur(8px)", scale: 0.98 } : false}
                            animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                            exit={motionOn ? { opacity: 0, filter: "blur(8px)", scale: 0.98 } : { opacity: 0 }}
                            transition={{ duration: 0.5, ease: EASE }}
                        >
                            {current?.content ?? builtIn[slide % builtIn.length]}
                        </motion.div>
                    </AnimatePresence>

                    {/* Caption and progress */}
                    <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={slide}
                                className="font-mono text-[11.5px] leading-6 text-neutral-500 dark:text-neutral-400"
                                initial={motionOn ? { opacity: 0, y: 4 } : false}
                                animate={{ opacity: 1, y: 0 }}
                                exit={motionOn ? { opacity: 0, y: -4 } : { opacity: 0 }}
                                transition={{ duration: 0.25 }}
                            >
                                {current?.label}
                            </motion.span>
                        </AnimatePresence>
                        <span className="flex gap-[5px]">
                            {slides.map((s, i) => (
                                <span
                                    key={s.label}
                                    className={`h-1.5 rounded-[3px] transition-[width,background-color] duration-300 ${i === slide ? "w-[18px] bg-neutral-950 dark:bg-neutral-50" : "w-1.5 bg-neutral-300 dark:bg-white/20"
                                        }`}
                                />
                            ))}
                        </span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}