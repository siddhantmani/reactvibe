"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";


// Types & defaule values
export type SilkFlowTheme = "auto" | "light" | "dark";

// Page colors behind the silk: light, and dark when <html> has the .dark class
export const defaultSilkFlowBackgrounds = {
    light: "#fafafa",
    dark: "#050506",
};

export interface SilkFlowProps {
    children?: ReactNode; // Your hero content, drawn above the silk
    accentColor?: string; // Color of the silk strands and their glow
    theme?: SilkFlowTheme; // "auto" follows the .dark class on <html>, or force "light" / "dark"

    // Ribbon
    speed?: number; // 1 = normal; 0.5 = slow, 2 = fast
    direction?: "left" | "right"; // Which way the waves travel along the ribbon
    position?: number; // Vertical center of the ribbon, 0 = top, 1 = bottom
    ribbonWidth?: number; // How wide the ribbon is, 0.3 to 2
    wave?: number; // How much the ribbon curves up and down, 0 = straight band
    twist?: number; // How often the ribbon turns over, 0 = flat band
    strandCount?: number; // How many fine strands make up the ribbon

    // Light
    brightness?: number; // Overall brightness of the strands, 0.2 to 2
    sheen?: number; // Strength of the bright sheen gliding along the silk, 0 to 2
    showGlow?: boolean; // Soft accent haze behind the ribbon
    showSparkles?: boolean; // Small twinkling points riding the ribbon
    sparkleCount?: number; // How many sparkles

    // Pointer
    interactive?: boolean; // Moving the pointer parts the strands, tapping sends a ring through the silk
    interactionStrength?: number; // How strongly the silk reacts, 0.2 to 2
    interactionWidth?: number; // Width of the area around the pointer that parts the strands, in px
    interactionHeight?: number; // Height of that area in px; taller opens a bigger gap

    // Finish
    showGrain?: boolean; // Fine film grain over everything
    showVeil?: boolean; // Soft shade behind the center so text stays readable
    backgroundColor?: string; // Overrides the page color (#fafafa light, #050506 dark)

    // Layout
    minHeight?: number | string; // Minimum height of the section
    height?: number | string; // Fixed height, e.g. 760 or "100dvh"
    quality?: number; // Max pixel ratio the canvas draws at; lower is lighter on the GPU
    paused?: boolean; // Freeze the silk on the current frame
    animateIn?: boolean; // Blur-in entrance on first view
    className?: string; // Extra classes on the section
    contentClassName?: string; // Extra classes on the content wrapper
}

// Shaders

