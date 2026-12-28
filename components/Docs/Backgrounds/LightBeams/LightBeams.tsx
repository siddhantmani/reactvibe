"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";


// Type and default data
export type LightBeamsTheme = "auto" | "light" | "dark";

// Page colors behind the beams for each theme
export const defaultLightBeamsBackgrounds = {
    light: "#fafafa",
    dark: "#050506",
};

export interface LightBeamsProps {
    children?: ReactNode; // Your hero content, drawn above the beams
    accentColor?: string; // Color of the beams and the dust they light up
    theme?: LightBeamsTheme; // "auto" follows the .dark class on <html>

    // Beams
    speed?: number; // 1 = normal; 0.5 = half speed, 2 = double
    intensity?: number; // Brightness of the beams, 0.2 to 2
    spread?: number; // How wide the beams fan out, 0.4 to 1.6
    softness?: number; // 0 = crisp rays, 1 = wide misty rays
    wind?: number; // How much the rays sway and bend, 0 = still, 2 = gusty

    // Source (the bright bar the light comes from)
    showSource?: boolean; // Show the bar along the top edge
    sourceWidth?: number; // How far the bar reaches, 0.05 = a small lamp, 0.5 = full width
    sourceIntensity?: number; // Brightness of the bar, 0 to 2
    sourceThickness?: number; // Thickness of the bar's glow, 0.5 = thin line, 2 = thick

    // Dust
    showDust?: boolean; // Specks floating through the light
    dustCount?: number; // How many specks

    // Pointer
    interactive?: boolean; // Moving the cursor pushes the dust; a tap blows the dust outward and sends a ripple of light through the rays
    interactionRadius?: number; // Size of the area around the cursor that it disturbs, in px
    interactionStrength?: number; // How strongly the cursor and taps push the dust and rays, 0.2 to 3

    // Finish
    showGrain?: boolean; // Fine film grain over everything
    showVeil?: boolean; // Soft shade behind the center so text stays readable
    backgroundColor?: string; // Overrides the theme's page color

    // Layout
    minHeight?: number | string; // Minimum height of the section
    height?: number | string; // Fixed height, e.g. 640 or "80vh"
    quality?: number; // Max pixel ratio the canvas draws at; lower is lighter on the GPU
    paused?: boolean; // Freeze the animation on the current frame
    animateIn?: boolean; // Blur-in entrance on first view
    className?: string; // Extra classes on the section
    contentClassName?: string; // Extra classes on the content wrapper
}


// Shaders
const NOISE = `
float h1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float n1(float x) { float i = floor(x); float f = fract(x); float u = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), u); }
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), u.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), u.x), u.y); }
float fbm(vec2 p) { float v = 0.0; float a = 0.5; for (int i = 0; i < 4; i++) { v += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; } return v; }
// light shafts fanning down from a source just above the top edge; p is 0..1 with y down
// wind: rays bend and sway, more the further they reach, like light through moving air
// soft: 0 = crisp rays, 1 = wide, misty rays
float shafts(vec2 p, float aspect, float t, float time, float spread, float wind, float soft, out float dist, out float cone) {
  vec2 d = vec2((p.x - 0.5) * aspect, p.y + 0.16);
  dist = length(d);
  float ang = atan(d.x, d.y);
  float gust = sin(time * 0.35 - dist * 2.6) * 0.07 + sin(time * 0.22 + dist * 1.6 + 1.3) * 0.045 + (n1(time * 0.15 + dist * 1.2) - 0.5) * 0.08;
  float bent = ang + gust * wind * dist;
  float f = mix(1.0, 0.5, soft);
  float r = n1(bent * 8.0 * f + t * 1.1 + 3.0) * 0.6 + n1(bent * 19.0 * f - t * 0.8 + 11.0) * 0.3 + n1(bent * 43.0 * f + t * 1.7) * 0.1 * (1.0 - soft);
  r = pow(smoothstep(0.38 - 0.22 * soft, 0.92 + 0.06 * soft, r), mix(1.5, 1.0, soft));
  cone = smoothstep(1.0 * spread, 0.3 * spread, abs(ang));
  return r * cone;
}
`;

