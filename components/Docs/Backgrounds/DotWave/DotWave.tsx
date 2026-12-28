"use client";

import React, { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// types and default values

export type DotWaveTheme = "auto" | "light" | "dark";

// Page colors behind the dots: light, and dark when your dark: classes are active
export const defaultDotWaveBackgrounds = {
    light: "#fafafa",
    dark: "#050506",
};

export interface DotWaveProps {
    children?: ReactNode; // Your hero content, drawn above the dots
    accentColor?: string; // Color of the wave crests; the rest of the dots are white (dark) or near-black (light)
    theme?: DotWaveTheme; // "auto" follows your Tailwind dark mode, or force "light" / "dark"

    // Wave
    speed?: number; // 1 = normal; 0.5 = calm, 2 = fast
    waveHeight?: number; // 0 = flat grid, 1 = normal, 2 = big swells
    horizon?: number; // Where the far edge of the grid sits, 0.2 to 0.8 of the height from the top
    rows?: number; // Rows of dots from the horizon to the bottom edge
    dotGap?: number; // Space between dots along a row, in px (4 is the smallest)
    dotSize?: number; // Size of the dots, 0.5 to 3
    brightness?: number; // Overall brightness of the dots, 0.2 to 2
    showCrests?: boolean; // Paint the tops of the waves in the accent color

    // Ripples
    interactive?: boolean; // Hovering and tapping send ripples across the grid
    rippleStrength?: number; // How big the ripples are, 0.2 to 2

    // Finish
    showGrain?: boolean; // Fine film grain over everything
    showVeil?: boolean; // Soft shade behind the center so text stays readable
    backgroundColor?: string; // Overrides the page color (#fafafa light, #050506 dark)

    // Layout
    minHeight?: number | string; // Minimum height of the section
    height?: number | string; // Fixed height, e.g. 760 or "100dvh"
    quality?: number; // Max pixel ratio the canvas draws at; lower is lighter on slower devices
    paused?: boolean; // Freeze the wave on the current frame
    animateIn?: boolean; // Blur-in entrance on first view
    className?: string; // Extra classes on the section
    contentClassName?: string; // Extra classes on the content wrapper
}

// helpers

type RGB = [number, number, number];

// Reads any CSS color (hex, rgb(), named) into 0..1 channels
function parseColor(input: string): RGB {
    const hex = input.trim().replace("#", "");
    if (/^[0-9a-f]{3}$/i.test(hex)) return [0, 1, 2].map((i) => parseInt(hex[i] + hex[i], 16) / 255) as RGB;
    if (/^[0-9a-f]{6}([0-9a-f]{2})?$/i.test(hex)) return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as RGB;
    if (typeof document !== "undefined") {
        const ctx = document.createElement("canvas").getContext("2d");
        if (ctx) {
            ctx.fillStyle = "#8b5cf6";
            ctx.fillStyle = input;
            const v = ctx.fillStyle;
            if (v.startsWith("#")) return parseColor(v);
            const m = v.match(/[\d.]+/g);
            if (m) return [Number(m[0]) / 255, Number(m[1]) / 255, Number(m[2]) / 255];
        }
    }
    return [0.545, 0.361, 0.965];
}

const GRAIN =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.6'/%3E%3C/svg%3E\")";

const STILL_TIME = 3; // The frame shown with reduced motion

// A prop that arrives as undefined or NaN falls back to its default
const num = (v: number | undefined, fallback: number) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);

// "auto" asks Tailwind itself: a hidden probe with "hidden dark:inline" is visible exactly when your
// dark: classes are active, wherever the .dark class lives (html, body or a wrapper) or if dark mode follows the system
function useIsDark(theme: DotWaveTheme, probe: React.RefObject<HTMLSpanElement | null>) {
    const [dark, setDark] = useState(theme === "dark");
    useEffect(() => {
        if (theme !== "auto") {
            setDark(theme === "dark");
            return;
        }
        const read = () => {
            const el = probe.current;
            setDark(el ? getComputedStyle(el).display !== "none" : document.documentElement.classList.contains("dark"));
        };
        read();
        const mo = new MutationObserver(read);
        mo.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["class", "data-theme"] });
        const mq = window.matchMedia("(prefers-color-scheme: dark)");
        mq.addEventListener("change", read);
        return () => {
            mo.disconnect();
            mq.removeEventListener("change", read);
        };
    }, [theme, probe]);
    return dark;
}

// components

type Ripple = { x: number; z: number; at: number; amp: number };

