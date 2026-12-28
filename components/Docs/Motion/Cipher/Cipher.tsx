"use client";

import { CSSProperties, ReactNode, useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const LockIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className="h-[38px] w-[38px]" aria-hidden="true">
        <path d="M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4 M12 15v2" />
    </svg>
);

export const defaultPlaintext = "Meet at 9. Bring the Q4 draft and the new pricing numbers.";
export const defaultTags = ["AES-256-GCM", "key stays on device", "zero-knowledge"];
export const defaultCharset = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789+/=";

const randomText = (length: number, charset: string, group: number, rand: () => number = Math.random) => {
    let out = "";
    for (let i = 0; i < length; i++) {
        out += charset[Math.floor(rand() * charset.length)];
        if (group > 0 && i % group === group - 1 && i < length - 1) out += " ";
    }
    return out;
};

// Seeded generator so the first frame matches between server and client
const seeded = (seed: number) => () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
};

export interface CipherProps {
    plaintext?: string;
    mode?: "encrypt" | "decrypt";
    accentColor?: string;
    coreIcon?: ReactNode;

    // Cards
    plainTitle?: string;
    plainStatus?: string;
    cipherTitle?: string;
    cipherStatus?: string;
    cardWidth?: number;
    cardHeight?: number;
    cardRadius?: number;

    // Ciphertext
    cipherLength?: number;
    groupSize?: number;
    charset?: string;
    scrambleSpeed?: number;
    revealOnHover?: boolean;
    revealSpeed?: number;

    // Beams
    beamLength?: number;
    beamStyle?: "solid" | "dashed" | "dotted";
    beamColor?: string;
    beamWidth?: number;
    showTokens?: boolean;
    tokens?: string[];
    tokenSpeed?: number;
    tokenStagger?: number;

    // Core
    coreSize?: number;
    ringSpeed?: number;
    ringStyle?: "solid" | "dashed" | "dotted";
    coreGlow?: boolean;
    corePulse?: boolean;

    // Tags
    tags?: string[];
    showTags?: boolean;

    // Behaviour
    animateIn?: boolean;
    paused?: boolean;
}

