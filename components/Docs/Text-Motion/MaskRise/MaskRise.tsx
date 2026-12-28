"use client";

import { ElementType, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export type MaskRiseTrigger = "view" | "loop" | "hover";
export type MaskRiseSplit = "word" | "char";

export interface MaskRiseProps {
    text?: string;
    as?: ElementType; // "h1", "h2", "p", "span"…
    className?: string;

    // Reveal
    splitBy?: MaskRiseSplit; // "word" = each word rises, "char" = each letter rises
    direction?: "up" | "down"; // rise up from below, or drop down from above
    duration?: number; // seconds for one piece to rise
    stagger?: number; // seconds between pieces
    delay?: number; // seconds before the first piece
    blur?: boolean; // pieces sharpen from a slight blur as they rise
    rotate?: boolean; // pieces tilt slightly as they rise, then straighten

    // When it plays
    trigger?: MaskRiseTrigger; // "view" = once when seen, "loop" = rise, hold, rise out, repeat, "hover" = replays on hover
    holdTime?: number; // seconds the text stays before rising out (loop only)

    animate?: boolean;
}

export default function MaskRise({
    text = "Every word rises into place",
    as: Tag = "h1",
    className = "text-5xl font-bold tracking-tight",

    splitBy = "word",
    direction = "up",
    duration = 0.8,
    stagger = 0.08,
    delay = 0.1,
    blur = false,
    rotate = false,

    trigger = "view",
    holdTime = 2,

    animate = true,
}: MaskRiseProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const rootRef = useRef<HTMLElement>(null);
    const inView = useInView(rootRef, { once: true, amount: 0.5 });
    const [replay, setReplay] = useState(0);

    // Words, each split into pieces (the whole word, or its letters)
    const words = useMemo(() => text.split(" ").filter(Boolean), [text]);
    const pieceCount = splitBy === "char" ? words.join("").length : words.length;

    const below = direction === "up" ? "110%" : "-110%";
    const above = direction === "up" ? "-110%" : "110%";
    const ease = [0.65, 0, 0.35, 1] as const;

    // One shared cycle for every piece in "loop", so the stagger stays the same on every pass
    const outTime = pieceCount * stagger + duration; // time for the whole line to rise in, or out
    const cycle = outTime * 2 + holdTime;

    const pieceMotion = (order: number) => {
        const hidden = {
            y: below,
            ...(blur ? { filter: "blur(6px)" } : {}),
            ...(rotate ? { rotate: direction === "up" ? 6 : -6 } : {}),
        };
        const shown = { y: "0%", ...(blur ? { filter: "blur(0px)" } : {}), ...(rotate ? { rotate: 0 } : {}) };
        const start = delay + order * stagger;

        if (!motionOn) return { initial: false as const, animate: shown };

        if (trigger === "loop") {
            // In → hold → out through the top → wait for the line to finish → repeat
            const tIn = duration / cycle;
            const tHold = (outTime + holdTime) / cycle;
            const tOut = (outTime + holdTime + duration) / cycle;
            return {
                initial: hidden,
                animate: inView
                    ? {
                        y: [below, "0%", "0%", above, above],
                        ...(blur ? { filter: ["blur(6px)", "blur(0px)", "blur(0px)", "blur(6px)", "blur(6px)"] } : {}),
                        ...(rotate ? { rotate: [direction === "up" ? 6 : -6, 0, 0, direction === "up" ? -6 : 6, direction === "up" ? -6 : 6] } : {}),
                    }
                    : hidden,
                transition: { duration: cycle, times: [0, tIn, tHold, tOut, 1], ease, delay: start, repeat: Infinity },
            };
        }

        return {
            initial: hidden,
            animate: inView ? shown : hidden,
            transition: { duration, delay: start, ease },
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
                        {/* Each word sits in its own window; padding keeps g, y and p from being cut off */}
                        <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                            {splitBy === "word" ? (
                                <motion.span className="inline-block" {...pieceMotion(order++)}>
                                    {word}
                                </motion.span>
                            ) : (
                                Array.from(word).map((ch, ci) => (
                                    <motion.span key={ci} className="inline-block" {...pieceMotion(order++)}>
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