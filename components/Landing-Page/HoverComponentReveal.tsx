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
    autoplay?: boolean;
    autoSpeed?: number;
    resumeDelay?: number;
    mobileBreakpoint?: number;
    mobileColumns?: number;
    mobileGap?: number;
    mobileRadius?: number;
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
    autoplay = true,
    autoSpeed = 140,
    resumeDelay = 1200,
    mobileBreakpoint = 640,
    mobileColumns = 3,
    mobileGap = 10,
    mobileRadius = 0.6,
    unmountDelay = 900,
    className = "",
}: HoverComponentRevealProps) {
    const rootRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const inView = useInView(rootRef, { margin: "100px 0px" });
    const reduce = useReducedMotion();

    // Size of the hero, so the grid can fit itself to the screen
    const [size, setSize] = useState({ w: 0, h: 0 });

    // Only the cards near the light are mounted. Stored as a sorted key so React only re-renders when the set changes.
    const [activeKey, setActiveKey] = useState("");
    const activeKeyRef = useRef("");

    // Grid layout: desktop keeps the given card size, narrow screens get fixed columns that fill the width
    const mobile = size.w > 0 && size.w < mobileBreakpoint;
    const g = mobile ? mobileGap : gap;
    const cols = mobile
        ? Math.max(1, mobileColumns)
        : Math.max(1, Math.floor((size.w - g) / (cardWidth + g)));
    const cw = mobile ? Math.floor((size.w - g * (cols + 1)) / cols) : cardWidth;
    const ch = mobile ? Math.round(cw * (cardHeight / cardWidth)) : cardHeight;
    const rows = size.h > 0 ? Math.ceil((size.h - g) / (ch + g)) + 1 : 0;
    const r = mobile ? Math.round(size.w * mobileRadius) : radius;

    // Live values read every frame, so prop changes apply without restarting the loop
    const followRef = useRef(follow);
    const autoplayRef = useRef(autoplay);
    const speedRef = useRef(autoSpeed);
    const resumeRef = useRef(resumeDelay);
    const reduceRef = useRef(reduce);
    const radiusRef = useRef(r);
    const delayRef = useRef(unmountDelay);
    followRef.current = follow;
    autoplayRef.current = autoplay;
    speedRef.current = autoSpeed;
    resumeRef.current = resumeDelay;
    reduceRef.current = reduce;
    radiusRef.current = r;
    delayRef.current = unmountDelay;

    // t = when the cursor last moved
    const pointer = useRef({ x: 0, y: 0, inside: false, t: -Infinity });
    const pos = useRef({ x: -9999, y: -9999, ready: false });
    // Autopilot: current velocity and the spot it is heading to
    const auto = useRef({ vx: 0, vy: 0, wx: 0, wy: 0, hasTarget: false });
    const vis = useRef(0);
    const rects = useRef<Rect[]>([]);
    const lastLit = useRef<number[]>([]);

    const list = cards.length > 0 ? cards : [];
    // Enough cards to fill the hero, never fewer than cardCount
    const count = list.length ? Math.max(1, cardCount, cols * rows) : 0;
    const items = Array.from({ length: count }, (_, i) => list[(i * 7 + Math.floor(i / 5)) % list.length]);

    // Track the hero's size
    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;
        const update = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
        update();
        const ro = new ResizeObserver(update);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    // Measure where every card sits, after each layout change
    useEffect(() => {
        rects.current = cardRefs.current
            .slice(0, count)
            .map((c) => (c ? { x: c.offsetLeft, y: c.offsetTop, w: c.offsetWidth, h: c.offsetHeight } : { x: 0, y: 0, w: 0, h: 0 }));
    }, [count, cw, ch, g, size.w, size.h]);

    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;

        // Mouse and touchpad take over the light. Touch screens are left to the autopilot, so page scrolling is untouched.
        const onMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;
            const rc = el.getBoundingClientRect();
            const k = rc.width ? el.offsetWidth / rc.width : 1;
            const x = (e.clientX - rc.left) * k;
            const y = (e.clientY - rc.top) * k;
            pointer.current = {
                x,
                y,
                inside: x >= 0 && y >= 0 && x <= el.offsetWidth && y <= el.offsetHeight,
                t: performance.now(),
            };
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
        let last = performance.now();

        // A new spot for the autopilot, well inside the hero and not too close to where the light is now
        const pickTarget = (w: number, h: number, fromX: number, fromY: number) => {
            const a = auto.current;
            const minDist = Math.min(w, h) * 0.3;
            for (let i = 0; i < 8; i++) {
                a.wx = w * (0.12 + Math.random() * 0.76);
                a.wy = h * (0.15 + Math.random() * 0.7);
                if ((a.wx - fromX) ** 2 + (a.wy - fromY) ** 2 >= minDist * minDist) break;
            }
            a.hasTarget = true;
        };

        const tick = (now: number) => {
            const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
            last = now;
            const w = el.offsetWidth;
            const h = el.offsetHeight;
            const p = pointer.current;
            const s = pos.current;
            const a = auto.current;

            // The cursor drives while it is over the hero and has moved recently
            const manual = p.inside && now - p.t < resumeRef.current;
            const autoOn = autoplayRef.current;
            let targetVis = manual || autoOn ? 1 : 0;

            if (!s.ready) {
                // First frame: start from the cursor if it is here, otherwise near the middle
                s.x = manual ? p.x : w * (0.4 + Math.random() * 0.2);
                s.y = manual ? p.y : h * (0.4 + Math.random() * 0.2);
                s.ready = true;
                a.vx = 0;
                a.vy = 0;
                a.hasTarget = false;
            }

            if (manual) {
                // Follow the cursor. Remember the light's speed so the autopilot carries on smoothly later.
                const px = s.x;
                const py = s.y;
                if (reduceRef.current) {
                    s.x = p.x;
                    s.y = p.y;
                } else {
                    const f = Math.min(1, Math.max(0.01, followRef.current));
                    s.x += (p.x - s.x) * f;
                    s.y += (p.y - s.y) * f;
                }
                a.vx = (s.x - px) / dt;
                a.vy = (s.y - py) / dt;
                a.hasTarget = false;
            } else if (autoOn && reduceRef.current) {
                // Reduced motion: the light rests where it is, so the cards still show without movement
            } else if (autoOn) {
                // Autopilot: glide from wherever the light is toward a spot, then pick the next one
                if (!a.hasTarget) pickTarget(w, h, s.x, s.y);
                const dx = a.wx - s.x;
                const dy = a.wy - s.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 40) pickTarget(w, h, s.x, s.y);
                const speed = speedRef.current;
                const steer = 1 - Math.exp(-dt * 2.2); // how quickly it turns toward the spot
                const dvx = dist > 0 ? (dx / dist) * speed : 0;
                const dvy = dist > 0 ? (dy / dist) * speed : 0;
                a.vx += (dvx - a.vx) * steer;
                a.vy += (dvy - a.vy) * steer;
                s.x = Math.min(w, Math.max(0, s.x + a.vx * dt));
                s.y = Math.min(h, Math.max(0, s.y + a.vy * dt));
            } else {
                // Autoplay off and no cursor: the light fades out where it is
                targetVis = 0;
            }

            vis.current = reduceRef.current ? targetVis : vis.current + (targetVis - vis.current) * 0.1;
            el.style.setProperty("--hr-vis", vis.current.toFixed(3));
            el.style.setProperty("--hr-x", `${s.x.toFixed(1)}px`);
            el.style.setProperty("--hr-y", `${s.y.toFixed(1)}px`);

            // Light faded out with autoplay off: start fresh from the cursor next time
            if (!autoOn && vis.current < 0.02 && !manual) s.ready = false;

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
    const mask = `radial-gradient(circle ${r}px at var(--hr-x, 50%) var(--hr-y, 50%), #000 ${inner}%, transparent 100%)`;

    const gridStyle: CSSProperties = {
        gridTemplateColumns: `repeat(${mobile ? cols : "auto-fill"}, ${cw}px)`,
        gridAutoRows: `${ch}px`,
        gap: g,
        padding: g,
        justifyContent: "center",
    };

    const shellClass = `relative overflow-hidden border border-black/[0.08] bg-white text-zinc-900 dark:border-white/[0.08] dark:bg-[#0b0b0b] dark:text-zinc-100 ${mobile ? "rounded-xl" : "rounded-2xl"
        }`;
    const labelClass = `absolute rounded-md bg-white/80 font-mono text-zinc-500 backdrop-blur-sm dark:bg-black/60 dark:text-zinc-400 ${mobile ? "bottom-1.5 left-1.5 px-1 py-px text-[8px]" : "bottom-2.5 left-3 px-1.5 py-0.5 text-[10px]"
        }`;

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

                {/* Lit layer: only visible inside the light, and only cards near the light mount their component */}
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
                                {activeSet.has(i) && <Stage card={card} width={cw} height={ch} />}
                                <span className={labelClass}>{card.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}