export default function Cipher({
    plaintext = defaultPlaintext,
    mode = "encrypt",
    accentColor = "#f472b6",
    coreIcon = <LockIcon />,

    plainTitle = "PLAIN TEXT",
    plainStatus = "draft",
    cipherTitle = "ENCRYPTED",
    cipherStatus = "sealed",
    cardWidth = 330,
    cardHeight = 248,
    cardRadius = 16,

    cipherLength = 96,
    groupSize = 8,
    charset = defaultCharset,
    scrambleSpeed = 110,
    revealOnHover = true,
    revealSpeed = 18,

    beamLength = 80,
    beamStyle = "solid",
    beamColor = "",
    beamWidth = 1,
    showTokens = true,
    tokens = ["01", "10", "11"],
    tokenSpeed = 1.8,
    tokenStagger = 0.6,

    coreSize = 160,
    ringSpeed = 14,
    ringStyle = "dashed",
    coreGlow = true,
    corePulse = false,

    tags = defaultTags,
    showTags = true,

    animateIn = true,
    paused = false,
}: CipherProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const intro = animateIn && !reduceMotion;

    const [cipher, setCipher] = useState(() => randomText(cipherLength, charset, groupSize, seeded(42)));
    const [hovered, setHovered] = useState(false);
    const [revealed, setRevealed] = useState(0); // characters of plaintext uncovered

    // Scramble the ciphertext continuously
    useEffect(() => {
        if (paused || reduceMotion) return;
        const id = setInterval(() => setCipher(randomText(cipherLength, charset, groupSize)), scrambleSpeed);
        return () => clearInterval(id);
    }, [paused, reduceMotion, cipherLength, charset, groupSize, scrambleSpeed]);

    // Decode left to right while hovered, re-seal when the pointer leaves
    useEffect(() => {
        if (!revealOnHover) return;
        if (!hovered) {
            setRevealed(0);
            return;
        }
        if (reduceMotion) {
            setRevealed(plaintext.length);
            return;
        }
        const id = setInterval(
            () =>
                setRevealed((r) => {
                    if (r >= plaintext.length) {
                        clearInterval(id);
                        return r;
                    }
                    return r + 1;
                }),
            revealSpeed
        );
        return () => clearInterval(id);
    }, [hovered, revealOnHover, reduceMotion, plaintext.length, revealSpeed]);

    const decoding = revealOnHover && hovered;
    const cipherText = decoding
        ? plaintext.slice(0, revealed) + randomText(Math.max(0, plaintext.length - revealed), charset, 0)
        : cipher;
    const fullyRevealed = decoding && revealed >= plaintext.length;

    // geometry 
    const pad = 40;
    const W = pad * 2 + cardWidth * 2 + beamLength * 2 + coreSize;
    const tagsHeight = showTags && tags.length ? 74 : 0;
    const H = pad * 2 + Math.max(cardHeight, coreSize) + tagsHeight;
    const midY = pad + Math.max(cardHeight, coreSize) / 2;
    const leftX = pad;
    const beam1X = leftX + cardWidth;
    const coreX = beam1X + beamLength;
    const beam2X = coreX + coreSize;
    const rightX = beam2X + beamLength;

    const running = paused ? "paused" : "running";
    const tokenAnim = (delay: number): CSSProperties =>
        reduceMotion
            ? { display: "none" }
            : {
                animation: `cipher-travel-${uid} ${tokenSpeed}s linear infinite`,
                animationDelay: `${delay}s`,
                animationPlayState: running,
            };

    // In decrypt mode the scrambled card sits on the left
    const plainOnLeft = mode === "encrypt";

    // Plain render helpers (not components), so the cards aren't remounted on every scramble tick
    const renderBeam = (x: number, base: number) => (
        <div
            className={`absolute ${beamColor ? "" : "border-neutral-300 dark:border-white/15"}`}
            style={
                {
                    left: x,
                    top: midY,
                    width: beamLength,
                    height: 0,
                    borderTopWidth: beamWidth,
                    borderTopStyle: beamStyle,
                    ...(beamColor ? { borderTopColor: beamColor } : {}),
                    "--w": `${beamLength - 16}px`,
                } as CSSProperties
            }
        >
            {showTokens &&
                tokens.map((t, i) => (
                    <span
                        key={`${t}-${i}`}
                        className="absolute left-0 -top-[9px] font-mono text-[11px] opacity-0"
                        style={{ color: accentColor, ...tokenAnim(base + i * tokenStagger) }}
                    >
                        {t}
                    </span>
                ))}
        </div>
    );

    const renderCard = (x: number, scrambled: boolean) => (
        <motion.div
            className="absolute flex flex-col gap-4 border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-5"
            style={{ left: x, top: midY - cardHeight / 2, width: cardWidth, height: cardHeight, borderRadius: cardRadius }}
            initial={intro ? { opacity: 0, x: scrambled === plainOnLeft ? 12 : -12 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: intro ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
            {...(scrambled && revealOnHover
                ? {
                    onMouseEnter: () => setHovered(true),
                    onMouseLeave: () => setHovered(false),
                }
                : {})}
        >
            <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.04em] text-neutral-500 dark:text-neutral-400">
                    {scrambled ? (fullyRevealed ? plainTitle : cipherTitle) : plainTitle}
                </span>
                <span className="rounded-[5px] border border-neutral-200 dark:border-white/10 px-2 py-0.5 font-mono text-[11px] text-neutral-700 dark:text-neutral-300">
                    {scrambled ? (fullyRevealed ? "opened" : cipherStatus) : plainStatus}
                </span>
            </div>
            {scrambled ? (
                <p
                    className={`m-0 break-all font-mono text-sm leading-[1.7] ${fullyRevealed ? "text-neutral-900 dark:text-neutral-100" : ""}`}
                    style={{ color: fullyRevealed ? undefined : accentColor }}
                    aria-label={cipherTitle}
                >
                    {cipherText}
                </p>
            ) : (
                <p className="m-0 text-[17px] leading-relaxed text-neutral-900 dark:text-neutral-100">{plaintext}</p>
            )}
        </motion.div>
    );

    return (
        <div className="bg-white dark:bg-[#050505] p-6 overflow-hidden transition-colors duration-300">
            <style>{`
                @keyframes cipher-spin-${uid} { to { transform: rotate(360deg); } }
                @keyframes cipher-travel-${uid} {
                    0% { transform: translateX(0); opacity: 0; }
                    15% { opacity: 1; }
                    85% { opacity: 1; }
                    100% { transform: translateX(var(--w)); opacity: 0; }
                }
                @keyframes cipher-pulse-${uid} {
                    0% { transform: scale(1); opacity: 0.4; }
                    100% { transform: scale(1.5); opacity: 0; }
                }
            `}</style>

            {/* Scrolls sideways on small screens instead of shrinking */}
            <div className="w-full overflow-x-auto flex">
                <div className="relative shrink-0 mx-auto" style={{ width: W, height: H }}>
                    {renderCard(leftX, !plainOnLeft)}
                    {renderBeam(beam1X, 0)}

                    {/* Core */}
                    <motion.div
                        className="absolute"
                        style={{ left: coreX, top: midY - coreSize / 2, width: coreSize, height: coreSize }}
                        initial={intro ? { opacity: 0, scale: 0.8 } : false}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {coreGlow && (
                            <div
                                className="absolute rounded-full blur-[36px] opacity-20"
                                style={{ inset: coreSize * 0.125, background: accentColor }}
                            />
                        )}
                        {corePulse && !reduceMotion && (
                            <div
                                className="absolute rounded-full border"
                                style={{
                                    inset: coreSize * 0.21,
                                    borderColor: accentColor,
                                    animation: `cipher-pulse-${uid} 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite`,
                                    animationPlayState: running,
                                }}
                            />
                        )}
                        <div
                            className="absolute inset-0 rounded-full"
                            style={{
                                border: `1.5px ${ringStyle} ${accentColor}`,
                                ...(reduceMotion
                                    ? {}
                                    : { animation: `cipher-spin-${uid} ${ringSpeed}s linear infinite`, animationPlayState: running }),
                            }}
                        />
                        <div
                            className="absolute rounded-full border border-neutral-200 dark:border-white/10"
                            style={{ inset: coreSize * 0.0875 }}
                        />
                        <div
                            className="absolute flex items-center justify-center rounded-full text-neutral-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
                            style={{ inset: coreSize * 0.2125, background: accentColor }}
                        >
                            {coreIcon}
                        </div>
                    </motion.div>

                    {renderBeam(beam2X, tokenSpeed / 2)}
                    {renderCard(rightX, plainOnLeft)}

                    {/* Tags */}
                    {showTags && tags.length > 0 && (
                        <motion.div
                            className="absolute left-0 flex w-full justify-center gap-3"
                            style={{ top: midY + Math.max(cardHeight, coreSize) / 2 + 40 }}
                            initial={intro ? { opacity: 0, y: 6 } : false}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: intro ? 0.6 : 0 }}
                        >
                            {tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="whitespace-nowrap rounded-full border border-neutral-200 dark:border-white/10 px-3 py-[7px] font-mono text-xs text-neutral-700 dark:text-neutral-300"
                                >
                                    {tag}
                                </span>
                            ))}
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}