// The ribbon is hundreds of thin strands, each a line across the screen. They share one
// curving, twisting band, so together they read as a single sheet of silk.
const SILK_VS = `
precision highp float;
attribute vec4 aS;
attribute float aX;
uniform float uTime; uniform float uDpr; uniform float uFlip; uniform float uBright; uniform float uSheen;
uniform vec3 uAccent; uniform vec3 uHi; uniform vec3 uHot; uniform float uDark;
varying vec3 vCol; varying float vA;
uniform float uWidth; uniform float uCenter; uniform float uWave; uniform float uTwist;

float ribbonC(float x, float t) { return uCenter + (0.2 * sin(x * 2.7 + t * 1.2 + 0.5) + 0.07 * sin(x * 6.1 - t * 0.8 + 1.7) - (x - 0.5) * 0.12) * uWave; }
float ribbonW(float x, float t) { return (0.25 + 0.06 * sin(x * 2.0 + t * 0.7)) * uWidth; }
float ribbonTw(float x, float t, vec4 s) { return (x * 3.0 - t * 1.0 + 0.9 + s.w * 0.3) * uTwist; }
float ribbonY(float x, float o, float t, vec4 s) {
float oo = o + 0.09 * sin(x * (3.0 + s.y * 3.0) + s.z * 6.2831 + t * 0.9);
float wob = 0.01 * sin(x * (9.0 + s.y * 9.0) + s.z * 6.2831 + t * (1.4 + s.w));
return ribbonC(x, t) + oo * ribbonW(x, t) * cos(ribbonTw(x, t, s)) + wob;
}

uniform vec3 uMouse; uniform vec4 uPulse; uniform float uAspect; uniform float uTouch; uniform vec2 uTouchSize;
// The pointer parts the strands like fingers combing through silk; a tap sends a ring outward
float touchShift(float px, float y, float o, float t, vec4 s, out float glow) {
vec2 d = vec2((px - uMouse.x) * uAspect / uTouchSize.x, (y - uMouse.y) / uTouchSize.y);
float r = uTouchSize.y;
float f = exp(-dot(d, d)) * uMouse.z;
float mx = uFlip < 0.0 ? 1.0 - uMouse.x : uMouse.x;
float side = clamp((ribbonY((mx + 0.04) / 1.08, o, t, s) - uMouse.y) / 0.015, -1.0, 1.0);
float shift = side * f * r * 0.55;
float ring = 0.0;
float age = uTime - uPulse.z;
if (uPulse.w > 0.0 && age >= 0.0 && age < 3.0) {
vec2 q = vec2((px - uPulse.x) * uAspect, y - uPulse.y);
ring = exp(-pow((length(q) - age * 0.45) / 0.035, 2.0)) * exp(-age * 1.4) * uPulse.w;
float qx = uFlip < 0.0 ? 1.0 - uPulse.x : uPulse.x;
shift += clamp((ribbonY((qx + 0.04) / 1.08, o, t, s) - uPulse.y) / 0.015, -1.0, 1.0) * ring * 0.035;
}
glow = (f + ring) * uTouch;
return shift * uTouch;
}
void main() {
float t = uTime * 0.18;
float x = aX;
float o = aS.x;
float y = ribbonY(x, o, t, aS);
float px = mix(-0.04, 1.04, x);
if (uFlip < 0.0) px = 1.0 - px;
float touch;
y += touchShift(px, y, o, t, aS, touch);
gl_Position = vec4(px * 2.0 - 1.0, 1.0 - y * 2.0, 0.0, 1.0);
float b = 0.22 + 0.78 * pow(aS.y, 3.0);
float sheen = pow(0.5 + 0.5 * sin(x * 5.2 - t * 2.4 + o * 0.9 + aS.z * 0.6), 10.0);
float edge = 1.0 - 0.65 * smoothstep(0.6, 1.0, abs(o));
// where the ribbon turns edge-on every strand overlaps, so each one gives less light there
edge *= mix(0.22, 1.0, abs(cos(ribbonTw(x, t, aS))));
float ends = smoothstep(0.0, 0.2, x) * smoothstep(1.0, 0.8, x);
vec3 base = mix(uAccent, uHi, aS.z * 0.7);
vCol = mix(base, uHot, min(sheen * 0.55 * uSheen + touch * 0.45, 1.0));
// lines are one device pixel wide, so on sharper screens each gives a little more light
vA = (0.035 + 0.16 * b + 0.26 * sheen * b * uSheen) * uBright * (1.0 + touch * 1.3) * edge * ends * mix(1.15, 1.0, uDark) * clamp(uDpr, 1.0, 2.0) * 0.85;
}
`;

const SILK_FS = `
precision mediump float;
varying vec3 vCol; varying float vA;
void main() { gl_FragColor = vec4(vCol * vA, vA); }
`;

const GLOW_VS = `
attribute vec2 aP;
varying vec2 vUv;
void main() { vUv = aP * 0.5 + 0.5; gl_Position = vec4(aP, 0.0, 1.0); }
`;

const GLOW_FS = `
precision highp float;
varying vec2 vUv;
uniform float uTime; uniform vec3 uAccent; uniform float uDark;
uniform float uWidth; uniform float uCenter; uniform float uWave; uniform float uFlip; uniform float uBright;
void main() {
float t = uTime * 0.18;
float x = ((uFlip < 0.0 ? 1.0 - vUv.x : vUv.x) + 0.04) / 1.08;
float y = 1.0 - vUv.y;
float cy = uCenter + (0.2 * sin(x * 2.7 + t * 1.2 + 0.5) + 0.07 * sin(x * 6.1 - t * 0.8 + 1.7) - (x - 0.5) * 0.12) * uWave;
float hw = (0.25 + 0.06 * sin(x * 2.0 + t * 0.7)) * uWidth;
float d = (y - cy) / (hw * 1.5);
float g = exp(-d * d * 1.6) * (0.55 + 0.45 * sin(x * 2.6 - t * 1.2 + 1.0));
float ends = smoothstep(0.0, 0.3, x) * smoothstep(1.0, 0.7, x);
float a = g * ends * mix(0.06, 0.12, uDark) * uBright;
gl_FragColor = vec4(uAccent * a, a);
}
`;

