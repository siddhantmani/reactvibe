"use client";

import { ElementType, ReactNode, useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export type TypewriterCursor = "bar" | "block" | "underscore" | "none";

// The words that get typed, one after another
export const defaultWords = ["designers", "developers", "founders", "makers"];

export interface TypewriterProps {
    before?: ReactNode; // text before the typed word
    words?: string[];
    after?: ReactNode; // text after the typed word
    as?: ElementType; // "h1", "h2", "p", "span"…
    className?: string;
    wordColor?: string; // colour of the typed word ("" = same as the text)

    // Timing
    typeSpeed?: number; // ms per character while typing
    deleteSpeed?: number; // ms per character while deleting
    holdTime?: number; // seconds a finished word stays
    pauseTime?: number; // seconds of empty space before the next word
    loop?: boolean; // false stops on the last word
    startOnView?: boolean; // wait until it scrolls into view

    // Cursor
    cursor?: TypewriterCursor;
    cursorColor?: string; // "" = same as the typed word

    animate?: boolean;
}

export default function Typewriter({
    before = "Built for",
    words = defaultWords,
    after,
    as: Tag = "h1",
    className = "text-5xl font-bold tracking-tight",
    wordColor = "#38bdf8",

    typeSpeed = 70,
    deleteSpeed = 40,
    holdTime = 1.4,
    pauseTime = 0.3,
    loop = true,
    startOnView = true,

    cursor = "bar",
    cursorColor = "",

    animate = true,
}: TypewriterProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const rootRef = useRef<HTMLElement>(null);
    const inView = useInView(rootRef, { once: true, amount: 0.5 });
    const ready = !startOnView || inView;

    const [wordIndex, setWordIndex] = useState(0);
    const [count, setCount] = useState(motionOn ? 0 : (words[0] ?? "").length);
    const [phase, setPhase] = useState<"typing" | "holding" | "deleting" | "done">("typing");

    const word = words[wordIndex % Math.max(1, words.length)] ?? "";

    // The typing loop: type → hold → delete → next word
    useEffect(() => {
        if (!motionOn) {
            setCount(word.length);
            return;
        }
        if (!ready || phase === "done") return;
        let t: ReturnType<typeof setTimeout>;
        if (phase === "typing") {
            if (count < word.length) t = setTimeout(() => setCount((c) => c + 1), typeSpeed);
            else t = setTimeout(() => setPhase("holding"), 0);
        } else if (phase === "holding") {
            const isLast = wordIndex === words.length - 1;
            if (isLast && !loop) setPhase("done");
            else t = setTimeout(() => setPhase("deleting"), holdTime * 1000);
        } else {
            if (count > 0) t = setTimeout(() => setCount((c) => c - 1), deleteSpeed);
            else
                t = setTimeout(() => {
                    setWordIndex((i) => (i + 1) % words.length);
                    setPhase("typing");
                }, pauseTime * 1000);
        }
        return () => clearTimeout(t);
    }, [motionOn, ready, phase, count, word, wordIndex, words.length, typeSpeed, deleteSpeed, holdTime, pauseTime, loop]);

    // The cursor stays solid while typing or deleting, and blinks while resting
    const blinking = !motionOn || phase === "holding" || phase === "done";
    const cColor = cursorColor || wordColor || "currentColor";
    const cursorEl =
        cursor === "none" ? null : (
            <span
                aria-hidden="true"
                className="ml-[0.06em] inline-block align-baseline"
                style={{
                    width: cursor === "bar" ? "0.07em" : cursor === "block" ? "0.55em" : "0.55em",
                    height: cursor === "underscore" ? "0.08em" : "0.9em",
                    transform: cursor === "underscore" ? "translateY(0.05em)" : "translateY(0.12em)",
                    background: cColor,
                    opacity: cursor === "block" ? 0.85 : 1,
                    animation: blinking && motionOn ? `typewriter-blink-${uid} 1s steps(1) infinite` : undefined,
                }}
            />
        );

    return (
        <motion.div
            className="inline-block"
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <style>{`@keyframes typewriter-blink-${uid} { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }`}</style>
            <Tag ref={rootRef} className={className}>
                {/* Screen readers hear one steady sentence, not letters appearing and vanishing */}
                <span className="sr-only">
                    {before} {words.join(", ")} {after}
                </span>
                <span aria-hidden="true">
                    {before && <>{before} </>}
                    <span style={{ color: wordColor || undefined }}>{word.slice(0, count)}</span>
                    {cursorEl}
                    {after && <> {after}</>}
                </span>
            </Tag>
        </motion.div>
    );
}