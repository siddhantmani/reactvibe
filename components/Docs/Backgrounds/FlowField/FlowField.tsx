"use client";

import React, { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// types and default values

export type FlowFieldTheme = "auto" | "light" | "dark";

// Page colors behind the lines: light, and dark when your dark: classes are active
export const defaultFlowFieldBackgrounds = {
    light: "#fafafa",
    dark: "#050506",
};

export interface FlowFieldProps {
    children?: ReactNode; // Your hero content, drawn above the lines
    accentColor?: string; // Color of the highlighted streams; the rest are white (dark) or near-black (light)
    theme?: FlowFieldTheme; // "auto" follows your Tailwind dark mode, or force "light" / "dark"

    // Flow
    speed?: number; // How fast the particles travel, 0 to 3
    flowSpeed?: number; // How fast the field itself slowly turns, 0 = frozen paths, 1 = normal
    flowScale?: number; // Size of the swirls, 0.5 = many small, 2 = a few large
    particleCount?: number; // Number of particles drawing lines, 100 to 3000
    trailLength?: number; // How long the trails linger, 0.3 = short, 3 = long
    lineWidth?: number; // Thickness of the lines, 0.3 to 3
    accentShare?: number; // Share of streams in the accent color, 0 to 1
    brightness?: number; // Overall brightness of the lines, 0.2 to 2

    // Pointer
    interactive?: boolean; // The pointer stirs the flow, and a tap pushes the lines outward
    interactionRadius?: number; // Size of the area around the pointer that stirs the flow, in px
    interactionStrength?: number; // How strongly the pointer bends the flow, 0.2 to 3

    // Finish
    showGrain?: boolean; // Fine film grain over everything
    showVeil?: boolean; // Soft shade behind the center so text stays readable
    backgroundColor?: string; // Overrides the page color (#fafafa light, #050506 dark)

    // Layout
    minHeight?: number | string; // Minimum height of the section
    height?: number | string; // Fixed height, e.g. 760 or "100dvh"
    quality?: number; // Max pixel ratio the canvas draws at; lower is lighter on slower devices
    paused?: boolean; // Freeze the flow on the current frame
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

const STILL_TIME = 3; // The moment shown with reduced motion
const STILL_STEPS = 60; // Steps drawn at once for the still frame, so its lines already have length

// A prop that arrives as undefined or NaN falls back to its default
const num = (v: number | undefined, fallback: number) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);

// "auto" asks Tailwind itself: a hidden probe with "hidden dark:inline" is visible exactly when your
// dark: classes are active, wherever the .dark class lives (html, body or a wrapper) or if dark mode follows the system
function useIsDark(theme: FlowFieldTheme, probe: React.RefObject<HTMLSpanElement | null>) {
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

type Particle = { x: number; y: number; life: number; accent: boolean; pick: number };

export default function FlowField({
    children,
    accentColor = "#10b981",
    theme = "auto",
    speed = 1,
    flowSpeed = 1,
    flowScale = 1,
    particleCount = 700,
    trailLength = 1,
    lineWidth = 1,
    accentShare = 0.28,
    brightness = 1,
    interactive = true,
    interactionRadius = 160,
    interactionStrength = 1,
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
}: FlowFieldProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const probeRef = useRef<HTMLSpanElement>(null);
    const reduceMotion = useReducedMotion();
    const isDark = useIsDark(theme, probeRef);
    const forced = theme !== "auto";
    const accent = parseColor(accentColor).map((v) => Math.round(v * 255)) as RGB;
    // The canvas paints its own background so the trails can fade into it
    const bg = parseColor(backgroundColor ?? (isDark ? defaultFlowFieldBackgrounds.dark : defaultFlowFieldBackgrounds.light)).map((v) => Math.round(v * 255)) as RGB;

    // Live values the draw loop reads without restarting
    const settings = { isDark, accent, bg, speed, flowSpeed, flowScale, particleCount, trailLength, lineWidth, accentShare, brightness, interactive, interactionRadius, interactionStrength, paused, quality };
    const live = useRef(settings);
    live.current = settings;
    const redraw = useRef<() => void>(() => { });
    const bgKey = bg.join(",");
    useEffect(() => redraw.current(), [isDark, accentColor, bgKey, speed, flowSpeed, flowScale, particleCount, trailLength, lineWidth, accentShare, brightness, interactive, interactionRadius, interactionStrength, paused, quality]);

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
        let painted = "";
        let sinceClean = 0;
        let parts: Particle[] = [];
        // Pointer in canvas px, how much it is moving, and the last tap
        const pointer = { x: -1e4, y: -1e4, vx: 0, vy: 0, inside: false };
        let tap = { x: 0, y: 0, at: -10 };

        const respawn = (p: Particle) => {
            p.x = Math.random() * W;
            p.y = Math.random() * H;
            p.life = 120 + Math.random() * 200;
        };
        const seed = () => {
            const n = Math.round(Math.min(3000, Math.max(100, num(live.current.particleCount, 700))));
            while (parts.length < n) parts.push({ x: Math.random() * W, y: Math.random() * H, life: Math.random() * 200, accent: false, pick: Math.random() });
            parts.length = n;
        };

        const clearAll = () => {
            const b = live.current.bg;
            g.setTransform(dpr, 0, 0, dpr, 0, 0);
            g.fillStyle = `rgb(${b[0]},${b[1]},${b[2]})`;
            g.fillRect(0, 0, W, H);
            painted = b.join(",");
        };

        // One step of every particle; dt is in 60fps frames so the look matches any refresh rate
        const step = (dt: number) => {
            const L = live.current;
            g.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (painted !== L.bg.join(",")) clearAll();
            const b = L.bg;
            // Older lines fade a little each frame; longer trails fade slower
            const fade = Math.min(0.5, 0.07 / Math.min(3, Math.max(0.3, num(L.trailLength, 1)))) * dt;
            g.fillStyle = `rgba(${b[0]},${b[1]},${b[2]},${Math.min(1, fade).toFixed(4)})`;
            g.fillRect(0, 0, W, H);
            // The fade alone never fully reaches the background (8-bit rounding leaves a faint haze),
            // so every few frames each pixel is nudged one level toward it
            sinceClean += dt;
            if (sinceClean >= 4) {
                sinceClean = 0;
                const darkBg = b[0] + b[1] + b[2] < 384;
                g.globalCompositeOperation = darkBg ? "difference" : "lighter";
                g.fillStyle = "rgb(1,1,1)";
                g.fillRect(0, 0, W, H);
                g.globalCompositeOperation = darkBg ? "lighten" : "darken";
                g.fillStyle = `rgb(${b[0]},${b[1]},${b[2]})`;
                g.fillRect(0, 0, W, H);
                g.globalCompositeOperation = "source-over";
            }

            const sc = 1 / Math.min(2, Math.max(0.5, num(L.flowScale, 1)));
            const move = 1.3 * Math.min(3, Math.max(0, num(L.speed, 1))) * dt;
            const share = Math.min(1, Math.max(0, num(L.accentShare, 0.28)));
            const bright = Math.min(2, Math.max(0.2, num(L.brightness, 1)));
            const width = Math.min(3, Math.max(0.3, num(L.lineWidth, 1)));
            const radius = Math.max(20, num(L.interactionRadius, 160));
            const force = Math.min(3, Math.max(0.2, num(L.interactionStrength, 1)));
            const stir = L.interactive && pointer.inside;
            const tapAge = t - tap.at;
            const ink: RGB = L.isDark ? [255, 255, 255] : [10, 10, 12];
            const inkPath = new Path2D();
            const accentPath = new Path2D();

            for (const p of parts) {
                let ang = Math.sin(p.x * 0.0042 * sc + t * 0.15) * 2.1 + Math.cos(p.y * 0.0051 * sc - t * 0.11) * 2.1 + Math.sin((p.x + p.y) * 0.0013 * sc) * 1.4;
                let vx = Math.cos(ang) * move;
                let vy = Math.sin(ang) * move;
                // pointer: lines near it swirl around it and get dragged along with its motion
                if (stir) {
                    const dx = p.x - pointer.x;
                    const dy = p.y - pointer.y;
                    const d = Math.hypot(dx, dy);
                    if (d < radius && d > 0.001) {
                        const k = (1 - d / radius) * (1 - d / radius) * force;
                        vx += (-dy / d) * 1.6 * k * dt + pointer.vx * 0.35 * k * dt;
                        vy += (dx / d) * 1.6 * k * dt + pointer.vy * 0.35 * k * dt;
                    }
                }
                // tap: a ring that pushes lines outward as it spreads
                if (L.interactive && tapAge < 1.6) {
                    const dx = p.x - tap.x;
                    const dy = p.y - tap.y;
                    const d = Math.hypot(dx, dy);
                    const front = d - tapAge * 420;
                    if (d > 0.001 && Math.abs(front) < 60) {
                        const k = (1 - Math.abs(front) / 60) * (1 - tapAge / 1.6) * 4 * force;
                        vx += (dx / d) * k * dt;
                        vy += (dy / d) * k * dt;
                    }
                }
                const nx = p.x + vx;
                const ny = p.y + vy;
                p.accent = p.pick < share;
                const path = p.accent ? accentPath : inkPath;
                path.moveTo(p.x, p.y);
                path.lineTo(nx, ny);
                p.x = nx;
                p.y = ny;
                p.life -= dt;
                if (p.life < 0 || p.x < 0 || p.x > W || p.y < 0 || p.y > H) respawn(p);
            }
            g.lineCap = "round";
            g.lineWidth = 0.8 * width;
            g.strokeStyle = `rgba(${ink[0]},${ink[1]},${ink[2]},${Math.min(1, (L.isDark ? 0.16 : 0.12) * bright).toFixed(3)})`;
            g.stroke(inkPath);
            g.lineWidth = 1.2 * width;
            g.strokeStyle = `rgba(${L.accent[0]},${L.accent[1]},${L.accent[2]},${Math.min(1, 0.55 * bright).toFixed(3)})`;
            g.stroke(accentPath);
        };

        // A finished-looking frame drawn at once: used for reduced motion, while paused, and after a resize
        const still = () => {
            clearAll();
            for (let k = 0; k < STILL_STEPS; k++) step(1);
        };

        const resize = () => {
            dpr = Math.min(live.current.quality || 2, window.devicePixelRatio || 1);
            const w = canvas.offsetWidth;
            const h = canvas.offsetHeight;
            const changed = w !== W || h !== H || canvas.width !== Math.max(1, Math.round(w * dpr));
            W = w;
            H = h;
            if (!changed) return false;
            canvas.width = Math.max(1, Math.round(W * dpr));
            canvas.height = Math.max(1, Math.round(H * dpr));
            parts = [];
            seed();
            return true;
        };

        const loop = (now: number) => {
            if (!running) return;
            const dt = Math.min(3, (now - (last || now)) / (1000 / 60));
            last = now;
            t += (dt / 60) * Math.max(0, num(live.current.flowSpeed, 1));
            pointer.vx *= 0.85;
            pointer.vy *= 0.85;
            step(dt);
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
        still();
        redraw.current = () => {
            const resized = resize();
            seed();
            if (live.current.paused) stop();
            else start();
            if (!running) still();
            else if (resized) clearAll();
        };

        const ro = new ResizeObserver(() => {
            if (resize()) still();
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

        const toCanvas = (e: PointerEvent) => {
            const r = canvas.getBoundingClientRect();
            const k = W / (r.width || 1);
            return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k };
        };
        const host = sectionRef.current;
        const onMove = (e: PointerEvent) => {
            const p = toCanvas(e);
            if (pointer.inside) {
                pointer.vx = pointer.vx * 0.6 + (p.x - pointer.x) * 0.4;
                pointer.vy = pointer.vy * 0.6 + (p.y - pointer.y) * 0.4;
            }
            pointer.x = p.x;
            pointer.y = p.y;
            pointer.inside = true;
        };
        const onLeave = () => {
            pointer.inside = false;
            pointer.vx = pointer.vy = 0;
        };
        const onDown = (e: PointerEvent) => {
            const p = toCanvas(e);
            tap = { x: p.x, y: p.y, at: t };
        };
        host?.addEventListener("pointermove", onMove);
        host?.addEventListener("pointerleave", onLeave);
        host?.addEventListener("pointerdown", onDown);
        start();

        return () => {
            stop();
            ro.disconnect();
            io.disconnect();
            document.removeEventListener("visibilitychange", onVisibility);
            host?.removeEventListener("pointermove", onMove);
            host?.removeEventListener("pointerleave", onLeave);
            host?.removeEventListener("pointerdown", onDown);
            redraw.current = () => { };
        };
    }, [reduceMotion]);

    const sectionStyle: CSSProperties = {
        backgroundColor: backgroundColor ?? (forced ? (isDark ? defaultFlowFieldBackgrounds.dark : defaultFlowFieldBackgrounds.light) : undefined),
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