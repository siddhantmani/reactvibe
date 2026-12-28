"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import HoverPrefetchLink from "@/components/HoverPrefetchLink";

export type TotalComponentsTile = {
    label: string; // Small caption at the bottom-left of the tile
    component: ReactNode; // The real React Vibe component to show
    previewWidth?: number; // Size the component is rendered at before it is scaled down to fit the tile
    previewHeight?: number;
};

type TotalComponentsProps = {
    tiles: TotalComponentsTile[];
    eyebrow?: string;
    title?: string;
    mutedTitle?: string;
    description?: string;
    ctaLabel?: string;
    ctaHref?: string;
    columns?: number;
    tilesPerColumn?: number;
    tileHeight?: number;
    speed?: number;
    rotateX?: number;
    rotateZ?: number;
    wallHeight?: number;
    wallWidth?: number;
    unmountDelay?: number;
    className?: string;
};

const GAP = 18;

const KEYFRAMES = `
@keyframes rv-tc-up{to{transform:translateY(-50%)}}
@keyframes rv-tc-dn{from{transform:translateY(-50%)}to{transform:translateY(0)}}
.rv-tc-root .rv-tc-col{animation-play-state:var(--tc-play,running)!important}
`;

type Watch = (el: Element, onChange: (visible: boolean) => void) => () => void;

// One shared IntersectionObserver for every tile on the wall
function useTileWatcher(enabled: boolean): Watch {
    const observerRef = useRef<IntersectionObserver | null>(null);
    const callbacks = useRef(new Map<Element, (visible: boolean) => void>());

    useEffect(() => {
        if (!enabled) return;
        const map = callbacks.current;
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) map.get(entry.target)?.(entry.isIntersecting);
            },
            { rootMargin: "120px 0px" },
        );
        observerRef.current = observer;
        map.forEach((_, el) => observer.observe(el));
        return () => {
            observer.disconnect();
            observerRef.current = null;
        };
    }, [enabled]);

    return useCallback<Watch>((el, onChange) => {
        callbacks.current.set(el, onChange);
        observerRef.current?.observe(el);
        return () => {
            callbacks.current.delete(el);
            observerRef.current?.unobserve(el);
        };
    }, []);
}

function Tile({
    tile,
    width,
    height,
    watch,
    active,
    unmountDelay,
}: {
    tile: TotalComponentsTile;
    width: number;
    height: number;
    watch: Watch;
    active: boolean;
    unmountDelay: number;
}) {
    const tileRef = useRef<HTMLDivElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => {
        const el = tileRef.current;
        if (!el) return;
        const stop = watch(el, (isVisible) => {
            window.clearTimeout(timer.current);
            if (isVisible) setVisible(true);
            // Wait a moment before unmounting so tiles near the edge don't flicker in and out
            else timer.current = window.setTimeout(() => setVisible(false), unmountDelay);
        });
        return () => {
            window.clearTimeout(timer.current);
            stop();
        };
    }, [watch, unmountDelay]);

    const mounted = active && visible;

    // The preview is decoration: nothing inside it can be clicked or focused
    useEffect(() => {
        if (mounted) stageRef.current?.setAttribute("inert", "");
    }, [mounted]);

    const pw = tile.previewWidth ?? 640;
    const ph = tile.previewHeight ?? 440;
    const scale = Math.min(width / pw, height / ph);

    return (
        <div
            ref={tileRef}
            className="relative mb-[18px] overflow-hidden rounded-[18px] border border-black/[0.08] bg-white text-zinc-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-white/[0.08] dark:bg-[#0b0b0b] dark:text-zinc-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
            style={{ height }}
        >
            {mounted && (
                <div
                    ref={stageRef}
                    className="pointer-events-none absolute left-1/2 top-1/2 flex select-none items-center justify-center overflow-hidden"
                    style={{ width: pw, height: ph, marginLeft: -pw / 2, marginTop: -ph / 2, transform: `scale(${scale})` }}
                >
                    {tile.component}
                </div>
            )}
            <span className="absolute bottom-[11px] left-[14px] rounded-md bg-white/80 px-1.5 py-0.5 font-mono text-[10.5px] text-zinc-500 backdrop-blur-sm dark:bg-black/60 dark:text-zinc-400">
                {tile.label}
            </span>
        </div>
    );
}

function CtaLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
    if (href.startsWith("/")) {
        return (
            <HoverPrefetchLink href={href} className={className}>
                {children}
            </HoverPrefetchLink>
        );
    }
    return (
        <a href={href} className={className}>
            {children}
        </a>
    );
}