const SPARK_VS = `
precision highp float;
attribute vec4 aS;
attribute vec2 aR;
uniform float uTime; uniform float uDpr; uniform float uFlip;
uniform vec3 uHi; uniform vec3 uHot; uniform float uDark;
varying vec3 vCol; varying float vA;
uniform float uWidth; uniform float uCenter; uniform float uWave; uniform float uTwist;

float ribbonC(float x, float t) { return uCenter + (0.2 * sin(x * 2.7 + t * 1.2 + 0.5) + 0.07 * sin(x * 6.1 - t * 0.8 + 1.7) - (x - 0.5) * 0.12) * uWave; }
float ribbonW(float x, float t) { return (0.25 + 0.06 * sin(x * 2.0 + t * 0.7)) * uWidth; }
float ribbonTw(float x, float t, vec4 s) { return (x * 3.0 - t * 1.0 + 0.9 + s.w * 0.3) * uTwist; }
float ribbonY(float x, float o, float t, vec4 s) {
float oo = o + 0.09 * sin(x * (3.0 + s.y * 3.0) + s.z * 6.2831 + t * 0.9);
float wob = 0.01 * sin(x * (9.0 + s.y * 9.0) + s.z * 6.2831 + t * (1.4 + s.w));
return ribbonC(x, t) + oo * ribbonW(x, t) * cos(ribbonTw(x, t, s)) + wob;
}

uniform vec3 uMouse; uniform vec4 uPulse; uniform float uAspect; uniform float uTouch; uniform vec2 uTouchSize;
// The pointer parts the strands like fingers combing through silk; a tap sends a ring outward
float touchShift(float px, float y, float o, float t, vec4 s, out float glow) {
vec2 d = vec2((px - uMouse.x) * uAspect / uTouchSize.x, (y - uMouse.y) / uTouchSize.y);
float r = uTouchSize.y;
float f = exp(-dot(d, d)) * uMouse.z;
float mx = uFlip < 0.0 ? 1.0 - uMouse.x : uMouse.x;
float side = clamp((ribbonY((mx + 0.04) / 1.08, o, t, s) - uMouse.y) / 0.015, -1.0, 1.0);
float shift = side * f * r * 0.55;
float ring = 0.0;
float age = uTime - uPulse.z;
if (uPulse.w > 0.0 && age >= 0.0 && age < 3.0) {
vec2 q = vec2((px - uPulse.x) * uAspect, y - uPulse.y);
ring = exp(-pow((length(q) - age * 0.45) / 0.035, 2.0)) * exp(-age * 1.4) * uPulse.w;
float qx = uFlip < 0.0 ? 1.0 - uPulse.x : uPulse.x;
shift += clamp((ribbonY((qx + 0.04) / 1.08, o, t, s) - uPulse.y) / 0.015, -1.0, 1.0) * ring * 0.035;
}
glow = (f + ring) * uTouch;
return shift * uTouch;
}
void main() {
float t = uTime * 0.18;
float x = fract(aR.x + uTime * 0.012 * (0.4 + aR.y));
float o = aS.x * 1.15;
float y = ribbonY(x, o, t, aS) + (aR.y - 0.5) * 0.02;
float px = mix(-0.04, 1.04, x);
if (uFlip < 0.0) px = 1.0 - px;
float touch;
y += touchShift(px, y, o, t, aS, touch);
gl_Position = vec4(px * 2.0 - 1.0, 1.0 - y * 2.0, 0.0, 1.0);
float tw = pow(0.5 + 0.5 * sin(uTime * (1.5 + aR.y * 3.0) + aR.x * 40.0), 6.0);
float ends = smoothstep(0.0, 0.15, x) * smoothstep(1.0, 0.85, x);
gl_PointSize = (1.2 + 2.6 * aS.y * tw) * uDpr;
vCol = mix(uHi, uHot, tw);
vA = (0.15 + 0.85 * tw) * (1.0 + touch * 1.5) * ends * mix(0.5, 0.9, uDark);
}
`;