// Pointer: a tap sends a ring of light outward through the rays (moving the cursor only stirs the dust)
const POINTER = `
uniform vec4 uTap; uniform float uInteract;
// q is aspect space (x centered, 1 unit = section height); returns how far the light there is pushed
vec2 stir(vec2 q, float aspect) {
  vec2 d = vec2(0.0);
  vec2 tr = q - vec2((uTap.x - 0.5) * aspect, uTap.y);
  float tl = length(tr) + 1e-4;
  float front = tl - uTap.z * 0.9;
  float ring = exp(-front * front * 70.0) * exp(-uTap.z * 1.8) * uTap.w;
  d += (tr / tl) * ring * 0.035;
  return d * uInteract;
}
float tapRing(vec2 q, float aspect) {
  vec2 tr = q - vec2((uTap.x - 0.5) * aspect, uTap.y);
  float front = length(tr) - uTap.z * 0.9;
  return exp(-front * front * 70.0) * exp(-uTap.z * 1.8) * uTap.w * uInteract;
}
`;

const RAYS_VS = `
attribute vec2 aP;
varying vec2 vUv;
void main() { vUv = aP * 0.5 + 0.5; gl_Position = vec4(aP, 0.0, 1.0); }
`;

const RAYS_FS = `
precision highp float;
varying vec2 vUv;
uniform float uTime; uniform vec2 uRes;
uniform vec3 uAccent; uniform vec3 uHi; uniform vec3 uHot; uniform float uDark;
uniform float uIntensity; uniform float uSpread; uniform float uSource;
uniform float uWind; uniform float uSoft; uniform float uSourceWidth; uniform float uSourceSize;
${NOISE}
${POINTER}
void main() {
  vec2 p0 = vec2(vUv.x, 1.0 - vUv.y);
  float aspect = uRes.x / uRes.y;
  // the light is drawn from where the tap pushed it from, so the rays bulge as the ring passes
  vec2 q = vec2((p0.x - 0.5) * aspect, p0.y);
  vec2 qs = q - stir(q, aspect);
  vec2 p = vec2(qs.x / aspect + 0.5, qs.y);
  float ring = tapRing(q, aspect);
  float t = uTime * 0.08;
  float dist, cone;
  float r = shafts(p, aspect, t, uTime, uSpread, uWind, uSoft, dist, cone);
  float fall = smoothstep(1.3, 0.0, dist);
  float haze = 0.5 + 0.5 * fbm(vec2(p.x * aspect * 2.6, p.y * 2.6) + vec2(t * 0.7 - uTime * 0.05 * uWind, -t * 0.5));
  float I = r * fall * haze * uIntensity * (1.0 + ring * 1.4);
  float bloom = exp(-dist * 3.0) * cone * uIntensity;
  float bar = exp(-pow(p.y / max(uSourceSize, 0.002), 2.0)) * smoothstep(max(uSourceWidth, 0.01), 0.0, abs(p.x - 0.5)) * uSource;
  float warm = n1(atan((p.x - 0.5) * aspect, p.y + 0.16) * 5.0 - t * 0.6 + 7.0);
  I *= mix(1.0, 0.8, uSoft);
  vec3 col = mix(uAccent, uHi, clamp(smoothstep(0.7, 0.05, dist) + warm * 0.35, 0.0, 1.0)) * I * 1.15 + mix(uHi, uHot, 0.5) * bloom * 0.5 + uHot * bar * 0.9;
  float a = clamp(I * 0.9 + bloom * 0.4 + bar * 0.8, 0.0, 1.0) * mix(0.45, 1.0, uDark);
  gl_FragColor = vec4(col * mix(0.5, 1.0, uDark), a);
}
`;