export default function DotWave({
    children,
    accentColor = "#22d3ee",
    theme = "auto",
    speed = 1,
    waveHeight = 1,
    horizon = 0.5,
    rows = 66,
    dotGap = 4,
    dotSize = 0.5,
    brightness = 1,
    showCrests = true,
    interactive = true,
    rippleStrength = 1,
    showGrain = false,
    showVeil = true,
    backgroundColor,
    minHeight = 640,
    height,
    quality = 2,
    paused = false,
    animateIn = true,
    className = "",
    contentClassName = "",
}: DotWaveProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const probeRef = useRef<HTMLSpanElement>(null);
    const reduceMotion = useReducedMotion();
    const isDark = useIsDark(theme, probeRef);
    const forced = theme !== "auto";
    const accent = parseColor(accentColor).map((v) => Math.round(v * 255)) as RGB;

    // Live values the draw loop reads without restarting
    const settings = { isDark, accent, speed, waveHeight, horizon, rows, dotGap, dotSize, brightness, showCrests, interactive, rippleStrength, paused, quality };
    const live = useRef(settings);
    live.current = settings;
    const redraw = useRef<() => void>(() => { });
    useEffect(() => redraw.current(), [isDark, accentColor, speed, waveHeight, horizon, rows, dotGap, dotSize, brightness, showCrests, interactive, rippleStrength, paused, quality]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const g = canvas.getContext("2d");
        if (!g) return;

        let W = 0;
        let H = 0;
        let dpr = 1;
        let t = STILL_TIME;
        let raf = 0;
        let last = 0;
        let running = false;
        let visible = true;
        const ripples: Ripple[] = [];
        let lastMove = { x: -1e4, y: -1e4, at: 0 };

        // The camera looking over the grid: focal length, height above it, and the depth range drawn
        const camera = () => {
            const L = live.current;
            return { horizonY: H * Math.min(0.8, Math.max(0.2, num(L.horizon, 0.5))), f: H * 0.8, camH: 1.1, zMin: 2.2, zMax: 30 };
        };

        const paint = () => {
            const L = live.current;
            g.setTransform(dpr, 0, 0, dpr, 0, 0);
            g.clearRect(0, 0, W, H);
            const ink: RGB = L.isDark ? [255, 255, 255] : [10, 10, 12];
            const { horizonY, f, camH, zMin, zMax } = camera();
            const rowCount = Math.max(4, Math.round(num(L.rows, 66)));
            const gap = Math.max(4, num(L.dotGap, 4));
            const amp = Math.max(0, num(L.waveHeight, 1));
            const size = Math.min(3, Math.max(0.5, num(L.dotSize, 0.5)));
            const bright = Math.min(2, Math.max(0.2, num(L.brightness, 1)));
            const rip = L.interactive ? ripples.filter((r) => t - r.at < 4) : [];
            // Rows are spaced by depth, back to front; dots keep an even spacing on screen so the grid reads as one surface
            for (let i = rowCount; i >= 0; i--) {
                const z = zMin * Math.pow(zMax / zMin, i / rowCount);
                const near = 1 - i / rowCount;
                const dx = (gap * z) / f;
                const half = ((W / 2 + 20) * z) / f;
                for (let x = -half; x <= half; x += dx) {
                    let wave = (Math.sin(x * 0.9 + t * 1.1) * 0.45 + Math.cos(z * 0.55 - t * 1.3) * 0.45 + Math.sin(x * 0.6 + z * 0.4 + t * 0.6) * 0.3) * amp;
                    // ripples: rings spreading out from where the pointer touched the grid
                    let stir = 0;
                    for (const r of rip) {
                        const age = t - r.at;
                        const d = Math.hypot(x - r.x, z - r.z);
                        const front = d - age * 2.2;
                        const env = Math.exp(-front * front * 1.6) * Math.exp(-age * 0.9);
                        const h = Math.sin(front * 4.5) * env * r.amp * 2.2;
                        wave += h;
                        stir += Math.abs(h);
                    }
                    const sx = W / 2 + (x * f) / z;
                    const sy = horizonY + ((camH - wave * 0.32) * f) / z;
                    if (sy > H + 4 || sy < -4) continue;
                    const crest = Math.max(0, (wave - 0.35 * Math.max(amp, 0.3)) / (0.85 * Math.max(amp, 0.3))) + Math.min(1, stir);
                    const a = (0.12 + 0.75 * Math.pow(near, 0.9)) * (0.45 + 0.55 * Math.min(1, crest * 1.4 + 0.25)) * bright;
                    const col = L.showCrests && crest > 0.2 ? L.accent : ink;
                    g.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${Math.min(0.95, a).toFixed(3)})`;
                    const s = (0.8 + near * 1.8 + crest * 0.8) * size;
                    g.fillRect(sx - s / 2, sy - s / 2, s, s);
                }
            }
        };

        const resize = () => {
            dpr = Math.min(live.current.quality || 2, window.devicePixelRatio || 1);
            W = canvas.offsetWidth;
            H = canvas.offsetHeight;
            canvas.width = Math.max(1, Math.round(W * dpr));
            canvas.height = Math.max(1, Math.round(H * dpr));
        };

        const loop = (now: number) => {
            if (!running) return;
            const dt = Math.min(0.05, (now - (last || now)) / 1000);
            last = now;
            t += dt * Math.max(0, num(live.current.speed, 1));
            paint();
            raf = requestAnimationFrame(loop);
        };
        const start = () => {
            if (running || reduceMotion || live.current.paused || !visible || document.hidden) return;
            running = true;
            last = 0;
            raf = requestAnimationFrame(loop);
        };
        const stop = () => {
            running = false;
            cancelAnimationFrame(raf);
        };

        resize();
        paint();
        redraw.current = () => {
            resize();
            if (live.current.paused) stop();
            else start();
            if (!running) paint();
        };

        const ro = new ResizeObserver(() => {
            resize();
            paint();
        });
        ro.observe(canvas);
        const io = new IntersectionObserver((entries) => {
            visible = entries[0].isIntersecting;
            if (visible) start();
            else stop();
        });
        io.observe(canvas);
        const onVisibility = () => (document.hidden ? stop() : start());
        document.addEventListener("visibilitychange", onVisibility);

        // Turns a point on screen into a spot on the grid (ignores the sky above the horizon)
        const addRipple = (clientX: number, clientY: number, amount: number) => {
            const L = live.current;
            if (!L.interactive || reduceMotion || L.paused) return;
            const r = canvas.getBoundingClientRect();
            const k = W / (r.width || 1);
            const sx = (clientX - r.left) * k;
            const sy = (clientY - r.top) * k;
            const { horizonY, f, camH, zMin, zMax } = camera();
            const below = sy - horizonY;
            if (below < 4) return;
            const z = Math.min(zMax, Math.max(zMin, (camH * f) / below));
            const x = ((sx - W / 2) * z) / f;
            ripples.push({ x, z, at: t, amp: amount * Math.min(2, Math.max(0.2, num(L.rippleStrength, 1))) });
            if (ripples.length > 12) ripples.shift();
        };
        const host = sectionRef.current;
        const onMove = (e: PointerEvent) => {
            const now = performance.now();
            if (now - lastMove.at < 70 || Math.hypot(e.clientX - lastMove.x, e.clientY - lastMove.y) < 14) return;
            lastMove = { x: e.clientX, y: e.clientY, at: now };
            addRipple(e.clientX, e.clientY, 0.12);
        };
        const onDown = (e: PointerEvent) => addRipple(e.clientX, e.clientY, 0.35);
        host?.addEventListener("pointermove", onMove);
        host?.addEventListener("pointerdown", onDown);
        start();

        return () => {
            stop();
            ro.disconnect();
            io.disconnect();
            document.removeEventListener("visibilitychange", onVisibility);
            host?.removeEventListener("pointermove", onMove);
            host?.removeEventListener("pointerdown", onDown);
            redraw.current = () => { };
        };
    }, [reduceMotion]);

    const sectionStyle: CSSProperties = {
        backgroundColor: backgroundColor ?? (forced ? (isDark ? defaultDotWaveBackgrounds.dark : defaultDotWaveBackgrounds.light) : undefined),
        minHeight: typeof minHeight === "number" ? `${minHeight}px` : minHeight,
        height: typeof height === "number" ? `${height}px` : height,
    };

    return (
        <section ref={sectionRef} className={`relative isolate flex w-full items-center justify-center overflow-hidden bg-[#fafafa] dark:bg-[#050506] ${className}`} style={sectionStyle}>
            {/* Tells the component when your dark: classes are active */}
            <span ref={probeRef} aria-hidden="true" className="hidden dark:inline" />
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                initial={animateIn && !reduceMotion ? { opacity: 0, filter: "blur(4px)" } : false}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
                <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
                {showGrain && (
                    <div
                        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.22]"
                        style={{ backgroundImage: GRAIN, mixBlendMode: "overlay", opacity: forced ? (isDark ? 0.22 : 0.35) : undefined }}
                    />
                )}
                {showVeil && (
                    <>
                        <div
                            className={forced ? (isDark ? "hidden" : "absolute inset-0") : "absolute inset-0 dark:hidden"}
                            style={{ background: "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(250,250,250,0.55), transparent 75%)" }}
                        />
                        <div
                            className={forced ? (isDark ? "absolute inset-0" : "hidden") : "absolute inset-0 hidden dark:block"}
                            style={{ background: "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(5,5,6,0.55), transparent 75%)" }}
                        />
                    </>
                )}
            </motion.div>

            <div className={`relative z-10 w-full ${contentClassName}`}>{children}</div>
        </section>
    );
}