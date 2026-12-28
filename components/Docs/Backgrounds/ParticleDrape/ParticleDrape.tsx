"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// types and default values

export type ParticleDrapeTheme = "auto" | "light" | "dark";

// Page colors behind the fabric: light, and dark when <html> has the .dark class
export const defaultParticleDrapeBackgrounds = {
    light: "#fafafa",
    dark: "#050506",
};

export interface ParticleDrapeProps {
    children?: ReactNode; // Your hero content, drawn above the fabric
    accentColor?: string; // Color of the dots; the sheen runs toward white
    theme?: ParticleDrapeTheme; // "auto" follows the .dark class on <html>, or force "light" / "dark"

    // Fabric
    speed?: number; // 1 = normal; 0.5 = slow drift, 2 = fast
    foldDepth?: number; // How deep the folds are, 0 = flat sheet, 2 = heavy folds
    twist?: number; // How much the sheet twists over itself, 0 = flat, 2 = a lot
    size?: number; // Scale of the sheet, 0.5 to 2
    positionX?: number; // Horizontal center of the sheet, 0 = left edge, 1 = right edge
    positionY?: number; // Vertical center of the sheet, 0 = top edge, 1 = bottom edge
    columns?: number; // Dots across the sheet
    rows?: number; // Dots down the sheet

    // Light
    dotSize?: number; // Size of each dot, 0.5 to 3
    brightness?: number; // Overall brightness of the dots, 0.2 to 2
    sheen?: number; // Strength of the bright highlights along the folds, 0 to 2

    // Pointer
    interactive?: boolean; // Dots move aside around the pointer, and a tap sends a ring through the fabric
    interactionRadius?: number; // Size of the area around the pointer, in px
    interactionStrength?: number; // How far the dots move aside, 0 to 2

    // Finish
    showGrain?: boolean; // Fine film grain over everything
    showVeil?: boolean; // Soft shade behind the center so text stays readable
    backgroundColor?: string; // Overrides the page color (#fafafa light, #050506 dark)

    // Layout
    minHeight?: number | string; // Minimum height of the section
    height?: number | string; // Fixed height, e.g. 760 or "100dvh"
    quality?: number; // Max pixel ratio the canvas draws at; lower is lighter on the GPU
    paused?: boolean; // Freeze the fabric on the current frame
    animateIn?: boolean; // Blur-in entrance on first view
    className?: string; // Extra classes on the section
    contentClassName?: string; // Extra classes on the content wrapper
}

// shaders

