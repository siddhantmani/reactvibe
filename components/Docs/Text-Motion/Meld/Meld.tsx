"use client";

import { ElementType, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";

// The words that melt into one another, in order
export const defaultWords = ["Imagine", "Create", "Ship"];

export interface MeldProps {
    words?: string[];
    as?: ElementType; // "h1", "h2", "p", "span"…
    className?: string;
    colors?: string[]; // one colour per word, used in turn ([] = the text colour)
    align?: "left" | "center" | "right";

    // Melt
    holdTime?: number; // seconds each word stays still
    meltTime?: number; // seconds for one word to melt into the next
    blur?: number; // how soft the letters get mid-melt, in px
    gooey?: boolean; // true = liquid, letters stick together as they melt; false = a soft blur crossfade
    loop?: boolean; // false stops on the last word
    startOnView?: boolean;

    animate?: boolean;
}

export default function Meld({
    words = defaultWords,
    as: Tag = "h1",
    className = "text-6xl font-bold tracking-tight",
    colors = ["", "#f472b6", "#38bdf8"],
    align = "center",

    holdTime = 1.6,
    meltTime = 1,
    blur = 10,
    gooey = true,
    loop = true,
    startOnView = true,

    animate = true,
}: MeldProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const rootRef = useRef<HTMLElement>(null);
    const inView = useInView(rootRef, { once: true, amount: 0.5 });
    const ready = !startOnView || inView;
    const [index, setIndex] = useState(0);

    // Next word after each hold
    useEffect(() => {
        if (!motionOn || !ready || words.length < 2) return;
        if (!loop && index === words.length - 1) return;
        const id = setTimeout(() => setIndex((i) => (i + 1) % words.length), (holdTime + meltTime / 2) * 1000);
        return () => clearTimeout(id);
    }, [motionOn, ready, index, words.length, holdTime, meltTime, loop]);

    // The liquid filter is only on while words are melting. At rest it would make letter edges
    // jagged (it turns soft edges hard), so resting words stay perfectly smooth.
    const [melting, setMelting] = useState(false);
    const first = useRef(true);
    useEffect(() => {
        if (first.current) {
            first.current = false;
            return;
        }
        setMelting(true);
        const id = setTimeout(() => setMelting(false), meltTime * 1000 + 50);
        return () => clearTimeout(id);
    }, [index, meltTime]);

    const word = words[index % Math.max(1, words.length)] ?? "";
    const colorFor = (i: number) => (colors.length ? colors[i % colors.length] : "") || undefined;
    const justify = align === "left" ? "start" : align === "right" ? "end" : "center";

    return (
        <motion.div
            className="inline-block"
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* The liquid effect: everything that is more than half see-through vanishes and the rest
                turns solid, so two blurred words merge into one shape instead of just overlapping */}
            {gooey && motionOn && (
                <svg aria-hidden="true" width="0" height="0" className="absolute">
                    <filter id={`meld-${uid}`}>
                        <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140" />
                    </filter>
                </svg>
            )}

            <Tag ref={rootRef} className={className}>
                <span className="sr-only">{words.join(", ")}</span>
                <span
                    aria-hidden="true"
                    className="inline-grid"
                    style={{ justifyItems: justify, filter: gooey && motionOn && melting ? `url(#meld-${uid})` : undefined }}
                >
                    {/* Every word sits invisibly in the same spot, so the space is always as wide as the longest */}
                    {words.map((w, i) => (
                        <span key={`size-${i}`} className="invisible whitespace-nowrap" style={{ gridArea: "1 / 1" }}>
                            {w}
                        </span>
                    ))}

                    <AnimatePresence initial={false}>
                        <motion.span
                            key={`${index}-${word}`}
                            className="whitespace-nowrap"
                            style={{ gridArea: "1 / 1", color: colorFor(index) }}
                            initial={motionOn ? { opacity: 0, filter: `blur(${blur}px)` } : false}
                            animate={{ opacity: 1, filter: "blur(0px)" }}
                            exit={motionOn ? { opacity: 0, filter: `blur(${blur}px)` } : undefined}
                            transition={{ duration: meltTime, ease: "easeInOut" }}
                        >
                            {word}
                        </motion.span>
                    </AnimatePresence>
                </span>
            </Tag>
        </motion.div>
    );
}