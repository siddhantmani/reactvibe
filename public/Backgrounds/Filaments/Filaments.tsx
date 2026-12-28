"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// types and default values

export type FilamentsTheme = "auto" | "light" | "dark";

// Page colors behind the filaments: light, and dark when <html> has the .dark class
export const defaultFilamentsBackgrounds = {
    light: "#fafafa",
    dark: "#050506",
};

export interface FilamentsProps {
    children?: ReactNode; // Your hero content, drawn above the filaments
    accentColor?: string; // Color of the filaments and their haze; the brightest lines run toward white
    theme?: FilamentsTheme; // "auto" follows the .dark class on <html>, or force "light" / "dark"

    // Canyon
    speed?: number; // 1 = normal; 0.5 = slow drift, 2 = fast
    direction?: "up" | "down"; // "up" rises from the bottom like a canyon, "down" hangs from the top
    curve?: number; // How steep the canyon walls are, 0 = a flat band, 2 = a tight U
    floor?: number; // Height of the canyon floor, 0 = at the edge, 0.5 = halfway
    density?: number; // How many filaments there are, 0.5 to 2
    turbulence?: number; // How much the filaments twist and wander, 0 = smooth, 2 = wild
    crossLines?: boolean; // A second, fainter set of filaments crossing the first
    flowSpeed?: number; // How fast you fly into the canyon: filaments stream out from the rim toward you, 0 = still, 2 = fast
    flowDirection?: "toward" | "away"; // "toward" flies into the canyon, "away" pulls back out of it

    // Light
    lineWidth?: number; // Thickness of the filaments, 0.5 to 3
    brightness?: number; // Overall brightness, 0.2 to 2
    glow?: number; // Soft glow around each filament, 0 to 2
    haze?: number; // Misty light on the canyon floor and walls, 0 to 2

    // Pointer
    interactive?: boolean; // Filaments bend and light up around the pointer, and a tap sends a ring through them
    interactionRadius?: number; // Size of the area around the pointer, in px
    interactionStrength?: number; // How strongly the filaments react, 0 to 2

    // Finish
    showGrain?: boolean; // Fine film grain over everything
    showVeil?: boolean; // Soft shade behind the center so text stays readable
    backgroundColor?: string; // Overrides the page color (#fafafa light, #050506 dark)

    // Layout
    minHeight?: number | string; // Minimum height of the section
    height?: number | string; // Fixed height, e.g. 760 or "100dvh"
    quality?: number; // Max pixel ratio the canvas draws at; lower is lighter on the GPU
    paused?: boolean; // Freeze the filaments on the current frame
    animateIn?: boolean; // Blur-in entrance on first view
    className?: string; // Extra classes on the section
    contentClassName?: string; // Extra classes on the content wrapper
}

// shaders

const FIL_VS = `
attribute vec2 aP;
void main() { gl_Position = vec4(aP, 0.0, 1.0); }
`;