// A sheet of fabric made of a grid of dots. It folds and twists in 3D, and each dot is lit by how
// its patch of fabric faces the light, so the folds catch bright edges like silk.
const DRAPE_VS = `
precision highp float;
attribute vec3 aG;
uniform float uTime; uniform vec2 uRes; uniform float uDpr; uniform vec3 uMouse;
uniform float uFold; uniform float uTwist; uniform vec2 uCenter; uniform float uScale; uniform float uDot; uniform float uBright; uniform float uSheen;
uniform float uRadius; uniform float uPush; uniform vec4 uTap; // tap: x, y, start time, strength
uniform vec3 uAccent; uniform vec3 uHi; uniform vec3 uHot; uniform vec3 uInk; uniform float uDark;
varying vec3 vCol; varying float vA;
vec3 cloth(vec2 uv, float t) {
float x = uv.x * 2.1;
float y = uv.y * 1.25;
float z = 0.0;
z += 0.46 * sin(x * 1.5 + y * 0.8 + t * 0.33);
z += 0.26 * sin(x * 2.6 - y * 1.6 + t * 0.47 + 1.3);
z += 0.12 * sin(x * 4.4 + y * 2.7 - t * 0.66 + 2.1);
z += 0.05 * sin(x * 7.1 - y * 4.3 + t * 0.9 + 0.7);
z *= uFold;
float tw = ((y + 0.35) * 1.05 + 0.2 * sin(t * 0.17) + 0.3 * sin(x * 0.7 + t * 0.21)) * uTwist;
float c = cos(tw); float s = sin(tw);
vec3 p = vec3(c * x + s * z, y + 0.08 * sin(x * 2.0 + t * 0.3), -s * x + c * z);
return p;
}
vec3 project(vec3 p) {
float f = uRes.y * 1.05 * uScale;
float zc = p.z + 3.8;
return vec3(uRes.x * uCenter.x + p.x * f / zc, uRes.y * uCenter.y - p.y * f / zc, zc);
}
void main() {
float t = uTime * 0.6;
vec2 uv = aG.xy * 2.0 - 1.0;
vec3 P = cloth(uv, t);
vec3 Pu = cloth(uv + vec2(0.004, 0.0), t);
vec3 Pv = cloth(uv + vec2(0.0, 0.004), t);
vec3 N = normalize(cross(Pu - P, Pv - P));
vec3 S = project(P);
vec3 V = normalize(vec3(0.0, 0.0, -3.8) - P);
vec3 L = normalize(vec3(-0.45, 0.5, -0.75));
float diff = abs(dot(N, L));
float rim = pow(1.0 - abs(dot(N, V)), 2.5);
float spec = pow(max(dot(reflect(-L, N * sign(dot(N, V))), V), 0.0), 18.0);
vec2 d = S.xy - uMouse.xy;
float md = length(d);
float R = uRadius;
float push = uMouse.z * exp(-md * md / (R * R));
S.xy += (d / max(md, 1.0)) * push * R * 0.18 * uPush;
// a tap sends a ring out through the fabric, pushing the dots aside as it passes
float ring = 0.0;
float age = uTime - uTap.z;
if (uTap.w > 0.0 && age >= 0.0 && age < 2.5) {
vec2 dt = S.xy - uTap.xy;
float dl = length(dt);
ring = exp(-pow((dl - age * uRes.y * 0.55) / (uRes.y * 0.05), 2.0)) * exp(-age * 1.6) * uTap.w;
S.xy += (dt / max(dl, 1.0)) * ring * uRes.y * 0.03;
}
push = push * uPush + ring;
gl_Position = vec4(S.x / uRes.x * 2.0 - 1.0, 1.0 - S.y / uRes.y * 2.0, 0.0, 1.0);
float depth = clamp((6.4 - S.z) / 3.0, 0.35, 1.0);
float edge = smoothstep(0.0, 0.08, aG.x) * smoothstep(1.0, 0.92, aG.x) * smoothstep(0.0, 0.08, aG.y) * smoothstep(1.0, 0.92, aG.y);
float b = (0.14 + 1.2 * pow(diff, 1.4) + 0.85 * rim + 1.0 * spec * uSheen + push * 0.9) * uBright;
gl_PointSize = (1.05 + 0.7 * depth + spec * 1.2 * uSheen) * uDpr * uDot;
vCol = mix(mix(uAccent, uHi, 0.5), uHot, clamp(spec * 1.4 * uSheen + rim * 0.35 + push * 0.6, 0.0, 1.0));
vA = clamp(b, 0.0, 1.4 * max(uBright, 1.0)) * edge * depth * (0.8 + 0.2 * aG.z) * mix(1.1, 1.0, uDark);
}
`;

const DRAPE_FS = `
precision mediump float;
varying vec3 vCol; varying float vA;
void main() { vec2 q = gl_PointCoord - 0.5; float a = vA * smoothstep(0.5, 0.2, length(q)); gl_FragColor = vec4(vCol * a, a); }
`;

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

const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

// Dark mode lights the fabric up toward white; light mode inks them darker so they read on a pale page
function paletteFor(accent: string, dark: boolean) {
    const A = parseColor(accent);
    // A very light accent (like white) would vanish on a pale page, so light mode inks it darker
    const lum = 0.2126 * A[0] + 0.7152 * A[1] + 0.0722 * A[2];
    const ink = Math.max(0, (lum - 0.6) / 0.4) * 0.5;
    return dark
        ? { uAccent: A, uHi: mix(A, [1, 1, 1], 0.55), uHot: [1, 0.97, 0.99] as RGB, uInk: [1, 1, 1] as RGB, uDark: 1 }
        : { uAccent: mix(A, [0, 0, 0], 0.08 + ink), uHi: mix(A, [0, 0, 0], 0.3 + ink * 0.6), uHot: mix(A, [0, 0, 0], 0.55 + ink * 0.3), uInk: [0.09, 0.09, 0.11] as RGB, uDark: 0 };
}