const DUST_VS = `
precision highp float;
attribute vec4 aM;
attribute vec2 aO; // How far the cursor has pushed this speck (0..1 of the width and height)
uniform float uTime; uniform vec2 uRes; uniform float uDpr;
uniform vec3 uHi; uniform vec3 uHot; uniform float uDark;
uniform float uIntensity; uniform float uSpread; uniform float uWind; uniform float uSoft;
varying vec3 vCol; varying float vA;
${NOISE}
void main() {
  float t = uTime;
  float x = fract(aO.x + aM.x + 0.012 * sin(t * (0.2 + aM.z * 0.3) + aM.w * 6.2831) + t * 0.002 * (aM.z - 0.5) + uWind * 0.02 * sin(t * 0.35 - aM.y * 2.6));
  float y = fract(aO.y + aM.y + t * 0.008 * (0.35 + aM.z));
  gl_Position = vec4(x * 2.0 - 1.0, 1.0 - y * 2.0, 0.0, 1.0);
  float dist, cone;
  float r = shafts(vec2(x, y), uRes.x / uRes.y, t * 0.08, t, uSpread, uWind, uSoft, dist, cone);
  float lit = r * smoothstep(1.25, 0.1, dist);
  float tw = 0.6 + 0.4 * sin(t * (1.0 + aM.w * 2.5) + aM.x * 50.0);
  gl_PointSize = (1.0 + 2.6 * aM.z * aM.z) * uDpr;
  vCol = mix(uHi, uHot, lit);
  vA = (0.03 + lit * 2.6) * tw * smoothstep(0.0, 0.05, y) * smoothstep(1.0, 0.85, y) * mix(0.6, 1.0, uDark) * min(uIntensity, 1.5);
}
`;