const SPARK_FS = `
precision mediump float;
varying vec3 vCol; varying float vA;
void main() { vec2 q = gl_PointCoord - 0.5; float d = dot(q, q) * 4.0; float a = vA * exp(-d * 3.0) * step(d, 1.0); gl_FragColor = vec4(vCol * a, a); }
`;


// Helpers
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

// Dark mode lights the silk up toward white; light mode inks them darker so they read on a pale page
function paletteFor(accent: string, dark: boolean) {
    const A = parseColor(accent);
    // A very light accent (like white) would vanish on a pale page, so light mode inks it darker
    const lum = 0.2126 * A[0] + 0.7152 * A[1] + 0.0722 * A[2];
    const ink = Math.max(0, (lum - 0.6) / 0.4) * 0.5;
    return dark
        ? { uAccent: A, uHi: mix(A, [1, 1, 1], 0.55), uHot: [1, 0.97, 0.99] as RGB, uInk: [1, 1, 1] as RGB, uDark: 1 }
        : { uAccent: mix(A, [0, 0, 0], 0.08 + ink), uHi: mix(A, [0, 0, 0], 0.3 + ink * 0.6), uHot: mix(A, [0, 0, 0], 0.55 + ink * 0.3), uInk: [0.09, 0.09, 0.11] as RGB, uDark: 0 };
}

