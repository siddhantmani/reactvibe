"use client";

import { ElementType, useId, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type WaveTrigger = "loop" | "view" | "hover";
export type WaveStyle = "smooth" | "bounce";

export interface WaveProps {
    text?: string;
    as?: ElementType; // "h1", "h2", "p", "span"…
    className?: string;

    // Wave
    height?: number; // how high each letter rises, in em
    duration?: number; // seconds for one letter's rise and fall
    stagger?: number; // seconds between neighbouring letters
    pause?: number; // seconds of rest between waves
    waveStyle?: WaveStyle; // "smooth" = gentle swell, "bounce" = springy hop with a little squash
    peakColor?: string; // colour a letter takes at the top of the wave ("" = no colour change)
    direction?: "left" | "right"; // which way the wave travels

    // When it plays
    trigger?: WaveTrigger; // "loop" = keeps rolling, "view" = once when seen, "hover" = while hovered

    animate?: boolean;
}

export default function Wave({
    text = "Riding the wave",
    as: Tag = "h1",
    className = "text-5xl font-bold tracking-tight",

    height = 0.22,
    duration = 0.9,
    stagger = 0.07,
    pause = 0.6,
    waveStyle = "smooth",
    peakColor = "",
    direction = "right",

    trigger = "loop",

    animate = true,
}: WaveProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const [hovered, setHovered] = useState(false);

    const chars = Array.from(text);
    const n = chars.length;

    // One wave = the last letter finishing, plus a rest. Every letter shares the same cycle
    // length, so the wave stays in shape loop after loop.
    const waveLength = duration + stagger * Math.max(0, n - 1);
    const cycle = waveLength + pause;
    const move = (duration / cycle) * 100; // % of the cycle a letter spends moving

    const keyframes = useMemo(() => {
        const up = `translateY(-${height}em)`;
        const colorAtPeak = peakColor ? `color: ${peakColor};` : "";
        if (waveStyle === "bounce") {
            return `
                0% { transform: translateY(0) scale(1, 1); }
                ${(move * 0.12).toFixed(2)}% { transform: translateY(0) scale(1.08, 0.9); }
                ${(move * 0.5).toFixed(2)}% { transform: ${up} scale(0.96, 1.06); ${colorAtPeak} }
                ${(move * 0.88).toFixed(2)}% { transform: translateY(0) scale(1.06, 0.92); }
                ${move.toFixed(2)}%, 100% { transform: translateY(0) scale(1, 1); }`;
        }
        return `
            0% { transform: translateY(0); }
            ${(move * 0.5).toFixed(2)}% { transform: ${up}; ${colorAtPeak} }
            ${move.toFixed(2)}%, 100% { transform: translateY(0); }`;
    }, [height, waveStyle, peakColor, move]);

    const running = motionOn && (trigger !== "hover" || hovered);
    const iterations = trigger === "view" ? "1" : "infinite";

    // Keep words together so lines still wrap between words
    const words = useMemo(() => {
        const out: { chars: { ch: string; i: number }[]; space: boolean }[] = [];
        let current: { ch: string; i: number }[] = [];
        chars.forEach((ch, i) => {
            if (ch === " ") {
                if (current.length) out.push({ chars: current, space: false });
                out.push({ chars: [{ ch, i }], space: true });
                current = [];
            } else current.push({ ch, i });
        });
        if (current.length) out.push({ chars: current, space: false });
        return out;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [text]);

    return (
        <motion.div
            className="inline-block"
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <style>{`@keyframes wave-${uid} { ${keyframes} }`}</style>
            <Tag className={className} aria-label={text}>
                {words.map((word, wi) =>
                    word.space ? (
                        <span key={wi} aria-hidden="true">
                            {" "}
                        </span>
                    ) : (
                        <span key={wi} aria-hidden="true" className="inline-block whitespace-nowrap">
                            {word.chars.map(({ ch, i }) => {
                                const order = direction === "right" ? i : n - 1 - i;
                                return (
                                    <span
                                        key={i}
                                        className="inline-block"
                                        style={{
                                            transformOrigin: "50% 100%",
                                            animation: running
                                                ? `wave-${uid} ${cycle}s ease-in-out ${(order * stagger + (trigger === "view" ? 0.3 : 0)).toFixed(3)}s ${iterations} both`
                                                : undefined,
                                        }}
                                    >
                                        {ch}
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