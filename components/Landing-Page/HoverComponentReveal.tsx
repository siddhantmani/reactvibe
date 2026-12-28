"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export type HoverRevealCard = {
    label: string; // Small caption at the bottom-left of the card
    component: ReactNode; // The real React Vibe component to show
    previewWidth?: number; // Size the component is rendered at before it is scaled down to fit the card
    previewHeight?: number;
};

type HoverComponentRevealProps = {
    cards: HoverRevealCard[];
    cardCount?: number;
    cardWidth?: number;
    cardHeight?: number;
    gap?: number;
    radius?: number;
    softness?: number;
    revealOpacity?: number;
    baseOpacity?: number;
    follow?: number;
    idle?: boolean;
    unmountDelay?: number;
    className?: string;
};

type Rect = { x: number; y: number; w: number; h: number };

function Stage({ card, width, height }: { card: HoverRevealCard; width: number; height: number }) {
    const ref = useRef<HTMLDivElement>(null);

    // The preview is decoration: nothing inside it can be clicked or focused
    useEffect(() => {
        ref.current?.setAttribute("inert", "");
    }, []);

    const pw = card.previewWidth ?? 640;
    const ph = card.previewHeight ?? 440;
    const scale = Math.min(width / pw, height / ph);

    return (
        <div
            ref={ref}
            className="pointer-events-none absolute left-1/2 top-1/2 flex select-none items-center justify-center overflow-hidden"
            style={{ width: pw, height: ph, marginLeft: -pw / 2, marginTop: -ph / 2, transform: `scale(${scale})` }}
        >
            {card.component}
        </div>
    );
}

