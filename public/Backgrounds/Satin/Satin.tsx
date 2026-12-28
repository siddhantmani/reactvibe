"use client";

import React, { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// types and default values

export type SatinTheme = "auto" | "light" | "dark";

// Page colors behind the satin: light, and dark when <html> has the .dark class
export const defaultSatinBackgrounds = {
    light: "#fafafa",
    dark: "#050506",
};

export interface SatinProps {
    children?: ReactNode; // Your hero content, drawn above the satin
    accentColor?: string; // Color of the silk; dark mode deepens it, light mode makes it a pale pearl
    theme?: SatinTheme; // "auto" follows the .dark class on <html>, or force "light" / "dark"

    // Fabric
    speed?: number; // 1 = normal; 0.5 = slow drift, 2 = fast
    foldSize?: number; // Size of the folds, 0.5 = many small folds, 2 = a few large ones
    foldDepth?: number; // How deep the folds and creases are, 0.3 to 2
    angle?: number; // Direction the folds run, in degrees

    // Light
    brightness?: number; // Overall brightness, 0.2 to 2
    gloss?: number; // Sharp glossy highlights on the fold tops, 0 to 2
    sheen?: number; // Soft silky sheen running along the folds, 0 to 2
    vignette?: number; // Darkening toward the edges, 0 = none, 1 = normal

    // Pointer
    interactive?: boolean; // The light follows the pointer, and a tap drops a ripple into the fabric
    lightFollow?: number; // How far the light swings with the pointer, 0 to 2
    rippleStrength?: number; // How strong the tap ripple is, 0 to 2

    // Finish
    showGrain?: boolean; // Fine film grain over everything
    showVeil?: boolean; // Soft shade behind the center so text stays readable
    backgroundColor?: string; // Page color shown before the satin draws (#fafafa light, #050506 dark)

    // Layout
    minHeight?: number | string; // Minimum height of the section
    height?: number | string; // Fixed height, e.g. 760 or "100dvh"
    quality?: number; // Max pixel ratio the canvas draws at; lower is lighter on the GPU
    paused?: boolean; // Freeze the satin on the current frame
    animateIn?: boolean; // Blur-in entrance on first view
    className?: string; // Extra classes on the section
    contentClassName?: string; // Extra classes on the content wrapper
}

// shaders

const SATIN_VS = `
attribute vec2 aP;
void main() { gl_Position = vec4(aP, 0.0, 1.0); }
`;

// A height field of soft folds and sharp creases, lit like silk: a broad diffuse light, a stretched
// sheen that runs along each fold, a tight glossy highlight and a coloured rim light from the side
const SATIN_FS = `
precision highp float;
uniform float uTime; uniform vec2 uRes;
uniform vec3 uAccent; uniform vec3 uHi; uniform vec3 uHot; uniform float uDark;
uniform float uFold; uniform float uDepth; uniform float uAngle; uniform float uGloss; uniform float uSheen; uniform float uBright; uniform float uVig;
uniform vec2 uLight; // pointer-driven shift of the key light, -1..1
uniform vec4 uTap; // tap: x, y (in fabric space), start time, strength
float field(vec2 p, float t) {
vec2 q = p + 0.42 * vec2(sin(p.y * 1.1 + t * 0.2), sin(p.x * 0.9 - t * 0.16));
float a = q.x * 1.5 + q.y * 0.62 + t * 0.24;
float b = q.x * 1.05 + q.y * 0.2 - t * 0.15 + 1.3;
float c = q.x * 0.35 - q.y * 1.2 + t * 0.12 + 0.4;
float sb = sin(b);
float h = 0.62 * sin(a) + 0.34 * sqrt(sb * sb + 0.01) + 0.22 * sin(c);
// a tap drops a ripple into the fabric that spreads out and settles
float age = t - uTap.z;
if (uTap.w > 0.0 && age >= 0.0 && age < 4.0) {
float r = length(p - uTap.xy) - age * 1.1;
h += sin(r * 9.0) * exp(-r * r * 8.0) * exp(-age * 1.3) * 0.05 * uTap.w;
}
return h;
}
// screen pixel -> fabric space (scaled, rotated)
vec2 fabric(vec2 frag) {
vec2 p = (frag - uRes * 0.5) / uRes.y * 2.4 / uFold;
float c = cos(uAngle); float s = sin(uAngle);
return mat2(c, s, -s, c) * p + vec2(0.4, 0.1);
}
void main() {
float t = uTime * 0.7;
vec2 p = fabric(gl_FragCoord.xy);
float e = 0.002;
float h = field(p, t);
float hx = (field(p + vec2(e, 0.0), t) - h) / e;
float hy = (field(p + vec2(0.0, e), t) - h) / e;
vec3 N = normalize(vec3(-hx * 0.9 * uDepth, -hy * 0.9 * uDepth, 1.0));
vec3 V = vec3(0.0, 0.0, 1.0);
vec3 L = normalize(vec3(-0.5 + uLight.x * 0.9, 0.62 + uLight.y * 0.7, 0.6));
vec3 L2 = normalize(vec3(0.8, -0.3, 0.5));
vec3 H = normalize(L + V);
vec3 H2 = normalize(L2 + V);
vec2 g = vec2(hx, hy);
vec3 T = normalize(vec3(mix(vec2(-0.62, 1.5), vec2(-g.y, g.x), smoothstep(0.05, 0.6, length(g))), 0.0));
float th = dot(T, H);
float aniso = pow(sqrt(max(1.0 - th * th, 0.0)), 140.0);
float anisoW = pow(sqrt(max(1.0 - th * th, 0.0)), 18.0);
float diff = max(dot(N, L), 0.0);
float nh = max(dot(N, H), 0.0);
float tight = pow(nh, 220.0);
float th2 = dot(T, H2);
float rim2 = pow(sqrt(max(1.0 - th2 * th2, 0.0)), 40.0) * max(dot(N, L2), 0.0);
float fres = pow(1.0 - max(dot(N, V), 0.0), 2.0);
vec2 uv = gl_FragCoord.xy / uRes;
float vig = smoothstep(1.25, 0.3, length((uv - 0.5) * vec2(1.25, 1.0)));
float wrap = dot(N, L) * 0.5 + 0.5;
float lit = pow(wrap, 3.2);
vec3 F;
if (uDark > 0.5) {
vec3 deep = uAccent * uAccent;
F = deep * (0.012 + 0.62 * lit) + uHi * (anisoW * 0.2 * lit + aniso * 0.38 * diff) * uSheen + uHot * tight * 0.55 * uGloss + uAccent * rim2 * 0.35 * uSheen + deep * fres * 0.1;
F *= mix(1.0, mix(0.45, 1.0, vig), uVig) * uBright;
} else {
vec3 base = mix(vec3(1.0), uAccent, 0.07);
vec3 shade = mix(vec3(1.0), uAccent, 0.38) * 0.84;
F = mix(shade, base, smoothstep(0.0, 0.85, diff)) + vec3(1.0) * (aniso * 0.18 * diff * uSheen + tight * 0.25 * uGloss) + uAccent * rim2 * 0.04 * uSheen;
F = mix(vec3(1.0), F, uBright);
F = mix(vec3(0.985), F, mix(1.0, mix(0.55, 1.0, vig), uVig));
}
gl_FragColor = vec4(min(F, vec3(1.0)), 1.0);
}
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

// Dark mode makes deep, glossy silk; light mode makes pale pearl satin
function paletteFor(accent: string, dark: boolean) {
    const A = parseColor(accent);
    // A very light accent (like white) would vanish on a pale page, so light mode inks it darker
    const lum = 0.2126 * A[0] + 0.7152 * A[1] + 0.0722 * A[2];
    const ink = Math.max(0, (lum - 0.6) / 0.4) * 0.5;
    return dark
        ? { uAccent: A, uHi: mix(A, [1, 1, 1], 0.55), uHot: [1, 0.97, 0.99] as RGB, uInk: [1, 1, 1] as RGB, uDark: 1 }
        : { uAccent: mix(A, [0, 0, 0], 0.08 + ink), uHi: mix(A, [0, 0, 0], 0.3 + ink * 0.6), uHot: mix(A, [0, 0, 0], 0.55 + ink * 0.3), uInk: [0.09, 0.09, 0.11] as RGB, uDark: 0 };
}

const GRAIN =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.6'/%3E%3C/svg%3E\")";

const STILL_TIME = 8; // The frame shown with reduced motion

// "auto" asks Tailwind itself: a hidden probe with "hidden dark:inline" is visible exactly when your
// dark: classes are active, wherever the .dark class lives (html, body or a wrapper) or if dark mode follows the system
function useIsDark(theme: SatinTheme, probe: React.RefObject<HTMLSpanElement | null>) {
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

// A prop that arrives as undefined or NaN falls back to its default
const num = (v: number | undefined, fallback: number) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);

type Layer = {
    p: WebGLProgram;
    uniforms: Record<string, WebGLUniformLocation | null>;
    attribs: { loc: number; buf: WebGLBuffer; size: number }[];
    mode: number;
    count: number;
    kind: "satin";
};

export default function Satin({
    children,
    accentColor = "#f472b6",
    theme = "auto",
    speed = 1,
    foldSize = 1,
    foldDepth = 1,
    angle = 0,
    brightness = 1,
    gloss = 1,
    sheen = 1,
    vignette = 1,
    interactive = true,
    lightFollow = 1,
    rippleStrength = 1,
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
}: SatinProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const probeRef = useRef<HTMLSpanElement>(null);
    const reduceMotion = useReducedMotion();
    const isDark = useIsDark(theme, probeRef);
    const forced = theme !== "auto";
    const [glFailed, setGlFailed] = useState(false);

    // Live values the render loop reads without restarting WebGL
    const settings = { palette: paletteFor(accentColor, isDark), speed, foldSize, foldDepth, angle, brightness, gloss, sheen, vignette, interactive, lightFollow, rippleStrength, paused, quality };
    const live = useRef(settings);
    live.current = settings;
    const redraw = useRef<() => void>(() => { });
    useEffect(() => redraw.current(), [accentColor, isDark, speed, foldSize, foldDepth, angle, brightness, gloss, sheen, vignette, interactive, lightFollow, rippleStrength, paused]);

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

        const layers: Layer[] = [
            layer("satin", SATIN_VS, SATIN_FS, { aP: [new Float32Array([-1, -1, 3, -1, -1, 3]), 2] }, gl.TRIANGLES, 3),
        ];

        let W = 0;
        let H = 0;
        let dpr = 1;
        let t = STILL_TIME;
        let raf = 0;
        let last = 0;
        let running = false;
        let visible = true;

        // Pointer: where the light is swung to (eased), and the last tap in fabric space
        const light = { x: 0, y: 0, tx: 0, ty: 0 };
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
                set(u, "uFold", Math.min(2, Math.max(0.5, num(L.foldSize, 1))));
                set(u, "uDepth", Math.min(2, Math.max(0.3, num(L.foldDepth, 1))));
                set(u, "uAngle", (num(L.angle, 0) * Math.PI) / 180);
                set(u, "uBright", Math.min(2, Math.max(0.2, num(L.brightness, 1))));
                set(u, "uGloss", Math.min(2, Math.max(0, num(L.gloss, 1))));
                set(u, "uSheen", Math.min(2, Math.max(0, num(L.sheen, 1))));
                set(u, "uVig", Math.min(1.5, Math.max(0, num(L.vignette, 1))));
                set(u, "uLight", [light.x, light.y]);
                if (u.uTap) gl.uniform4f(u.uTap, tap[0], tap[1], tap[2], L.interactive ? tap[3] : 0);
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
            const ease = 1 - Math.pow(0.05, dt);
            light.x += (light.tx - light.x) * ease;
            light.y += (light.ty - light.y) * ease;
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
        // A pointer position as -1..1 across the section, and as a point in fabric space (same maths as the shader)
        const toUnit = (e: PointerEvent) => {
            const r = canvas.getBoundingClientRect();
            return [((e.clientX - r.left) / (r.width || 1)) * 2 - 1, 1 - ((e.clientY - r.top) / (r.height || 1)) * 2];
        };
        const toFabric = (e: PointerEvent) => {
            const L = live.current;
            const r = canvas.getBoundingClientRect();
            const px = ((e.clientX - r.left - r.width / 2) / (r.height || 1)) * 2.4 / Math.min(2, Math.max(0.5, num(L.foldSize, 1)));
            const py = ((r.height / 2 - (e.clientY - r.top)) / (r.height || 1)) * 2.4 / Math.min(2, Math.max(0.5, num(L.foldSize, 1)));
            const a = (num(L.angle, 0) * Math.PI) / 180;
            return [Math.cos(a) * px - Math.sin(a) * py + 0.4, Math.sin(a) * px + Math.cos(a) * py + 0.1];
        };
        const onMove = (e: PointerEvent) => {
            const L = live.current;
            if (!L.interactive) return;
            const [x, y] = toUnit(e);
            const k = Math.min(2, Math.max(0, num(L.lightFollow, 1)));
            light.tx = x * k;
            light.ty = y * k;
        };
        const onLeave = () => {
            light.tx = 0;
            light.ty = 0;
        };
        const onDown = (e: PointerEvent) => {
            const L = live.current;
            if (!L.interactive) return;
            const [x, y] = toFabric(e);
            tap[0] = x;
            tap[1] = y;
            tap[2] = t * 0.7;
            tap[3] = Math.min(2, Math.max(0, num(L.rippleStrength, 1)));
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
    }, [reduceMotion]);

    const accent = paletteFor(accentColor, isDark).uAccent.map((v) => Math.round(v * 255)).join(", ");
    const sectionStyle: CSSProperties = {
        backgroundColor: backgroundColor ?? (forced ? (isDark ? defaultSatinBackgrounds.dark : defaultSatinBackgrounds.light) : undefined),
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
                {/* Fallback when WebGL is not available */}
                {glFailed && (
                    <div
                        className="absolute inset-0"
                        style={{ background: `linear-gradient(135deg, rgba(${accent}, ${isDark ? 0.25 : 0.12}), transparent 60%)` }}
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