// Seeded random so the silk looks the same on every load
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
function useIsDark(theme: SilkFlowTheme) {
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


// Components
type Layer = {
    p: WebGLProgram;
    uniforms: Record<string, WebGLUniformLocation | null>;
    attribs: { loc: number; buf: WebGLBuffer; size: number }[];
    mode: number;
    count: number;
    kind: "glow" | "silk" | "sparks";
};

export default function SilkFlow({
    children,
    accentColor = "#8b5cf6",
    theme = "auto",
    speed = 1,
    direction = "left",
    position = 0.53,
    ribbonWidth = 1,
    wave = 1,
    twist = 1,
    strandCount = 900,
    brightness = 1,
    sheen = 1,
    showGlow = true,
    showSparkles = true,
    sparkleCount = 420,
    interactive = true,
    interactionStrength = 1,
    interactionWidth = 170,
    interactionHeight = 170,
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
}: SilkFlowProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const isDark = useIsDark(theme);
    const forced = theme !== "auto";
    const [glFailed, setGlFailed] = useState(false);

    // Live values the render loop reads without restarting WebGL
    const settings = { palette: paletteFor(accentColor, isDark), speed, direction, position, ribbonWidth, wave, twist, brightness, sheen, showGlow, showSparkles, interactive, interactionStrength, interactionWidth, interactionHeight, paused, quality };
    const live = useRef(settings);
    live.current = settings;
    const redraw = useRef<() => void>(() => { });
    useEffect(() => redraw.current(), [accentColor, isDark, speed, direction, position, ribbonWidth, wave, twist, brightness, sheen, showGlow, showSparkles, paused]);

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

        // Strands: each gets an offset across the ribbon plus random brightness, tint and wobble
        const rand = seeded(1337);
        const STRANDS = Math.max(0, Math.round(strandCount));
        const SEG = 140;
        const aS = new Float32Array(STRANDS * SEG * 2 * 4);
        const aX = new Float32Array(STRANDS * SEG * 2);
        let k = 0;
        for (let i = 0; i < STRANDS; i++) {
            const u = rand() * 2 - 1;
            const o = Math.sign(u) * Math.pow(Math.abs(u), 0.85);
            const s = [o, rand(), rand(), rand()];
            for (let j = 0; j < SEG; j++) {
                for (let e = 0; e < 2; e++) {
                    aS.set(s, k * 4);
                    aX[k] = (j + e) / SEG;
                    k++;
                }
            }
        }
        const SP = Math.max(0, Math.round(sparkleCount));
        const bS = new Float32Array(SP * 4);
        const bR = new Float32Array(SP * 2);
        for (let i = 0; i < SP; i++) {
            bS.set([rand() * 2 - 1, rand(), rand(), rand()], i * 4);
            bR.set([rand(), rand()], i * 2);
        }

        const layers: Layer[] = [
            layer("glow", GLOW_VS, GLOW_FS, { aP: [new Float32Array([-1, -1, 3, -1, -1, 3]), 2] }, gl.TRIANGLES, 3),
            layer("silk", SILK_VS, SILK_FS, { aS: [aS, 4], aX: [aX, 1] }, gl.LINES, STRANDS * SEG * 2),
            layer("sparks", SPARK_VS, SPARK_FS, { aS: [bS, 4], aR: [bR, 2] }, gl.POINTS, SP),
        ];

        let W = 0;
        let H = 0;
        let dpr = 1;
        let t = STILL_TIME;
        let raf = 0;
        let last = 0;
        let running = false;
        let visible = true;

        // Pointer state: where it is (eased), how present it is, and the last tap
        const mouse = { x: 0.5, y: 0.5, s: 0, tx: 0.5, ty: 0.5, ts: 0 };
        const pulse = [0, 0, -100, 0];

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
                if (layer.kind === "glow" && !L.showGlow) continue;
                if (layer.kind === "sparks" && !L.showSparkles) continue;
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
                set(u, "uFlip", L.direction === "right" ? -1 : 1);
                set(u, "uCenter", Math.min(1, Math.max(0, L.position)));
                set(u, "uWidth", Math.min(2, Math.max(0.3, L.ribbonWidth)));
                set(u, "uWave", Math.min(2.5, Math.max(0, L.wave)));
                set(u, "uTwist", Math.min(3, Math.max(0, L.twist)));
                set(u, "uBright", Math.min(2, Math.max(0.2, L.brightness)));
                set(u, "uSheen", Math.min(2, Math.max(0, L.sheen)));
                set(u, "uAspect", H > 0 ? W / H : 1);
                set(u, "uTouch", L.interactive ? Math.min(2, Math.max(0.2, L.interactionStrength)) : 0);
                set(u, "uMouse", [mouse.x, mouse.y, mouse.s]);
                // Sizes are full widths in px; the shader wants half-sizes measured in screen heights
                set(u, "uTouchSize", [Math.max(10, L.interactionWidth) / 2 / Math.max(1, H), Math.max(10, L.interactionHeight) / 2 / Math.max(1, H)]);
                if (u.uPulse) gl.uniform4f(u.uPulse, pulse[0], pulse[1], pulse[2], pulse[3]);
                for (const [key, v] of Object.entries(L.palette)) set(u, key, v as number | number[]);
                gl.drawArrays(layer.mode, 0, layer.count);
                for (const at of layer.attribs) if (at.loc >= 0) gl.disableVertexAttribArray(at.loc);
            }
        };

        const size = () => {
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
            const ease = 1 - Math.pow(0.0005, dt);
            mouse.x += (mouse.tx - mouse.x) * ease;
            mouse.y += (mouse.ty - mouse.y) * ease;
            mouse.s += (mouse.ts - mouse.s) * ease * 0.5;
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

        size();
        draw();
        redraw.current = () => {
            if (live.current.paused) stop();
            else start();
            if (!running) draw();
        };

        const ro = new ResizeObserver(() => {
            size();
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
        const toLocal = (e: PointerEvent) => {
            const r = canvas.getBoundingClientRect();
            return [(e.clientX - r.left) / (r.width || 1), (e.clientY - r.top) / (r.height || 1)];
        };
        const onMove = (e: PointerEvent) => {
            if (!live.current.interactive) return;
            const [x, y] = toLocal(e);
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
            if (!live.current.interactive) return;
            const [x, y] = toLocal(e);
            pulse[0] = x;
            pulse[1] = y;
            pulse[2] = t;
            pulse[3] = 1;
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
    }, [strandCount, sparkleCount, reduceMotion]);

    const accent = paletteFor(accentColor, isDark).uAccent.map((v) => Math.round(v * 255)).join(", ");
    const sectionStyle: CSSProperties = {
        backgroundColor: backgroundColor ?? (forced ? (isDark ? defaultSilkFlowBackgrounds.dark : defaultSilkFlowBackgrounds.light) : undefined),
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
                        style={{ background: `radial-gradient(ellipse 80% 30% at 50% ${Math.min(1, Math.max(0, position)) * 100}%, rgba(${accent}, ${isDark ? 0.22 : 0.12}), transparent 70%)` }}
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