export default function TotalComponents({
    tiles,
    eyebrow = "The library",
    title = "100+ components.",
    mutedTitle = "Every one of them moves.",
    description = "Text effects, hero blocks, call to action, status pages and dashboards. All live, all free.",
    ctaLabel = "Explore all components",
    ctaHref = "/docs/components",
    columns = 6,
    tilesPerColumn = 8,
    tileHeight = 170,
    speed = 60,
    rotateX = 44,
    rotateZ = -24,
    wallHeight = 660,
    wallWidth = 1560,
    unmountDelay = 1200,
    className = "",
}: TotalComponentsProps) {
    const rootRef = useRef<HTMLElement>(null);
    const inView = useInView(rootRef, { margin: "200px 0px" });
    const reduce = useReducedMotion();
    const watch = useTileWatcher(inView);

    const colCount = Math.max(1, columns);
    const perCol = Math.max(1, tilesPerColumn);
    const tileWidth = (wallWidth - (colCount - 1) * GAP) / colCount;
    const planeHeight = Math.max(1500, perCol * (tileHeight + GAP));

    // Deal tiles row by row so neighbouring columns don't show the same component side by side
    const cols = Array.from({ length: colCount }, (_, c) => {
        const set = tiles.length ? Array.from({ length: perCol }, (_, r) => tiles[(r * colCount + c) % tiles.length]) : [];
        return {
            tiles: set.concat(set),
            animation: `${c % 2 ? "rv-tc-dn" : "rv-tc-up"} ${speed + c * 8}s linear infinite`,
        };
    });

    const rootStyle: CSSProperties = { ["--tc-play" as string]: inView ? "running" : "paused" };

    const maskStyle: CSSProperties = {
        WebkitMaskImage: "radial-gradient(ellipse 62% 58% at 50% 48%, #000 45%, transparent 100%)",
        maskImage: "radial-gradient(ellipse 62% 58% at 50% 48%, #000 45%, transparent 100%)",
        height: wallHeight,
        perspective: 1800,
    };

    const enter = reduce
        ? { initial: { opacity: 0 }, whileInView: { opacity: 1 } }
        : { initial: { opacity: 0, filter: "blur(4px)", y: 12 }, whileInView: { opacity: 1, filter: "blur(0px)", y: 0 } };

    return (
        <section
            ref={rootRef}
            style={rootStyle}
            className={`rv-tc-root relative overflow-hidden bg-white pt-24 text-zinc-900 dark:bg-[#050505] dark:text-zinc-100 ${className}`}
        >
            <style>{KEYFRAMES}</style>

            <motion.div
                {...enter}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto flex max-w-[760px] flex-col items-center gap-3.5 px-6 text-center"
            >
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-zinc-500">{eyebrow}</span>
                <h2 className="m-0 text-[clamp(34px,4.8vw,56px)] font-bold leading-[1.02] tracking-[-0.045em]">
                    {title}
                    <br />
                    <span className="text-zinc-400 dark:text-zinc-500">{mutedTitle}</span>
                </h2>
                <p className="m-0 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
            </motion.div>

            <motion.div
                {...enter}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative mt-6"
            >
                <div className="relative overflow-hidden" style={maskStyle}>
                    <div
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 flex gap-[18px]"
                        style={{
                            width: wallWidth,
                            height: planeHeight,
                            transform: `translate(-50%, -50%) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg)`,
                        }}
                    >
                        {cols.map((col, c) => (
                            <div key={c} className="rv-tc-col h-max min-w-0 flex-1" style={{ animation: reduce ? "none" : col.animation }}>
                                {col.tiles.map((tile, i) => (
                                    <Tile
                                        key={i}
                                        tile={tile}
                                        width={tileWidth}
                                        height={tileHeight}
                                        watch={watch}
                                        active={inView}
                                        unmountDelay={unmountDelay}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>

                    <div className="absolute inset-x-0 bottom-14 flex justify-center">
                        <CtaLink
                            href={ctaHref}
                            className="inline-flex h-12 items-center gap-2 rounded-full bg-zinc-900 px-[22px] text-sm font-bold text-white no-underline shadow-[0_10px_40px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:-translate-y-px dark:bg-zinc-100 dark:text-zinc-900 dark:shadow-[0_10px_40px_rgba(0,0,0,0.7)]"
                        >
                            {ctaLabel}
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </CtaLink>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}