"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// types and default values

export type WarpBurstTheme = "auto" | "light" | "dark";
export type WarpBurstOrigin = "bottom" | "center" | "top";

// Page colors behind the burst: light, and dark when <html> has the .dark class
export const defaultWarpBurstBackgrounds = {
    light: "#fafafa",
    dark: "#050506",
};

export interface WarpBurstProps {
    children?: ReactNode; // Your hero content, drawn above the burst
    accentColor?: string; // Color of the streaks and the glow they fan out of
    theme?: WarpBurstTheme; // "auto" follows the .dark class on <html>, or force "light" / "dark"

    // Burst
    speed?: number; // 1 = normal; 0.5 = slow drift, 2 = fast
    origin?: WarpBurstOrigin; // Where the streaks shoot out from
    flow?: "out" | "in"; // "out" bursts out of the origin, "in" pulls everything into it
    spread?: number; // How wide the fan opens, 0.2 = narrow jet, 1 = full fan
    streakCount?: number; // How many streaks fly at once
    streakLength?: number; // Length of the streaks, 0.3 to 3
    streakWidth?: number; // Thickness of the streaks, 0.5 to 3
    brightness?: number; // Overall brightness of the streaks, 0.2 to 2

    // Glow
    showGlow?: boolean; // The glowing fan of light at the origin
    glowIntensity?: number; // Brightness of that glow, 0 to 2

    // Pointer
    interactive?: boolean; // The burst leans toward the pointer, and a tap or hold kicks it into warp speed
    steer?: number; // How far the burst leans toward the pointer, 0 to 2
    boostStrength?: number; // How hard a tap speeds it up, 0 to 2
    pointerWind?: boolean; // Moving the pointer blows through the streaks like wind over water
    windStrength?: number; // How far the streaks get pushed, 0 to 2
    windRadius?: number; // Size of the area the pointer disturbs, in px

    // Finish
    showGrain?: boolean; // Fine film grain over everything
    showVeil?: boolean; // Soft shade behind the center so text stays readable
    backgroundColor?: string; // Overrides the page color (#fafafa light, #050506 dark)

    // Layout
    minHeight?: number | string; // Minimum height of the section
    height?: number | string; // Fixed height, e.g. 760 or "100dvh"
    quality?: number; // Max pixel ratio the canvas draws at; lower is lighter on the GPU
    paused?: boolean; // Freeze the burst on the current frame
    animateIn?: boolean; // Blur-in entrance on first view
    className?: string; // Extra classes on the section
    contentClassName?: string; // Extra classes on the content wrapper
}

// shaders