export default function HoverComponentReveal({
    cards,
    cardCount = 40,
    cardWidth = 220,
    cardHeight = 150,
    gap = 20,
    radius = 240,
    softness = 0.55,
    revealOpacity = 0.55,
    baseOpacity = 0,
    follow = 0.12,
    idle = false,
    unmountDelay = 900,
    className = "",
}: HoverComponentRevealProps) {
    const rootRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const inView = useInView(rootRef, { margin: "100px 0px" });
    const reduce = useReducedMotion();

    // Only the cards near the light are mounted. Stored as a sorted key so React only re-renders when the set changes.
    const [activeKey, setActiveKey] = useState("");
    const activeKeyRef = useRef("");

    // Live values read every frame, so prop changes apply without restarting the loop
    const followRef = useRef(follow);
    const idleRef = useRef(idle);
    const reduceRef = useRef(reduce);
    const radiusRef = useRef(radius);
    const delayRef = useRef(unmountDelay);
    followRef.current = follow;
    idleRef.current = idle;
    reduceRef.current = reduce;
    radiusRef.current = radius;
    delayRef.current = unmountDelay;

    const pointer = useRef({ x: 0, y: 0, inside: false });
    const pos = useRef({ x: -9999, y: -9999, ready: false });
    const vis = useRef(0);
    const rects = useRef<Rect[]>([]);
    const lastLit = useRef<number[]>([]);

    const list = cards.length > 0 ? cards : [];
    const count = list.length ? Math.max(1, cardCount) : 0;
    const items = Array.from({ length: count }, (_, i) => list[(i * 7 + Math.floor(i / 5)) % list.length]);

    // Measure where every card sits (on mount and whenever the hero resizes)
    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;
        const measure = () => {
            rects.current = cardRefs.current.map((c) =>
                c ? { x: c.offsetLeft, y: c.offsetTop, w: c.offsetWidth, h: c.offsetHeight } : { x: 0, y: 0, w: 0, h: 0 },
            );
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
    }, [count, cardWidth, cardHeight, gap]);

    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;

        const onMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;
            const r = el.getBoundingClientRect();
            const k = r.width ? el.offsetWidth / r.width : 1;
            const x = (e.clientX - r.left) * k;
            const y = (e.clientY - r.top) * k;
            pointer.current = { x, y, inside: x >= 0 && y >= 0 && x <= el.offsetWidth && y <= el.offsetHeight };
        };
        const onLeave = () => {
            pointer.current.inside = false;
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerleave", onLeave);
        return () => {
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerleave", onLeave);
        };
    }, []);

    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;

        // Off screen: unmount every component and stop the loop
        if (!inView) {
            if (activeKeyRef.current !== "") {
                activeKeyRef.current = "";
                setActiveKey("");
            }
            return;
        }

        let raf = 0;
        const start = performance.now();

        const tick = (now: number) => {
            const w = el.offsetWidth;
            const h = el.offsetHeight;
            const p = pointer.current;
            const s = pos.current;
            let tx = s.x;
            let ty = s.y;
            let targetVis = 0;

            if (p.inside) {
                tx = p.x;
                ty = p.y;
                targetVis = 1;
            } else if (idleRef.current && !reduceRef.current) {
                const t = (now - start) / 1000;
                tx = w * (0.5 + 0.32 * Math.sin(t * 0.23));
                ty = h * (0.5 + 0.28 * Math.sin(t * 0.31 + 1.2));
                targetVis = 1;
            }

            // Light is hidden: jump straight to the cursor so it doesn't fly in from its last spot
            if (vis.current < 0.02 && targetVis === 1) s.ready = false;

            if (!s.ready || reduceRef.current) {
                s.x = tx;
                s.y = ty;
                s.ready = true;
            } else {
                const f = Math.min(1, Math.max(0.01, followRef.current));
                s.x += (tx - s.x) * f;
                s.y += (ty - s.y) * f;
            }
            vis.current = reduceRef.current ? targetVis : vis.current + (targetVis - vis.current) * 0.1;
            el.style.setProperty("--hr-vis", vis.current.toFixed(3));
            el.style.setProperty("--hr-x", `${s.x.toFixed(1)}px`);
            el.style.setProperty("--hr-y", `${s.y.toFixed(1)}px`);

            // Which cards does the light touch right now? Keep them mounted a little longer after it leaves.
            const reach = radiusRef.current;
            const lit = vis.current > 0.02;
            const active: number[] = [];
            rects.current.forEach((rc, i) => {
                const nx = Math.max(rc.x, Math.min(s.x, rc.x + rc.w));
                const ny = Math.max(rc.y, Math.min(s.y, rc.y + rc.h));
                const touching = lit && (nx - s.x) ** 2 + (ny - s.y) ** 2 <= reach * reach;
                if (touching) lastLit.current[i] = now;
                if (touching || now - (lastLit.current[i] ?? -Infinity) < delayRef.current) active.push(i);
            });
            const key = active.join(",");
            if (key !== activeKeyRef.current) {
                activeKeyRef.current = key;
                setActiveKey(key);
            }

            raf = requestAnimationFrame(tick);
        };

        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [inView]);

    const activeSet = new Set(activeKey ? activeKey.split(",").map(Number) : []);

    const inner = Math.round(Math.min(0.95, Math.max(0, 1 - softness)) * 100);
    const mask = `radial-gradient(circle ${radius}px at var(--hr-x, 50%) var(--hr-y, 50%), #000 ${inner}%, transparent 100%)`;

    const gridStyle: CSSProperties = {
        gridTemplateColumns: `repeat(auto-fill, ${cardWidth}px)`,
        gridAutoRows: `${cardHeight}px`,
        gap,
        padding: gap,
        justifyContent: "center",
    };

    const shellClass =
        "relative overflow-hidden rounded-2xl border border-black/[0.08] bg-white text-zinc-900 dark:border-white/[0.08] dark:bg-[#0b0b0b] dark:text-zinc-100";
    const labelClass =
        "absolute bottom-2.5 left-3 rounded-md bg-white/80 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 backdrop-blur-sm dark:bg-black/60 dark:text-zinc-400";

    return (
        <div
            ref={rootRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 select-none overflow-hidden ${className}`}
        >
            <motion.div
                className="absolute inset-0"
                initial={reduce ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)" }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
                {/* Optional faint layer: empty card outlines only, never the components */}
                {baseOpacity > 0 && (
                    <div className="absolute inset-0" style={{ opacity: baseOpacity }}>
                        <div className="grid h-full w-full content-start overflow-hidden" style={gridStyle}>
                            {items.map((card, i) => (
                                <div key={i} className={shellClass}>
                                    <span className={labelClass}>{card.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Lit layer: only visible inside the cursor light, and only cards near the light mount their component */}
                <div
                    className="absolute inset-0"
                    style={{ opacity: `calc(${revealOpacity} * var(--hr-vis, 0))`, WebkitMaskImage: mask, maskImage: mask }}
                >
                    <div className="grid h-full w-full content-start overflow-hidden" style={gridStyle}>
                        {items.map((card, i) => (
                            <div
                                key={i}
                                ref={(node) => {
                                    cardRefs.current[i] = node;
                                }}
                                className={shellClass}
                            >
                                {activeSet.has(i) && <Stage card={card} width={cardWidth} height={cardHeight} />}
                                <span className={labelClass}>{card.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}