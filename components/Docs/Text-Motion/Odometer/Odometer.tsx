"use client";

import { ElementType, ReactNode, useMemo, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export interface OdometerProps {
    value?: number;
    locale?: string; // number formatting, e.g. "en-US" (12,480) or "en-IN" (12,48,000)
    decimals?: number;
    prefix?: ReactNode; // e.g. "$"
    suffix?: ReactNode; // e.g. "+" or "%"
    affixColor?: string; // colour of the prefix and suffix ("" = same as the number)
    label?: ReactNode; // small line under the number
    as?: ElementType;
    className?: string;
    labelClassName?: string;

    // Motion
    duration?: number; // seconds for a digit to roll
    stagger?: number; // seconds between neighbouring digits
    direction?: "up" | "down"; // which way the digits roll
    startOnView?: boolean; // roll up from zero when it scrolls into view

    animate?: boolean;
}

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];


function Digit({ digit, delay, duration, direction, motionOn }: { digit: number; delay: number; duration: number; direction: "up" | "down"; motionOn: boolean }) {
    // The strip of 0–9 slides so the right digit sits in the window
    const offset = direction === "up" ? -digit * 10 : -(9 - digit) * 10;
    const strip = direction === "up" ? DIGITS : [...DIGITS].reverse();
    return (
        <span className="relative inline-block overflow-hidden" style={{ height: "1.15em", lineHeight: "1.15em" }}>
            <motion.span
                className="block"
                initial={false}
                animate={{ y: `${offset}%` }}
                transition={motionOn ? { duration, delay, ease: [0.65, 0, 0.35, 1] } : { duration: 0 }}
            >
                {strip.map((d) => (
                    <span key={d} className="block text-center" style={{ height: "1.15em" }}>
                        {d}
                    </span>
                ))}
            </motion.span>
        </span>
    );
}

export default function Odometer({
    value = 12480,
    locale = "en-US",
    decimals = 0,
    prefix,
    suffix = "+",
    affixColor = "#a78bfa",
    label = "developers building with it",
    as: Tag = "div",
    className = "text-7xl font-bold tracking-tight",
    labelClassName = "text-lg text-neutral-500 dark:text-neutral-400",

    duration = 1.6,
    stagger = 0.08,
    direction = "up",
    startOnView = true,

    animate = true,
}: OdometerProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const rootRef = useRef<HTMLDivElement>(null);
    const inView = useInView(rootRef, { once: true, amount: 0.5 });
    const started = !motionOn || !startOnView || inView;

    const formatted = useMemo(
        () => new Intl.NumberFormat(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value),
        [value, locale, decimals]
    );

    // Each character, keyed from the right so columns stay put when the number grows
    const chars = Array.from(formatted);
    let digitIndex = 0;

    const affix = (node: ReactNode) =>
        node ? (
            <span className="inline-block" style={{ height: "1.15em", lineHeight: "1.15em", color: affixColor || undefined }}>
                {node}
            </span>
        ) : null;

    return (
        <motion.div
            ref={rootRef}
            className="inline-flex flex-col items-center gap-2"
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <Tag className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
                <span className="sr-only">
                    {typeof prefix === "string" ? prefix : ""}
                    {formatted}
                    {typeof suffix === "string" ? suffix : ""}
                </span>
                <span aria-hidden="true" className="inline-flex items-start">
                    {affix(prefix)}
                    {chars.map((ch, i) => {
                        const key = chars.length - i; // position from the right
                        if (!/\d/.test(ch))
                            return (
                                <span key={`s${key}`} className="inline-block" style={{ height: "1.15em", lineHeight: "1.15em" }}>
                                    {ch}
                                </span>
                            );
                        // Left to right, each digit a moment after the one before
                        const order = digitIndex++;
                        return (
                            <Digit
                                key={`d${key}`}
                                digit={started ? Number(ch) : 0}
                                delay={order * stagger}
                                duration={duration}
                                direction={direction}
                                motionOn={motionOn}
                            />
                        );
                    })}
                    {affix(suffix)}
                </span>
            </Tag>
            {label && <span className={labelClassName}>{label}</span>}
        </motion.div>
    );
}