// Glowing filaments drawn as contour lines of slowly warping noise, bent into a U-shaped canyon
// so the middle stays clear for your content. Line width comes from screen-space derivatives,
// so the filaments stay crisp at any size.
const FIL_FS = `
#ifdef GL_OES_standard_derivatives
#extension GL_OES_standard_derivatives : enable
#endif
precision highp float;
uniform float uTime; uniform vec2 uRes;
uniform vec3 uAccent; uniform vec3 uHi; uniform vec3 uHot; uniform float uDark;
uniform float uCurve; uniform float uFloor; uniform float uFlip; uniform float uDensity; uniform float uTurb; uniform float uWidth;
uniform float uBright; uniform float uGlow; uniform float uHaze; uniform float uCross;
uniform float uFlowT; // how far the canyon has flowed toward the viewer
uniform vec3 uMouse; uniform float uRadius; uniform float uPush; uniform vec4 uTap; // mouse: x, y (screen heights), presence; tap: x, y, start, strength
float h2(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float n2(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), u.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), u.x), u.y); }
float fbm(vec2 p) { float v = 0.0; float a = 0.5; for (int i = 0; i < 4; i++) { v += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.1; a *= 0.5; } return v; }
// one set of filaments: thin bright cores with a soft halo, each line fading in and out along its length
vec2 filament(float fl, float fw, float set, float a, float t, float gain) {
float dd = abs(fract(fl + 0.5) - 0.5);
float idx = floor(fl + 0.5) + set;
float wisp = n2(vec2(idx * 3.7, a * 5.5 - t * 0.09 + idx * 1.9)) * 0.7 + n2(vec2(idx * 1.3 + 9.0, a * 13.0 + t * 0.05)) * 0.3;
wisp = pow(smoothstep(0.3, 0.95, wisp), 2.0) * gain;
float core = 1.0 - smoothstep(0.0, fw * 1.05 * uWidth, dd);
float halo = exp(-dd / (fw * 2.4 * uWidth));
return vec2(core, halo) * wisp;
}
void main() {
float t = uTime;
float X = (gl_FragCoord.x - uRes.x * 0.5) / uRes.y;
float Y = gl_FragCoord.y / uRes.y;
if (uFlip > 0.5) Y = 1.0 - Y;
float k = uCurve;
float s = Y - (uFloor + k * X * X);
float d = s / sqrt(1.0 + 4.0 * k * k * X * X);
float a = X;
// Flying through the canyon: depth into the walls is squeezed like perspective (lines bunch up near the
// rim, far away, and spread out toward you), then shifted over time so every filament is born at the rim
// and drifts outward toward the viewer, speeding up as it gets closer
float z = max(-d, 0.0);
float D = (d < 0.0 ? -z / (1.0 + z * 0.5) : d) + uFlowT;
vec2 q = vec2(a * 3.0, D * 5.0);
vec2 w = vec2(fbm(q * 1.1 + vec2(t * 0.04, 0.0)), fbm(q * 1.2 + vec2(4.2, -t * 0.033)));
// the pointer bends the filaments around it like a finger in smoke; a tap sends a ring outward
vec2 sp = vec2(X, gl_FragCoord.y / uRes.y);
vec2 md = sp - uMouse.xy;
float touch = exp(-dot(md, md) / (uRadius * uRadius)) * uMouse.z * uPush;
float ring = 0.0;
float age = t - uTap.z;
if (uTap.w > 0.0 && age >= 0.0 && age < 3.0) {
vec2 td = sp - uTap.xy;
float rd = (length(td) - age * 0.55) / 0.05;
ring = exp(-rd * rd) * exp(-age * 1.3) * uTap.w;
}
float f = D * 26.0 * uDensity + 3.4 * uTurb * fbm(q + 1.7 * w + vec2(-t * 0.025, t * 0.015)) + touch * 2.2 + ring * 1.6;
float mask = smoothstep(0.05, -0.04, d);
float rim = (0.2 + 1.25 * exp(-abs(d) * 4.5)) * (1.0 + touch * 1.4 + ring * 1.2);
float lineI = 0.0;
// both line sets are worked out in straight-line code: fwidth() inside a loop that can break
// returns 0 on many GPUs, which made every filament vanish
float fl0 = f;
float fl1 = D * 17.0 * uDensity + 4.2 * uTurb * fbm(q * 0.75 + 1.2 * w.yx + vec2(t * 0.02 + 3.0, -t * 0.01)) + touch * 1.6 + ring * 1.2;
#ifdef GL_OES_standard_derivatives
float fw0 = max(fwidth(fl0), 1e-4);
float fw1 = max(fwidth(fl1), 1e-4);
#else
float fw0 = 30.0 * uDensity / uRes.y;
float fw1 = 20.0 * uDensity / uRes.y;
#endif
vec2 l0 = filament(fl0, fw0, 0.0, a, t, 2.4);
vec2 l1 = filament(fl1, fw1, 50.0, a, t, 1.5) * uCross;
float coreI = l0.x + l1.x;
float haloI = l0.y + l1.y;
coreI *= mask * rim; haloI *= mask * rim;
lineI = coreI * 0.8 + haloI * 0.22 * uGlow;
float floorHaze = exp(-(X * X * 2.2 + (Y - uFloor) * (Y - uFloor) * 7.0) * 2.4) * 0.3 * uHaze;
float wallHaze = exp(-abs(d) * 9.0) * mask * 0.08 * uHaze;
float I = (lineI + floorHaze + wallHaze) * uBright;
vec3 col = (mix(uAccent, uHi, 0.6) * (haloI * 0.22 * uGlow + floorHaze + wallHaze) + mix(uHi, uHot, 0.55) * coreI * 0.8) * uBright;
float al = clamp(I, 0.0, 1.0) * mix(0.75, 1.0, uDark);
gl_FragColor = vec4(col * mix(0.7, 1.0, uDark), al);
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

// Dark mode lights the filaments up toward white; light mode inks them darker so they read on a pale page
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

const STILL_TIME = 20; // The frame shown with reduced motion

// "auto" follows the .dark class on <html>, the same switch Tailwind's dark: classes use
function useIsDark(theme: FilamentsTheme) {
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

// A prop that arrives as undefined or NaN falls back to its default
const num = (v: number | undefined, fallback: number) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);

type Layer = {
    p: WebGLProgram;
    uniforms: Record<string, WebGLUniformLocation | null>;
    attribs: { loc: number; buf: WebGLBuffer; size: number }[];
    mode: number;
    count: number;
    kind: "filaments";
};

export default function Filaments({
    children,
    accentColor = "#d4d4d8",
    theme = "auto",
    speed = 1,
    direction = "up",
    curve = 1.15,
    floor = 0.1,
    density = 1,
    turbulence = 1,
    crossLines = true,
    flowSpeed = 1,
    flowDirection = "toward",
    lineWidth = 1,
    brightness = 1,
    glow = 1,
    haze = 1,
    interactive = true,
    interactionRadius = 220,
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
}: FilamentsProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const isDark = useIsDark(theme);
    const forced = theme !== "auto";
    const [glFailed, setGlFailed] = useState(false);

    // Live values the render loop reads without restarting WebGL
    const settings = { palette: paletteFor(accentColor, isDark), speed, direction, curve, floor, density, turbulence, crossLines, flowSpeed, flowDirection, lineWidth, brightness, glow, haze, interactive, interactionRadius, interactionStrength, paused, quality };
    const live = useRef(settings);
    live.current = settings;
    const redraw = useRef<() => void>(() => { });
    useEffect(() => redraw.current(), [accentColor, isDark, speed, direction, curve, floor, density, turbulence, crossLines, flowSpeed, flowDirection, lineWidth, brightness, glow, haze, interactive, interactionRadius, interactionStrength, paused]);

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

        // Screen-space derivatives keep the lines one pixel sharp; without them the shader falls back to a fixed width
        gl.getExtension("OES_standard_derivatives");
        const layers: Layer[] = [
            layer("filaments", FIL_VS, FIL_FS, { aP: [new Float32Array([-1, -1, 3, -1, -1, 3]), 2] }, gl.TRIANGLES, 3),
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
        // How far the canyon has flowed; it builds up frame by frame so changing flowSpeed never makes the lines jump
        let flowT = STILL_TIME * 0.035;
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
                set(u, "uCurve", Math.min(2, Math.max(0, num(L.curve, 1.15))));
                set(u, "uFloor", Math.min(0.6, Math.max(0, num(L.floor, 0.1))));
                set(u, "uFlip", L.direction === "down" ? 1 : 0);
                set(u, "uDensity", Math.min(2, Math.max(0.5, num(L.density, 1))));
                set(u, "uTurb", Math.min(2, Math.max(0, num(L.turbulence, 1))));
                set(u, "uCross", L.crossLines ? 1 : 0);
                set(u, "uFlowT", flowT);
                set(u, "uWidth", Math.min(3, Math.max(0.5, num(L.lineWidth, 1))));
                set(u, "uBright", Math.min(2, Math.max(0.2, num(L.brightness, 1))));
                set(u, "uGlow", Math.min(2, Math.max(0, num(L.glow, 1))));
                set(u, "uHaze", Math.min(2, Math.max(0, num(L.haze, 1))));
                // pointer in "screen heights" from the bottom-center, matching the shader's coordinates
                const toShader = (x: number, y: number) => [(x - W / 2) / Math.max(1, H), 1 - y / Math.max(1, H)];
                const [mx, my] = toShader(mouse.x, mouse.y);
                set(u, "uMouse", [mx, my, L.interactive ? mouse.s : 0]);
                set(u, "uRadius", Math.max(20, L.interactionRadius) / Math.max(1, H));
                set(u, "uPush", L.interactive ? Math.min(2, Math.max(0, L.interactionStrength)) : 0);
                const [tx, ty] = toShader(tap[0], tap[1]);
                if (u.uTap) gl.uniform4f(u.uTap, tx, ty, tap[2], L.interactive ? tap[3] : 0);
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
            flowT += dt * 0.035 * Math.min(3, Math.max(0, num(live.current.flowSpeed, 1))) * (live.current.flowDirection === "away" ? -1 : 1);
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
    }, [reduceMotion]);

    const accent = paletteFor(accentColor, isDark).uAccent.map((v) => Math.round(v * 255)).join(", ");
    const sectionStyle: CSSProperties = {
        backgroundColor: backgroundColor ?? (forced ? (isDark ? defaultFilamentsBackgrounds.dark : defaultFilamentsBackgrounds.light) : undefined),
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
                        style={{ background: `radial-gradient(ellipse 70% 45% at 50% ${direction === "down" ? "0%" : "100%"}, rgba(${accent}, ${isDark ? 0.16 : 0.1}), transparent 70%)` }}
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