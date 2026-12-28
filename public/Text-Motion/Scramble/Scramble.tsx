"use client";

import { ElementType, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { IBM_Plex_Mono } from "next/font/google";

export type ScrambleTrigger = "view" | "mount" | "hover" | "loop";
export type ScrambleDirection = "left" | "right" | "center" | "random";

const titleFont = IBM_Plex_Mono({
    weight: '700',
    subsets: ['latin']
});


export const defaultGlyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=<>/0123456789";

export interface ScrambleProps {
    text?: string;
    as?: ElementType; // "h1", "h2", "p", "span"…
    className?: string;

    // Scramble
    glyphs?: string; // characters shown while scrambling
    speed?: number; // characters resolved per second
    scrambleTime?: number; // seconds of pure scrambling before letters start to settle
    flickerRate?: number; // ms between glyph changes
    direction?: ScrambleDirection; // the order letters settle in
    scrambleColor?: string; // colour of unsettled letters ("" = same as the text)

    // When it plays
    trigger?: ScrambleTrigger; // "view" = when scrolled into view, "hover" = on hover, "loop" = again and again
    delay?: number; // seconds before it starts
    loopDelay?: number; // seconds between loops (trigger "loop")
    onComplete?: () => void;

    animate?: boolean;
}

export default function Scramble({
    text = "Decrypting the future",
    as: Tag = "h1",
    className = "text-5xl font-bold tracking-tight",

    glyphs = defaultGlyphs,
    speed = 14,
    scrambleTime = 0.3,
    flickerRate = 50,
    direction = "left",
    scrambleColor = "",

    trigger = "view",
    delay = 0.2,
    loopDelay = 2.5,
    onComplete,

    animate = true,
}: ScrambleProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const rootRef = useRef<HTMLElement>(null);
    const inView = useInView(rootRef, { once: true, amount: 0.5 });

    // The order letters settle in: rank[i] = when letter i settles (0 = first)
    const ranks = useMemo(() => {
        const idx = Array.from(text, (_, i) => i);
        const n = idx.length;
        let order: number[];
        if (direction === "right") order = idx.slice().reverse();
        else if (direction === "center") order = idx.slice().sort((a, b) => Math.abs(a - (n - 1) / 2) - Math.abs(b - (n - 1) / 2));
        else if (direction === "random") {
            // Same "random" order on server and client, so nothing jumps on load
            order = idx.slice().sort((a, b) => ((a * 9301 + 49297) % 233280) - ((b * 9301 + 49297) % 233280));
        } else order = idx;
        const r: number[] = new Array(n);
        order.forEach((charIndex, rank) => (r[charIndex] = rank));
        return r;
    }, [text, direction]);

    // settled = how many letters have settled. Before playing, "hover" shows the plain text;
    // the others start fully scrambled so the real text never flashes first.
    const [settled, setSettled] = useState(motionOn && trigger !== "hover" ? 0 : text.length);
    const [tick, setTick] = useState(0);
    const running = useRef(false);
    const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

    const clear = () => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
    };

    const play = useCallback(
        (startDelay: number) => {
            if (!motionOn || running.current) return;
            running.current = true;
            clear();
            timers.current.push(
                setTimeout(() => {
                    const started = performance.now();
                    setSettled(0);
                    const id = setInterval(() => {
                        const t = (performance.now() - started) / 1000;
                        const done = Math.max(0, Math.floor((t - scrambleTime) * speed));
                        setTick((x) => x + 1);
                        setSettled(Math.min(text.length, done));
                        if (done >= text.length) {
                            clearInterval(id);
                            running.current = false;
                            onComplete?.();
                            if (trigger === "loop") timers.current.push(setTimeout(() => play(0), loopDelay * 1000));
                        }
                    }, flickerRate);
                    timers.current.push(id as unknown as ReturnType<typeof setTimeout>);
                }, startDelay * 1000)
            );
        },
        [motionOn, scrambleTime, speed, text.length, flickerRate, trigger, loopDelay, onComplete]
    );

    // Start on mount, when scrolled into view, or for looping
    useEffect(() => {
        if (!motionOn) {
            setSettled(text.length);
            return;
        }
        if (trigger === "mount") play(delay);
        else if ((trigger === "view" || trigger === "loop") && inView) play(delay);
    }, [motionOn, trigger, inView, delay, play, text.length]);

    // Stop everything when unmounted or when the text changes
    useEffect(
        () => () => {
            clear();
            running.current = false;
        },
        [text]
    );

    // Before the first flicker the glyphs are fixed, so server and browser render the same thing
    const randomGlyph = (i: number) =>
        tick === 0 ? glyphs[(i * 7) % glyphs.length] : glyphs[(Math.floor(Math.random() * glyphs.length) + i) % glyphs.length];

    // Split into words so lines still wrap between words
    const words = useMemo(() => {
        const out: { chars: { ch: string; i: number }[]; space: boolean }[] = [];
        let current: { ch: string; i: number }[] = [];
        Array.from(text).forEach((ch, i) => {
            if (ch === " ") {
                if (current.length) out.push({ chars: current, space: false });
                out.push({ chars: [{ ch, i }], space: true });
                current = [];
            } else current.push({ ch, i });
        });
        if (current.length) out.push({ chars: current, space: false });
        return out;
    }, [text]);

    return (
        <motion.div
            className="inline-block"
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={trigger === "hover" ? () => play(0) : undefined}
        >
            <Tag ref={rootRef} className={className} aria-label={text}>
                {words.map((word, wi) =>
                    word.space ? (
                        <span key={wi} aria-hidden="true">
                            {" "}
                        </span>
                    ) : (
                        <span key={wi} aria-hidden="true" className={`${titleFont.className} inline-block whitespace-nowrap`}>
                            {word.chars.map(({ ch, i }) => {
                                const scrambling = ranks[i] >= settled;
                                return (
                                    // Each letter keeps its real width (the real letter sits invisible underneath),
                                    // so the line never shifts while glyphs flicker
                                    <span key={i} className="relative inline-grid">
                                        <span className={scrambling ? "invisible" : undefined} style={{ gridArea: "1 / 1" }}>
                                            {ch}
                                        </span>
                                        {scrambling && (
                                            <span className="text-center" style={{ gridArea: "1 / 1", color: scrambleColor || undefined }}>
                                                {randomGlyph(i)}
                                            </span>
                                        )}
                                    </span>
                                );
                            })}
                        </span>
                    )
                )}
            </Tag>
        </motion.div>
    );
}