const DUST_FS = `
precision mediump float;
varying vec3 vCol; varying float vA;
void main() { vec2 q = gl_PointCoord - 0.5; float a = vA * exp(-dot(q, q) * 12.0); gl_FragColor = vec4(vCol * a, a); }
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

// Dark mode lights the beams up toward white; light mode inks them darker so they read on a pale page
function paletteFor(accent: string, dark: boolean) {
    const A = parseColor(accent);
    return dark
        ? { uAccent: A, uHi: mix(A, [1, 1, 1], 0.55), uHot: [1, 0.97, 0.99] as RGB, uDark: 1 }
        : { uAccent: mix(A, [0, 0, 0], 0.08), uHi: mix(A, [0, 0, 0], 0.3), uHot: mix(A, [0, 0, 0], 0.55), uDark: 0 };
}

// Seeded random so the dust lands the same way on every load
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

const STILL_TIME = 16; // The frame shown with reduced motion

// A prop that arrives as undefined or NaN falls back to its default
const num = (v: number | undefined, fallback: number) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);

// Tracks the .dark class on <html> when theme is "auto"
function useIsDark(theme: LightBeamsTheme) {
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


// Component
export default function LightBeams({
    children,
    accentColor = "#8b5cf6",
    theme = "auto",
    speed = 1,
    intensity = 1,
    spread = 1,
    softness = 0.6,
    wind = 1,
    showSource = true,
    sourceWidth = 0.3,
    sourceIntensity = 0.8,
    sourceThickness = 1,
    showDust = true,
    dustCount = 2400,
    interactive = true,
    interactionRadius = 180,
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
}: LightBeamsProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const isDark = useIsDark(theme);
    const [glFailed, setGlFailed] = useState(false);

    // Live values the render loop reads without restarting WebGL
    const settings = { palette: paletteFor(accentColor, isDark), speed, intensity, spread, softness, wind, showSource, sourceWidth, sourceIntensity, sourceThickness, showDust, interactive, interactionRadius, interactionStrength, paused, quality };
    const live = useRef(settings);
    live.current = settings;
    const redraw = useRef<() => void>(() => { });
    useEffect(() => redraw.current(), [accentColor, isDark, speed, intensity, spread, softness, wind, showSource, sourceWidth, sourceIntensity, sourceThickness, showDust, interactive, interactionRadius, interactionStrength, paused]);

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
        const program = (vs: string, fs: string) => {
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
            return { p, uniforms };
        };
        const buffer = (data: Float32Array) => {
            const b = gl.createBuffer()!;
            gl.bindBuffer(gl.ARRAY_BUFFER, b);
            gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
            return b;
        };

        const rays = { ...program(RAYS_VS, RAYS_FS), attr: "aP", size: 2, buf: buffer(new Float32Array([-1, -1, 3, -1, -1, 3])), mode: gl.TRIANGLES, count: 3 };
        const rand = seeded(1337);
        const count = Math.max(0, Math.round(dustCount));
        const dustData = new Float32Array(count * 4);
        for (let i = 0; i < dustData.length; i++) dustData[i] = rand();
        const dust = { ...program(DUST_VS, DUST_FS), attr: "aM", size: 4, buf: buffer(dustData), mode: gl.POINTS, count };
        // Each speck's push from the cursor: offset and velocity in px, sent to the GPU as 0..1 of the section
        const offPx = new Float32Array(count * 2);
        const velPx = new Float32Array(count * 2);
        const offData = new Float32Array(Math.max(1, count) * 2);
        const offBuf = gl.createBuffer()!;
        gl.bindBuffer(gl.ARRAY_BUFFER, offBuf);
        gl.bufferData(gl.ARRAY_BUFFER, offData, gl.DYNAMIC_DRAW);
        let dustStirred = false;

        // The cursor (for the dust) and the last tap (for the dust and the rays); ages are in real seconds
        const pointer = { x: 0, y: 0, vx: 0, vy: 0, inside: false, at: 0 };
        const tap = { x: 0, y: 0, age: 99, strength: 0, fresh: false };

        let W = 0;
        let H = 0;
        let dpr = 1;
        let t = STILL_TIME;
        let raf = 0;
        let last = 0;
        let running = false;
        let visible = true;

        const set = (u: Record<string, WebGLUniformLocation | null>, name: string, v: number | number[]) => {
            const loc = u[name];
            if (!loc) return;
            if (typeof v === "number") gl.uniform1f(loc, v);
            else if (v.length === 2) gl.uniform2f(loc, v[0], v[1]);
            else if (v.length === 4) gl.uniform4f(loc, v[0], v[1], v[2], v[3]);
            else gl.uniform3f(loc, v[0], v[1], v[2]);
        };

        const draw = () => {
            const L = live.current;
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE);
            const layers = L.showDust && dust.count > 0 ? [rays, dust] : [rays];
            for (const layer of layers) {
                gl.useProgram(layer.p);
                const loc = gl.getAttribLocation(layer.p, layer.attr);
                gl.bindBuffer(gl.ARRAY_BUFFER, layer.buf);
                gl.enableVertexAttribArray(loc);
                gl.vertexAttribPointer(loc, layer.size, gl.FLOAT, false, 0, 0);
                const offLoc = layer === dust ? gl.getAttribLocation(dust.p, "aO") : -1;
                if (offLoc >= 0) {
                    gl.bindBuffer(gl.ARRAY_BUFFER, offBuf);
                    gl.enableVertexAttribArray(offLoc);
                    gl.vertexAttribPointer(offLoc, 2, gl.FLOAT, false, 0, 0);
                }
                const u = layer.uniforms;
                set(u, "uTime", t);
                set(u, "uRes", [W * dpr, H * dpr]);
                set(u, "uDpr", dpr);
                set(u, "uIntensity", Math.max(0, L.intensity));
                set(u, "uSpread", Math.max(0.2, L.spread));
                set(u, "uSource", L.showSource ? Math.max(0, L.sourceIntensity) : 0);
                set(u, "uSourceWidth", Math.min(0.6, Math.max(0.01, L.sourceWidth)));
                set(u, "uSourceSize", 0.018 * Math.max(0.1, L.sourceThickness));
                set(u, "uSoft", Math.min(1, Math.max(0, L.softness)));
                set(u, "uWind", Math.max(0, L.wind));
                for (const [k, v] of Object.entries(L.palette)) set(u, k, v as number | number[]);
                set(u, "uTap", [tap.x, tap.y, tap.age, tap.strength]);
                set(u, "uInteract", L.interactive ? Math.min(3, Math.max(0.2, num(L.interactionStrength, 1))) : 0);
                gl.drawArrays(layer.mode, 0, layer.count);
                gl.disableVertexAttribArray(loc);
                if (offLoc >= 0) gl.disableVertexAttribArray(offLoc);
            }
        };

        const size = () => {
            dpr = Math.min(live.current.quality || 1.5, window.devicePixelRatio || 1);
            W = canvas.offsetWidth;
            H = canvas.offsetHeight;
            canvas.width = Math.max(1, Math.round(W * dpr));
            canvas.height = Math.max(1, Math.round(H * dpr));
        };

        // Moves the dust like real specks in air: the cursor drags nearby specks along and a tap blows them outward,
        // drag slows them down and they drift back to their path over a few seconds
        const stepPointer = (dt: number) => {
            const L = live.current;
            const on = L.interactive;
            tap.age += dt;
            if (tap.age > 3) tap.strength = 0;
            const ease = Math.exp(-dt * 6);
            pointer.vx *= ease;
            pointer.vy *= ease;
            if (!count || !W || !H) return;
            const force = Math.min(3, Math.max(0.2, num(L.interactionStrength, 1)));
            const R = Math.max(20, num(L.interactionRadius, 180));
            const moving = on && pointer.inside && Math.hypot(pointer.vx, pointer.vy) > 5;
            const blowing = on && tap.fresh;
            if (!moving && !blowing && !dustStirred) return;
            const drag = Math.exp(-dt * 2.4);
            const back = Math.exp(-dt * 0.35);
            const wind = Math.max(0, L.wind);
            let energy = 0;
            for (let i = 0; i < count; i++) {
                const m = i * 4;
                const ax = dustData[m];
                const ay = dustData[m + 1];
                const az = dustData[m + 2];
                const aw = dustData[m + 3];
                const o = i * 2;
                if (moving || blowing) {
                    // where this speck is drawn right now (same path as the shader)
                    const bx = ax + 0.012 * Math.sin(t * (0.2 + az * 0.3) + aw * 6.2831) + t * 0.002 * (az - 0.5) + wind * 0.02 * Math.sin(t * 0.35 - ay * 2.6);
                    const by = ay + t * 0.008 * (0.35 + az);
                    const x = (bx + offPx[o] / W - Math.floor(bx + offPx[o] / W)) * W;
                    const y = (by + offPx[o + 1] / H - Math.floor(by + offPx[o + 1] / H)) * H;
                    const light = 0.6 + az * 0.8; // small specks are lighter and fly further
                    if (moving) {
                        const dx = x - pointer.x;
                        const dy = y - pointer.y;
                        const d = Math.hypot(dx, dy);
                        if (d < R) {
                            const k = (1 - d / R) * (1 - d / R) * force * dt * 3.2 * (2 - light * 0.6);
                            const sp = Math.hypot(pointer.vx, pointer.vy);
                            velPx[o] += pointer.vx * k + (dx / (d + 1)) * sp * k * 0.25;
                            velPx[o + 1] += pointer.vy * k + (dy / (d + 1)) * sp * k * 0.25;
                        }
                    }
                    if (blowing) {
                        const dx = x - tap.x * W;
                        const dy = y - tap.y * H;
                        const d = Math.hypot(dx, dy);
                        const TR = R * 1.6;
                        if (d < TR) {
                            const k = (1 - d / TR) * (1 - d / TR) * force * 520 * (2 - light * 0.6);
                            velPx[o] += (dx / (d + 1)) * k;
                            velPx[o + 1] += (dy / (d + 1)) * k;
                        }
                    }
                }
                velPx[o] *= drag;
                velPx[o + 1] *= drag;
                offPx[o] = (offPx[o] + velPx[o] * dt) * back;
                offPx[o + 1] = (offPx[o + 1] + velPx[o + 1] * dt) * back;
                offData[o] = offPx[o] / W;
                offData[o + 1] = offPx[o + 1] / H;
                energy += Math.abs(offPx[o]) + Math.abs(offPx[o + 1]) + Math.abs(velPx[o]) + Math.abs(velPx[o + 1]);
            }
            tap.fresh = false;
            dustStirred = energy > count * 0.05;
            if (!dustStirred) {
                offPx.fill(0);
                velPx.fill(0);
                offData.fill(0);
            }
            gl.bindBuffer(gl.ARRAY_BUFFER, offBuf);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, offData);
        };

        const loop = (now: number) => {
            if (!running) return;
            const real = Math.min(0.05, (now - (last || now)) / 1000);
            last = now;
            t += real * Math.max(0, live.current.speed);
            stepPointer(real);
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
        const local = (e: PointerEvent) => {
            const r = canvas.getBoundingClientRect();
            return { x: ((e.clientX - r.left) / (r.width || 1)) * W, y: ((e.clientY - r.top) / (r.height || 1)) * H };
        };
        const onMove = (e: PointerEvent) => {
            const p = local(e);
            const now = performance.now();
            if (pointer.inside) {
                const gap = Math.max(8, now - pointer.at) / 1000;
                pointer.vx = pointer.vx * 0.5 + ((p.x - pointer.x) / gap) * 0.5;
                pointer.vy = pointer.vy * 0.5 + ((p.y - pointer.y) / gap) * 0.5;
            }
            pointer.x = p.x;
            pointer.y = p.y;
            pointer.at = now;
            pointer.inside = true;
        };
        const onLeave = () => {
            pointer.inside = false;
        };
        const onDown = (e: PointerEvent) => {
            if (!live.current.interactive) return;
            const p = local(e);
            tap.x = p.x / Math.max(1, W);
            tap.y = p.y / Math.max(1, H);
            tap.age = 0;
            tap.strength = 1;
            tap.fresh = true;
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
            gl.deleteProgram(rays.p);
            gl.deleteProgram(dust.p);
            gl.deleteBuffer(rays.buf);
            gl.deleteBuffer(dust.buf);
            gl.deleteBuffer(offBuf);
        };
    }, [dustCount, reduceMotion]);

    const bg = backgroundColor ?? (isDark ? defaultLightBeamsBackgrounds.dark : defaultLightBeamsBackgrounds.light);
    const accent = paletteFor(accentColor, isDark).uAccent.map((v) => Math.round(v * 255)).join(", ");
    const sectionStyle: CSSProperties = {
        backgroundColor: bg,
        minHeight: typeof minHeight === "number" ? `${minHeight}px` : minHeight,
        height: typeof height === "number" ? `${height}px` : height,
    };

    return (
        <section ref={sectionRef} className={`relative isolate flex w-full items-center justify-center overflow-hidden ${className}`} style={sectionStyle}>
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                initial={animateIn && !reduceMotion ? { opacity: 0, filter: "blur(4px)" } : false}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
                {/* Fallback glow when WebGL is not available */}
                {glFailed && (
                    <div
                        className="absolute inset-0"
                        style={{ background: `radial-gradient(ellipse 60% 70% at 50% -10%, rgba(${accent}, ${isDark ? 0.35 : 0.2}), transparent 70%)` }}
                    />
                )}
                <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
                {showGrain && (
                    <div
                        className="absolute inset-0"
                        style={{ backgroundImage: GRAIN, opacity: isDark ? 0.22 : 0.35, mixBlendMode: "overlay" }}
                    />
                )}
                {showVeil && (
                    <div
                        className="absolute inset-0"
                        style={{
                            background: `radial-gradient(ellipse 34% 30% at 50% 50%, ${isDark ? "rgba(5,5,6,0.55)" : "rgba(250,250,250,0.6)"}, transparent 100%)`,
                        }}
                    />
                )}
            </motion.div>

            <div className={`relative z-10 w-full ${contentClassName}`}>{children}</div>
        </section>
    );
}