// Each streak is a thin quad flying out of the origin and speeding up as it goes, so it
// stretches the further out it gets, like stars at light speed.
const STREAK_VS = `
    precision highp float;
    attribute vec4 aS;
    attribute vec2 aV;
    uniform float uTime; uniform vec2 uRes; uniform float uDpr;
    uniform vec3 uAccent; uniform vec3 uHi; uniform vec3 uHot; uniform float uDark;
    uniform vec2 uOrigin; uniform float uBase; uniform float uSpread;
    uniform float uLength; uniform float uWidth; uniform float uBright; uniform float uStretch;
    uniform vec4 uWake[8]; // x, y, vx, vy of recent pointer moves (device px, px per second)
    uniform float uWakeAge[8]; // seconds since each move
    uniform float uWind; uniform float uWindRadius;
    uniform float uIn; // 1 = streaks fly into the origin instead of out of it
    varying float vA; varying vec2 vQ; varying vec3 vCol;
    void main() {
    float s = aS.x * 2.0 - 1.0;
    float rel = sign(s) * pow(abs(s), 0.85);
    float ang = rel * uSpread + uBase;
    vec2 dir = vec2(sin(ang), -cos(ang));
    vec2 O = uOrigin * uRes;
    vec2 far = max(O, uRes - O);
    float Rmax = length(far) * 1.06;
    float sp = mix(0.035, 0.1, aS.z * aS.z);
    float p = fract(aS.y + uTime * sp);
    if (uIn > 0.5) p = 1.0 - p;
    float e = 2.2;
    float r = Rmax * pow(p, e);
    float vel = Rmax * e * pow(max(p, 0.001), e - 1.0) * sp;
    float len = clamp(vel * 0.16 * uLength * uStretch, 3.0 * uDpr, 0.2 * Rmax * uLength * uStretch);
    // the tail always trails behind the head: toward the origin when flying out, away from it when flying in
    float rr = uIn > 0.5 ? r + len * (1.0 - aV.x) : max(r - len * (1.0 - aV.x), 0.0);
    float w = mix(0.55, 1.7, aS.w) * uDpr * mix(0.5, 1.15, p) * uWidth;
    vec2 P = O + dir * rr + vec2(-dir.y, dir.x) * aV.y * w;
    gl_Position = vec4(P.x / uRes.x * 2.0 - 1.0, 1.0 - P.y / uRes.y * 2.0, 0.0, 1.0);
    vQ = aV;
    float near = smoothstep(0.0, 0.1, p) * smoothstep(1.0, 0.7, p);
    // Wind: every recent pointer move pushes nearby streaks the way it went, then settles with a ripple
    vec2 push = vec2(0.0);
    float stir = 0.0;
    if (uWind > 0.0) {
        for (int i = 0; i < 8; i++) {
        float age = uWakeAge[i];
        if (age > 1.6) continue;
        vec2 dp = P - uWake[i].xy;
        float d2 = dot(dp, dp) / (uWindRadius * uWindRadius);
        if (d2 > 9.0) continue;
        float f = exp(-d2) * exp(-age * 2.6);
        vec2 v = uWake[i].zw;
        float ripple = sin(sqrt(d2) * 5.0 - age * 9.0);
        push += (v * 0.13 + vec2(-v.y, v.x) * 0.035 * ripple) * f;
        stir += f * min(length(v) / 600.0, 1.0);
        }
        push *= uWind;
        gl_Position.xy += vec2(push.x / uRes.x * 2.0, -push.y / uRes.y * 2.0);
    }
    float edge = uSpread > 3.0 ? 1.0 : smoothstep(1.03, 0.6, abs(rel));
    vA = near * mix(0.35, 1.0, aS.w) * mix(0.55, 1.0, edge) * mix(0.75, 1.0, uDark) * uBright * (1.0 + min(stir, 1.0) * 1.4 * uWind);
    vCol = mix(uAccent, uHi, smoothstep(0.05, 0.5, p));
    }
    `;

const STREAK_FS = `
    precision mediump float;
    uniform vec3 uHot;
    varying float vA; varying vec2 vQ; varying vec3 vCol;
    void main() {
    float along = vQ.x;
    float side = 1.0 - vQ.y * vQ.y;
    float head = smoothstep(0.82, 1.0, along);
    float a = min(vA * pow(along, 1.6) * side, 1.0);
    vec3 c = mix(vCol, uHot, head * 0.85);
    gl_FragColor = vec4(c * a, a);
    }
    `;

const FAN_VS = `
    attribute vec2 aP;
    void main() { gl_Position = vec4(aP, 0.0, 1.0); }
    `;

