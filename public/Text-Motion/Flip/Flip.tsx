"use client";

import { ElementType, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export type FlipTrigger = "view" | "loop" | "hover";
export type FlipAxis = "x" | "y";
export type FlipSplit = "char" | "word";

export interface FlipProps {
    text?: string;
    as?: ElementType; // "h1", "h2", "p", "span"…
    className?: string;

    // Flip
    splitBy?: FlipSplit; // "char" = each letter flips, "word" = each word flips
    axis?: FlipAxis; // "x" = flips up like a card lifting, "y" = turns like a door
    angle?: number; // starting angle in degrees (90 = lying flat, edge-on)
    hinge?: "bottom" | "center" | "top"; // where each piece pivots (axis "x")
    perspective?: number; // px; lower = stronger 3D depth
    duration?: number; // seconds for one piece to flip
    stagger?: number; // seconds between pieces
    delay?: number; // seconds before the first piece
    spring?: boolean; // a little overshoot as each piece lands

    // When it plays
    trigger?: FlipTrigger; // "view" = once when seen, "loop" = flip in, hold, flip away, repeat, "hover" = replays on hover
    holdTime?: number; // seconds the text stays before flipping away (loop)

    animate?: boolean;
}

export default function Flip({
    text = "Flip into view",
    as: Tag = "h1",
    className = "text-6xl font-bold tracking-tight",

    splitBy = "char",
    axis = "x",
    angle = 90,
    hinge = "bottom",
    perspective = 600,
    duration = 0.7,
    stagger = 0.05,
    delay = 0.1,
    spring = true,

    trigger = "view",
    holdTime = 2,

    animate = true,
}: FlipProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const rootRef = useRef<HTMLElement>(null);
    const inView = useInView(rootRef, { once: true, amount: 0.5 });
    const [replay, setReplay] = useState(0);

    const words = useMemo(() => text.split(" ").filter(Boolean), [text]);
    const pieceCount = splitBy === "char" ? words.join("").length : words.length;

    const rot = axis === "x" ? "rotateX" : "rotateY";
    const start = axis === "x" ? -angle : angle; // lying back (x) or turned away (y)
    const away = -start; // keeps turning the same way when it leaves
    const origin = axis === "y" ? "50% 50%" : hinge === "top" ? "50% 0%" : hinge === "center" ? "50% 50%" : "50% 100%";

    const landEase = spring ? ([0.34, 1.4, 0.64, 1] as const) : ([0.22, 1, 0.36, 1] as const);
    const lineTime = pieceCount * stagger + duration; // the whole line flipping in, or out
    const cycle = lineTime * 2 + holdTime;

    const pieceMotion = (order: number) => {
        const hidden = { [rot]: start, opacity: 0 };
        const shown = { [rot]: 0, opacity: 1 };
        const begin = delay + order * stagger;
        if (!motionOn) return { initial: false as const, animate: shown };

        if (trigger === "loop") {
            const tIn = duration / cycle;
            const tHold = (lineTime + holdTime) / cycle;
            const tOut = (lineTime + holdTime + duration) / cycle;
            return {
                initial: hidden,
                animate: inView ? { [rot]: [start, 0, 0, away, away], opacity: [0, 1, 1, 0, 0] } : hidden,
                transition: { duration: cycle, times: [0, tIn, tHold, tOut, 1], ease: "easeInOut" as const, delay: begin, repeat: Infinity },
            };
        }
        return {
            initial: hidden,
            animate: inView ? shown : hidden,
            transition: { [rot]: { duration, delay: begin, ease: landEase }, opacity: { duration: duration * 0.4, delay: begin } },
        };
    };

    let order = 0;

    return (
        <motion.div
            className="inline-block"
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={trigger === "hover" && motionOn ? () => setReplay((r) => r + 1) : undefined}
        >
            <Tag ref={rootRef} className={className} aria-label={text}>
                {words.map((word, wi) => (
                    <span key={`${wi}-${replay}`} aria-hidden="true">
                        <span className="inline-block whitespace-nowrap" style={{ perspective }}>
                            {splitBy === "word" ? (
                                <motion.span className="inline-block" style={{ transformOrigin: origin, backfaceVisibility: "hidden" }} {...pieceMotion(order++)}>
                                    {word}
                                </motion.span>
                            ) : (
                                Array.from(word).map((ch, ci) => (
                                    <motion.span
                                        key={ci}
                                        className="inline-block"
                                        style={{ transformOrigin: origin, backfaceVisibility: "hidden" }}
                                        {...pieceMotion(order++)}
                                    >
                                        {ch}
                                    </motion.span>
                                ))
                            )}
                        </span>
                        {wi < words.length - 1 && " "}
                    </span>
                ))}
            </Tag>
        </motion.div>
    );
}