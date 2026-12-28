"use client";

import { CSSProperties, useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";

// The order letters flip through, like the drum inside a real departure board
export const defaultCharset = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?.,:-&";

// Messages shown one after another
export const defaultWords = ["LAUNCHING", "SHIPPED!!", "ON TIME"];

export interface SplitFlapProps {
    words?: string[];
    tiles?: number; // number of tiles; 0 = fit the longest word
    align?: "left" | "center" | "right"; // where shorter words sit on the board

    // Look
    textColor?: string;
    tileColor?: string; // top half of each tile
    tileColorBottom?: string; // bottom half
    tileSize?: number; // tile width in px on wide screens (height is 1.38×)
    gap?: number; // px between tiles
    radius?: number; // px
    fontFamily?: string;

    // Motion
    charset?: string;
    flipSpeed?: number; // ms per flip
    stagger?: number; // ms between neighbouring tiles starting
    maxFlips?: number; // most flips a tile makes to reach its letter
    interval?: number; // seconds each word stays (after it has settled)
    loop?: boolean; // false stops on the last word
    startOnView?: boolean;

    animate?: boolean;
}

interface TileState {
    ch: string;
    prev: string;
    n: number; // flip counter, used to restart the flap animation
}

const Half = ({ ch, half, color }: { ch: string; half: "top" | "bottom"; color: string }) => (
    <span
        className="absolute inset-0 flex items-center justify-center"
        style={{
            clipPath: half === "top" ? "inset(0 0 50% 0)" : "inset(50% 0 0 0)",
            // The hinge line is painted into each half's background, so the letter sits in front of it
            background:
                half === "top"
                    ? `linear-gradient(to bottom, ${color} calc(50% - 1px), rgba(0,0,0,0.7) calc(50% - 1px))`
                    : `linear-gradient(to bottom, rgba(0,0,0,0.7) calc(50% + 1px), ${color} calc(50% + 1px))`,
            borderRadius: "inherit",
            backfaceVisibility: "hidden",
        }}
    >
        {ch === " " ? " " : ch}
    </span>
);

function Tile({ tile, flipMs, motionOn, top, bottom }: { tile: TileState; flipMs: number; motionOn: boolean; top: string; bottom: string }) {
    const d = Math.max(0.04, (flipMs * 0.9) / 1000);
    // Which flip has fully landed. Until then the bottom shows the old letter (as on a real
    // board); after, it shows the new one, so no trace of the old letter remains at the hinge.
    const [landed, setLanded] = useState(tile.n);
    const bottomCh = !motionOn || landed === tile.n ? tile.ch : tile.prev;
    return (
        <>
            {/* Behind the flaps: the new letter on top, the old letter on the bottom */}
            <Half ch={tile.ch} half="top" color={top} />
            <Half ch={bottomCh} half="bottom" color={bottom} />

            {motionOn && (
                <AnimatePresence initial={false}>
                    {/* The old top half falls forward… */}
                    <motion.span
                        key={`t${tile.n}`}
                        className="absolute inset-0"
                        style={{ transformOrigin: "50% 50%", borderRadius: "inherit" }}
                        initial={{ rotateX: 0 }}
                        // Once it's edge-on, hide it: a flap left at -90° still shows as a thin
                        // sliver of the old letter along the hinge
                        animate={{ rotateX: -90, transitionEnd: { visibility: "hidden" } }}
                        transition={{ duration: d / 2, ease: "easeIn" }}
                    >
                        <Half ch={tile.prev} half="top" color={top} />
                    </motion.span>
                    {/* …then the new bottom half lands */}
                    <motion.span
                        key={`b${tile.n}`}
                        className="absolute inset-0"
                        style={{ transformOrigin: "50% 50%", borderRadius: "inherit" }}
                        initial={{ rotateX: 90, visibility: "hidden" }}
                        animate={{ rotateX: 0, visibility: "visible" }}
                        transition={{ duration: d / 2, delay: d / 2, ease: "easeOut" }}
                        onAnimationComplete={() => setLanded(tile.n)}
                    >
                        <Half ch={tile.ch} half="bottom" color={bottom} />
                    </motion.span>
                </AnimatePresence>
            )}
        </>
    );
}

export default function SplitFlap({
    words = defaultWords,
    tiles = 0,
    align = "left",

    textColor = "#fbbf24",
    tileColor = "#1c1c1f",
    tileColorBottom = "#141416",
    tileSize = 84,
    gap = 8,
    radius = 10,
    fontFamily = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",

    charset = defaultCharset,
    flipSpeed = 70,
    stagger = 90,
    maxFlips = 10,
    interval = 2.5,
    loop = true,
    startOnView = true,

    animate = true,
}: SplitFlapProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const boardRef = useRef<HTMLDivElement>(null);
    const inView = useInView(boardRef, { once: true, amount: 0.4 });
    const ready = !startOnView || inView;

    const upper = words.map((w) => w.toUpperCase());
    const count = tiles > 0 ? tiles : Math.max(1, ...upper.map((w) => w.length));
    const pad = useCallback(
        (w: string) => {
            const s = w.slice(0, count);
            const space = count - s.length;
            if (align === "right") return " ".repeat(space) + s;
            if (align === "center") return " ".repeat(Math.floor(space / 2)) + s + " ".repeat(Math.ceil(space / 2));
            return s + " ".repeat(space);
        },
        [count, align]
    );

    const [wordIndex, setWordIndex] = useState(0);
    const [board, setBoard] = useState<TileState[]>(() =>
        Array.from(pad(motionOn ? "" : upper[0] ?? ""), (ch) => ({ ch, prev: ch, n: 0 }))
    );
    const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

    // Flip every tile toward the current word, one letter of the drum at a time
    useEffect(() => {
        const target = pad(upper[wordIndex] ?? "");
        timers.current.forEach(clearTimeout);
        timers.current = [];

        if (!motionOn) {
            setBoard(Array.from(target, (ch) => ({ ch, prev: ch, n: 0 })));
            return;
        }
        if (!ready) return;

        const L = charset.length;
        let slowest = 0;
        Array.from(target).forEach((goal, i) => {
            const from = board[i]?.ch ?? " ";
            const fi = charset.indexOf(from);
            const gi = charset.indexOf(goal);
            // Letters the drum doesn't have flip once, straight to the goal
            let path: string[];
            if (fi < 0 || gi < 0) path = from === goal ? [] : [goal];
            else {
                const steps = (gi - fi + L) % L;
                const start = steps > maxFlips ? gi - maxFlips : fi;
                path = Array.from({ length: Math.min(steps, maxFlips) }, (_, k) => charset[(((start + k + 1) % L) + L) % L]);
            }
            path.forEach((ch, k) => {
                const at = i * stagger + k * flipSpeed;
                slowest = Math.max(slowest, at + flipSpeed);
                timers.current.push(
                    setTimeout(() => {
                        setBoard((b) => b.map((t, j) => (j === i ? { ch, prev: t.ch, n: t.n + 1 } : t)));
                    }, at)
                );
            });
        });

        // Next word once everything has settled and rested
        const isLast = wordIndex === upper.length - 1;
        if (upper.length > 1 && (loop || !isLast)) {
            timers.current.push(setTimeout(() => setWordIndex((w) => (w + 1) % upper.length), slowest + interval * 1000));
        }
        return () => timers.current.forEach(clearTimeout);
        // board is read only as the starting point of each word
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [wordIndex, ready, motionOn, pad, charset, flipSpeed, stagger, maxFlips, interval, loop, upper.join("|")]);

    // Tiles shrink to fit narrow screens; the letter scales with the tile
    const tileWidth = `min(${tileSize}px, calc((100vw - 48px - ${gap * (count - 1)}px) / ${count}))`;

    return (
        <motion.div
            ref={boardRef}
            className="inline-flex max-w-full"
            style={{ gap }}
            role="img"
            aria-label={upper.join(", ")}
            initial={motionOn ? { opacity: 0, filter: "blur(4px)" } : false}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            {board.map((tile, i) => (
                <span
                    key={`${uid}-${i}`}
                    aria-hidden="true"
                    className="relative block shrink-0 font-bold leading-none"
                    style={
                        {
                            width: tileWidth,
                            aspectRatio: "1 / 1.38",
                            borderRadius: radius,
                            color: textColor,
                            fontFamily,
                            fontSize: `calc(${tileWidth} * 0.8)`,
                            perspective: 400,
                        } as CSSProperties
                    }
                >
                    <Tile tile={tile} flipMs={flipSpeed} motionOn={motionOn} top={tileColor} bottom={tileColorBottom} />
                </span>
            ))}
        </motion.div>
    );
}