// The glowing fan at the origin, with faint rays running through it
const FAN_FS = `
    precision highp float;
    uniform float uTime; uniform vec2 uRes;
    uniform vec3 uAccent; uniform vec3 uHi; uniform vec3 uHot; uniform float uDark;
    uniform vec2 uOrigin; uniform float uBase; uniform float uSpread; uniform float uGlow;
    float h1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
    float n1(float x) { float i = floor(x); float f = fract(x); return mix(h1(i), h1(i + 1.0), f * f * (3.0 - 2.0 * f)); }
    void main() {
    vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
    vec2 d = (p - uOrigin * uRes) / uRes.y;
    float r = length(d);
    float ang = atan(d.x, -d.y) - uBase;
    ang = mod(ang + 3.14159265, 6.2831853) - 3.14159265;
    float t = uTime;
    float rays = 0.35 + 0.65 * pow(n1(ang * 34.0 + 3.0) * 0.6 + n1(ang * 91.0 - t * 0.05) * 0.4, 1.6);
    float fan = uSpread > 3.0 ? 1.0 : smoothstep(uSpread + 0.12, uSpread - 0.45, abs(ang));
    float g = (exp(-r * 3.2) * 0.9 * rays + exp(-r * 9.0) * 0.6) * fan;
    float pulse = 0.92 + 0.08 * sin(t * 0.9);
    float core = exp(-r * 26.0);
    vec3 col = mix(uAccent, uHi, clamp(exp(-r * 6.0) * 0.8, 0.0, 1.0)) * g * pulse + uHot * core * 0.7;
    float a = clamp(g * pulse * 0.85 + core * 0.6, 0.0, 1.0) * mix(0.55, 1.0, uDark) * uGlow;
    gl_FragColor = vec4(col * mix(0.6, 1.0, uDark) * uGlow, a);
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

// Dark mode lights the streaks up toward white; light mode inks them darker so they read on a pale page
function paletteFor(accent: string, dark: boolean) {
    const A = parseColor(accent);
    // A very light accent (like white) would vanish on a pale page, so light mode inks it darker
    const lum = 0.2126 * A[0] + 0.7152 * A[1] + 0.0722 * A[2];
    const ink = Math.max(0, (lum - 0.6) / 0.4) * 0.5;
    return dark
        ? { uAccent: A, uHi: mix(A, [1, 1, 1], 0.55), uHot: [1, 0.97, 0.99] as RGB, uInk: [1, 1, 1] as RGB, uDark: 1 }
        : { uAccent: mix(A, [0, 0, 0], 0.08 + ink), uHi: mix(A, [0, 0, 0], 0.3 + ink * 0.6), uHot: mix(A, [0, 0, 0], 0.55 + ink * 0.3), uInk: [0.09, 0.09, 0.11] as RGB, uDark: 0 };
}

// Seeded random so the burst looks the same on every load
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

const STILL_TIME = 30; // The frame shown with reduced motion

// "auto" follows the .dark class on <html>, the same switch Tailwind's dark: classes use
function useIsDark(theme: WarpBurstTheme) {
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
    kind: "fan" | "streaks";
};

export default function WarpBurst({
    children,
    accentColor = "#c084fc",
    theme = "auto",
    speed = 1,
    origin = "bottom",
    flow = "out",
    spread = 1,
    streakCount = 3200,
    streakLength = 1,
    streakWidth = 1,
    brightness = 1,
    showGlow = true,
    glowIntensity = 1,
    interactive = true,
    steer = 1,
    boostStrength = 1,
    pointerWind = true,
    windStrength = 1,
    windRadius = 200,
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
}: WarpBurstProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const isDark = useIsDark(theme);
    const forced = theme !== "auto";
    const [glFailed, setGlFailed] = useState(false);

    // Live values the render loop reads without restarting WebGL
    const settings = { palette: paletteFor(accentColor, isDark), speed, origin, flow, spread, streakLength, streakWidth, brightness, showGlow, glowIntensity, interactive, steer, boostStrength, pointerWind, windStrength, windRadius, paused, quality };
    const live = useRef(settings);
    live.current = settings;
    const redraw = useRef<() => void>(() => { });
    useEffect(() => redraw.current(), [accentColor, isDark, speed, origin, flow, spread, streakLength, streakWidth, brightness, showGlow, glowIntensity, interactive, steer, boostStrength, pointerWind, windStrength, windRadius, paused]);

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

        // Streaks: angle in the fan, start offset, speed, thickness; six corners each
        const rand = seeded(1337);
        const N = Math.max(0, Math.round(streakCount));
        const S = new Float32Array(N * 6 * 4);
        const V = new Float32Array(N * 6 * 2);
        const corners = [[0, -1], [1, -1], [1, 1], [0, -1], [1, 1], [0, 1]];
        for (let i = 0; i < N; i++) {
            const s = [rand(), rand(), rand(), rand()];
            for (let k = 0; k < 6; k++) {
                S.set(s, (i * 6 + k) * 4);
                V.set(corners[k], (i * 6 + k) * 2);
            }
        }

        const layers: Layer[] = [
            layer("fan", FAN_VS, FAN_FS, { aP: [new Float32Array([-1, -1, 3, -1, -1, 3]), 2] }, gl.TRIANGLES, 3),
            layer("streaks", STREAK_VS, STREAK_FS, { aS: [S, 4], aV: [V, 2] }, gl.TRIANGLES, N * 6),
        ];

        let W = 0;
        let H = 0;
        let dpr = 1;
        let t = STILL_TIME;
        let raf = 0;
        let last = 0;
        let running = false;
        let visible = true;

        // Pointer: eased lean toward the pointer, and the warp boost a tap or hold adds
        const lean = { x: 0, tx: 0 };
        const boost = { v: 0, held: false, until: 0 };
        // Wind: the last 8 pointer moves, each with its speed and when it happened
        const wake = Array.from({ length: 8 }, () => ({ x: -1e5, y: -1e5, vx: 0, vy: 0, at: -1e5 }));
        let wakeIndex = 0;
        let lastSample = { x: 0, y: 0, at: 0 };
        const wakeData = new Float32Array(8 * 4);
        const wakeAges = new Float32Array(8);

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
                if (layer.kind === "fan" && !L.showGlow) continue;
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
                const o = L.origin === "center" ? [0.5, 0.5] : L.origin === "top" ? [0.5, -0.015] : [0.5, 1.015];
                const sp = Math.min(1, Math.max(0.2, L.spread));
                set(u, "uOrigin", [o[0] + lean.x * 0.18, o[1]]);
                set(u, "uBase", L.origin === "top" ? Math.PI : 0);
                set(u, "uIn", L.flow === "in" ? 1 : 0);
                set(u, "uSpread", L.origin === "center" ? (sp >= 0.999 ? 3.2 : Math.PI * sp) : 1.5 * sp);
                set(u, "uLength", Math.min(3, Math.max(0.3, L.streakLength)));
                set(u, "uWidth", Math.min(3, Math.max(0.5, L.streakWidth)));
                set(u, "uBright", Math.min(2, Math.max(0.2, L.brightness)) * (1 + boost.v * 0.35));
                set(u, "uStretch", 1 + boost.v * 1.6);
                set(u, "uGlow", Math.min(2, Math.max(0, L.glowIntensity)) * (1 + boost.v * 0.6));
                if (u["uWake[0]"]) {
                    const now = performance.now();
                    wake.forEach((w, i) => {
                        wakeData.set([w.x * dpr, w.y * dpr, w.vx * dpr, w.vy * dpr], i * 4);
                        wakeAges[i] = (now - w.at) / 1000;
                    });
                    gl.uniform4fv(u["uWake[0]"], wakeData);
                    gl.uniform1fv(u["uWakeAge[0]"], wakeAges);
                }
                set(u, "uWind", L.pointerWind ? Math.min(2, Math.max(0, L.windStrength)) : 0);
                set(u, "uWindRadius", Math.max(20, L.windRadius) * dpr);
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
            const L = live.current;
            const want = L.interactive && (boost.held || now < boost.until) ? Math.min(2, Math.max(0, L.boostStrength)) : 0;
            boost.v += (want - boost.v) * (1 - Math.pow(want > boost.v ? 0.02 : 0.15, dt));
            t += dt * Math.max(0, L.speed) * (1 + boost.v * 2.5);
            lean.x += (lean.tx - lean.x) * (1 - Math.pow(0.05, dt));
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
        const onMove = (e: PointerEvent) => {
            const L = live.current;
            const r = canvas.getBoundingClientRect();
            if (L.pointerWind) {
                const now = performance.now();
                const x = e.clientX - r.left;
                const y = e.clientY - r.top;
                const dt = (now - lastSample.at) / 1000;
                if (dt > 0.03) {
                    const clamp = (v: number) => Math.max(-3000, Math.min(3000, v));
                    const fresh = dt < 0.25;
                    wake[wakeIndex] = { x, y, vx: fresh ? clamp((x - lastSample.x) / dt) : 0, vy: fresh ? clamp((y - lastSample.y) / dt) : 0, at: now };
                    wakeIndex = (wakeIndex + 1) % wake.length;
                    lastSample = { x, y, at: now };
                }
            }
            if (!L.interactive) return;
            lean.tx = (((e.clientX - r.left) / (r.width || 1)) * 2 - 1) * Math.min(2, Math.max(0, L.steer));
        };
        const onLeave = () => {
            lean.tx = 0;
            boost.held = false;
        };
        const onDown = () => {
            if (!live.current.interactive) return;
            boost.held = true;
            boost.until = performance.now() + 700;
        };
        const onUp = () => {
            boost.held = false;
        };
        host?.addEventListener("pointermove", onMove);
        host?.addEventListener("pointerleave", onLeave);
        host?.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerup", onUp);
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
            window.removeEventListener("pointerup", onUp);
            redraw.current = () => { };
            for (const l of layers) gl.deleteProgram(l.p);
            for (const b of buffers) gl.deleteBuffer(b);
        };
    }, [streakCount, reduceMotion]);

    const accent = paletteFor(accentColor, isDark).uAccent.map((v) => Math.round(v * 255)).join(", ");
    const sectionStyle: CSSProperties = {
        backgroundColor: backgroundColor ?? (forced ? (isDark ? defaultWarpBurstBackgrounds.dark : defaultWarpBurstBackgrounds.light) : undefined),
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
                        style={{ background: `radial-gradient(ellipse 60% 50% at 50% ${origin === "center" ? "50%" : origin === "top" ? "0%" : "100%"}, rgba(${accent}, ${isDark ? 0.3 : 0.16}), transparent 70%)` }}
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