// Seeded random so the fabric looks the same on every load
function seeded(seed: number) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let x = a;
        x = Math.imul(x ^ (x >>> 15), x | 1);
        x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
        return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
}

const GRAIN =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.6'/%3E%3C/svg%3E\")";

const STILL_TIME = 14; // The frame shown with reduced motion

// "auto" follows the .dark class on <html>, the same switch Tailwind's dark: classes use
function useIsDark(theme: ParticleDrapeTheme) {
    const [dark, setDark] = useState(theme === "dark");
    useEffect(() => {
        if (theme !== "auto") {
            setDark(theme === "dark");
            return;
        }
        const root = document.documentElement;
        const read = () => setDark(root.classList.contains("dark"));
        read();
        const mo = new MutationObserver(read);
        mo.observe(root, { attributes: true, attributeFilter: ["class"] });
        return () => mo.disconnect();
    }, [theme]);
    return dark;
}

// components

type Layer = {
    p: WebGLProgram;
    uniforms: Record<string, WebGLUniformLocation | null>;
    attribs: { loc: number; buf: WebGLBuffer; size: number }[];
    mode: number;
    count: number;
    kind: "dots";
};

export default function ParticleDrape({
    children,
    accentColor = "#a5b4fc",
    theme = "auto",
    speed = 1,
    foldDepth = 1,
    twist = 1,
    size = 1,
    positionX = 0.56,
    positionY = 0.47,
    columns = 300,
    rows = 160,
    dotSize = 1,
    brightness = 1,
    sheen = 1,
    interactive = true,
    interactionRadius = 280,
    interactionStrength = 1,
    showGrain = true,
    showVeil = true,
    backgroundColor,
    minHeight = 640,
    height,
    quality = 1.5,
    paused = false,
    animateIn = true,
    className = "",
    contentClassName = "",
}: ParticleDrapeProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const isDark = useIsDark(theme);
    const forced = theme !== "auto";
    const [glFailed, setGlFailed] = useState(false);

    // Live values the render loop reads without restarting WebGL
    const settings = { palette: paletteFor(accentColor, isDark), speed, foldDepth, twist, size, positionX, positionY, dotSize, brightness, sheen, interactive, interactionRadius, interactionStrength, paused, quality };
    const live = useRef(settings);
    live.current = settings;
    const redraw = useRef<() => void>(() => { });
    useEffect(() => redraw.current(), [accentColor, isDark, speed, foldDepth, twist, size, positionX, positionY, dotSize, brightness, sheen, interactive, interactionRadius, interactionStrength, paused]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
        if (!gl) {
            setGlFailed(true);
            return;
        }

        const compile = (type: number, src: string) => {
            const s = gl.createShader(type)!;
            gl.shaderSource(s, src);
            gl.compileShader(s);
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
            return s;
        };
        const buffers: WebGLBuffer[] = [];
        const layer = (kind: Layer["kind"], vs: string, fs: string, attribs: Record<string, [Float32Array, number]>, mode: number, count: number): Layer => {
            const p = gl.createProgram()!;
            gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
            gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
            gl.linkProgram(p);
            const uniforms: Record<string, WebGLUniformLocation | null> = {};
            const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
            for (let i = 0; i < n; i++) {
                const info = gl.getActiveUniform(p, i);
                if (info) uniforms[info.name] = gl.getUniformLocation(p, info.name);
            }
            const list = Object.entries(attribs).map(([name, [data, size]]) => {
                const buf = gl.createBuffer()!;
                buffers.push(buf);
                gl.bindBuffer(gl.ARRAY_BUFFER, buf);
                gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
                return { loc: gl.getAttribLocation(p, name), buf, size };
            });
            return { p, uniforms, attribs: list, mode, count, kind };
        };

        // Dots: a grid across the sheet (u, v) plus a random brightness per dot
        const rand = seeded(1337);
        const C = Math.max(2, Math.round(columns));
        const Rw = Math.max(2, Math.round(rows));
        const grid = new Float32Array(C * Rw * 3);
        let o = 0;
        for (let j = 0; j < Rw; j++) {
            for (let i = 0; i < C; i++) {
                grid.set([i / (C - 1), j / (Rw - 1), rand()], o);
                o += 3;
            }
        }

        const layers: Layer[] = [
            layer("dots", DRAPE_VS, DRAPE_FS, { aG: [grid, 3] }, gl.POINTS, C * Rw),
        ];

        let W = 0;
        let H = 0;
        let dpr = 1;
        let t = STILL_TIME;
        let raf = 0;
        let last = 0;
        let running = false;
        let visible = true;

        // Pointer: eased position and presence, and the last tap
        const mouse = { x: 0, y: 0, s: 0, tx: 0, ty: 0, ts: 0 };
        const tap = [0, 0, -100, 0];

        const set = (u: Record<string, WebGLUniformLocation | null>, name: string, v: number | number[]) => {
            const loc = u[name];
            if (!loc) return;
            if (typeof v === "number") gl.uniform1f(loc, v);
            else if (v.length === 2) gl.uniform2f(loc, v[0], v[1]);
            else gl.uniform3f(loc, v[0], v[1], v[2]);
        };

        const draw = () => {
            const L = live.current;
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE);
            for (const layer of layers) {
                if (layer.count === 0) continue;
                gl.useProgram(layer.p);
                for (const at of layer.attribs) {
                    if (at.loc < 0) continue;
                    gl.bindBuffer(gl.ARRAY_BUFFER, at.buf);
                    gl.enableVertexAttribArray(at.loc);
                    gl.vertexAttribPointer(at.loc, at.size, gl.FLOAT, false, 0, 0);
                }
                const u = layer.uniforms;
                set(u, "uTime", t);
                set(u, "uRes", [W * dpr, H * dpr]);
                set(u, "uDpr", dpr);
                set(u, "uFold", Math.min(2, Math.max(0, L.foldDepth)));
                set(u, "uTwist", Math.min(2, Math.max(0, L.twist)));
                set(u, "uScale", Math.min(2, Math.max(0.5, L.size)));
                set(u, "uCenter", [L.positionX, L.positionY]);
                set(u, "uDot", Math.min(3, Math.max(0.5, L.dotSize)));
                set(u, "uBright", Math.min(2, Math.max(0.2, L.brightness)));
                set(u, "uSheen", Math.min(2, Math.max(0, L.sheen)));
                set(u, "uRadius", Math.max(20, L.interactionRadius) * dpr);
                set(u, "uPush", L.interactive ? Math.min(2, Math.max(0, L.interactionStrength)) : 0);
                set(u, "uMouse", [mouse.x * dpr, mouse.y * dpr, L.interactive ? mouse.s : 0]);
                if (u.uTap) gl.uniform4f(u.uTap, tap[0] * dpr, tap[1] * dpr, tap[2], L.interactive ? tap[3] : 0);
                for (const [key, v] of Object.entries(L.palette)) set(u, key, v as number | number[]);
                gl.drawArrays(layer.mode, 0, layer.count);
                for (const at of layer.attribs) if (at.loc >= 0) gl.disableVertexAttribArray(at.loc);
            }
        };

        const resize = () => {
            dpr = Math.min(live.current.quality || 1.5, window.devicePixelRatio || 1);
            W = canvas.offsetWidth;
            H = canvas.offsetHeight;
            canvas.width = Math.max(1, Math.round(W * dpr));
            canvas.height = Math.max(1, Math.round(H * dpr));
        };

        const loop = (now: number) => {
            if (!running) return;
            const dt = Math.min(0.05, (now - (last || now)) / 1000);
            last = now;
            t += dt * Math.max(0, live.current.speed);
            const ease = 1 - Math.pow(0.0002, dt);
            mouse.x += (mouse.tx - mouse.x) * ease;
            mouse.y += (mouse.ty - mouse.y) * ease;
            mouse.s += (mouse.ts - mouse.s) * (1 - Math.pow(0.03, dt));
            draw();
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
        draw();
        redraw.current = () => {
            if (live.current.paused) stop();
            else start();
            if (!running) draw();
        };

        const ro = new ResizeObserver(() => {
            resize();
            draw();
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
        const onLost = (e: Event) => {
            e.preventDefault();
            stop();
        };
        canvas.addEventListener("webglcontextlost", onLost);

        const host = sectionRef.current;
        const local = (e: PointerEvent) => {
            const r = canvas.getBoundingClientRect();
            const k = canvas.offsetWidth / (r.width || 1);
            return [(e.clientX - r.left) * k, (e.clientY - r.top) * k];
        };
        const onMove = (e: PointerEvent) => {
            if (!live.current.interactive) return;
            const [x, y] = local(e);
            if (mouse.s < 0.02) {
                mouse.x = x;
                mouse.y = y;
            }
            mouse.tx = x;
            mouse.ty = y;
            mouse.ts = 1;
        };
        const onLeave = () => {
            mouse.ts = 0;
        };
        const onDown = (e: PointerEvent) => {
            const L = live.current;
            if (!L.interactive) return;
            const [x, y] = local(e);
            tap[0] = x;
            tap[1] = y;
            tap[2] = t;
            tap[3] = Math.min(2, Math.max(0, L.interactionStrength));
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
            canvas.removeEventListener("webglcontextlost", onLost);
            host?.removeEventListener("pointermove", onMove);
            host?.removeEventListener("pointerleave", onLeave);
            host?.removeEventListener("pointerdown", onDown);
            redraw.current = () => { };
            for (const l of layers) gl.deleteProgram(l.p);
            for (const b of buffers) gl.deleteBuffer(b);
        };
    }, [columns, rows, reduceMotion]);

    const accent = paletteFor(accentColor, isDark).uAccent.map((v) => Math.round(v * 255)).join(", ");
    const sectionStyle: CSSProperties = {
        backgroundColor: backgroundColor ?? (forced ? (isDark ? defaultParticleDrapeBackgrounds.dark : defaultParticleDrapeBackgrounds.light) : undefined),
        minHeight: typeof minHeight === "number" ? `${minHeight}px` : minHeight,
        height: typeof height === "number" ? `${height}px` : height,
    };

    return (
        <section ref={sectionRef} className={`relative isolate flex w-full items-center justify-center overflow-hidden bg-[#fafafa] dark:bg-[#050506] ${className}`} style={sectionStyle}>
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                initial={animateIn && !reduceMotion ? { opacity: 0, filter: "blur(4px)" } : false}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
                {/* Fallback when WebGL is not available */}
                {glFailed && (
                    <div
                        className="absolute inset-0"
                        style={{ background: `radial-gradient(ellipse 45% 40% at ${positionX * 100}% ${positionY * 100}%, rgba(${accent}, ${isDark ? 0.18 : 0.12}), transparent 70%)` }}
                    />
                )}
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
                            style={{ background: "radial-gradient(ellipse 34% 30% at 50% 50%, rgba(250,250,250,0.6), transparent 100%)" }}
                        />
                        <div
                            className={forced ? (isDark ? "absolute inset-0" : "hidden") : "absolute inset-0 hidden dark:block"}
                            style={{ background: "radial-gradient(ellipse 34% 30% at 50% 50%, rgba(5,5,6,0.55), transparent 100%)" }}
                        />
                    </>
                )}
            </motion.div>

            <div className={`relative z-10 w-full ${contentClassName}`}>{children}</div>
        </section>
    );
}