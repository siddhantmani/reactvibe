"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type ParticleOceanTheme = "auto" | "light" | "dark";

// Page colors behind the sea for each theme
export const defaultParticleOceanBackgrounds = {
    light: "#fafafa",
    dark: "#050506",
};

export interface ParticleOceanProps {
    children?: ReactNode; // Your hero content, drawn above the sea
    accentColor?: string; // Tint of the water, the horizon line and its glow
    theme?: ParticleOceanTheme; // "auto" follows the .dark class on <html>

    // Sea
    speed?: number; // 1 = normal; 0.5 = calm, 2 = fast
    waveHeight?: number; // 0 = flat water, 1 = normal swell, 2 = rough sea
    horizon?: number; // Where the horizon sits, 0.05 to 0.95 of the height from the top
    particleCount?: number; // How many dots make up the sea
    particleSize?: number; // Dot size, 0.1 to 3

    // Ripples
    interactive?: boolean; // Hovering and tapping send ripples across the water
    rippleStrength?: number; // How big the ripples are, 0.2 to 2

    // Moonlight
    showMoonPath?: boolean; // The bright path of glints on the water
    moonlight?: number; // Brightness of the glints, 0 to 2
    moonPosition?: number; // -1 = left, 0 = center, 1 = right

    // Horizon
    showHorizonLine?: boolean; // Thin accent line along the horizon
    showHorizonGlow?: boolean; // Soft glow rising off the horizon

    // Finish
    showGrain?: boolean; // Fine film grain over everything
    showVeil?: boolean; // Soft shade behind the center so text stays readable
    backgroundColor?: string; // Overrides the theme's page color

    // Layout
    minHeight?: number | string; // Minimum height of the section
    height?: number | string; // Fixed height, e.g. 760 or "100dvh"
    quality?: number; // Max pixel ratio the canvas draws at; lower is lighter on the GPU
    paused?: boolean; // Freeze the sea on the current frame
    animateIn?: boolean; // Blur-in entrance on first view
    className?: string; // Extra classes on the section
    contentClassName?: string; // Extra classes on the content wrapper
}

// Shaders

// Each dot is a point on a moving sea, seen from a camera above the water.
// Depth is spread so the dots are even on screen, from the bottom edge out to the horizon.
const OCEAN_VS = `
precision highp float;
attribute vec3 aP;
uniform float uTime; uniform vec2 uRes; uniform float uDpr;
uniform vec3 uAccent; uniform vec3 uHi; uniform vec3 uHot; uniform vec3 uInk; uniform float uDark;
uniform float uHorizon; uniform float uWave; uniform float uGlint; uniform float uMoonX; uniform float uSize; uniform float uThin; uniform float uRippleOn;
uniform vec4 uRip[16]; // x, depth, start time, strength
varying vec3 vCol; varying float vA;
const float ZMAX = 46.0;
float sea(vec2 p, float t) {
  float h = 0.0;
  h += 0.30 * sin(p.y * 0.55 + p.x * 0.07 + t * 0.9);
  h += 0.17 * sin(p.y * 0.92 - p.x * 0.26 + t * 1.25 + 1.7);
  h += 0.10 * sin(p.y * 1.65 + p.x * 0.52 + t * 1.7 + 0.4);
  h += 0.055 * sin(p.y * 2.9 - p.x * 0.95 + t * 2.3 + 2.2);
  h += 0.03 * sin(p.x * 3.4 + p.y * 4.1 + t * 3.0 + 4.1);
  return h * uWave;
}
// Rings spreading out from where the pointer touched the water
float ripples(vec2 q) {
  float h = 0.0;
  for (int i = 0; i < 16; i++) {
    vec4 r = uRip[i];
    float age = uTime - r.z;
    if (r.w <= 0.0 || age < 0.0 || age > 6.0) continue;
    float d = length(q - r.xy);
    float front = age * 1.7;
    float env = exp(-pow((d - front) / (0.45 + age * 0.3), 2.0)) * exp(-age * 0.6) / (1.0 + d * 0.25);
    h += r.w * sin((d - front) * 5.0) * env;
  }
  return h * uRippleOn;
}
void main() {
  float t = uTime * 0.5;
  float camH = 1.45;
  float zmin = max(1.2, camH * 0.9 / max(1.0 - uHorizon, 0.08) * 0.9);
  float v = aP.y;
  float z = 1.0 / mix(1.0 / zmin, 1.0 / ZMAX, v);
  float f = uRes.y * 0.9;
  float horizon = uRes.y * uHorizon;
  float x = aP.x * (uRes.x * 0.5 + 30.0 * uDpr) * z / f;
  vec2 wp = vec2(x, z + t * 1.6);
  float e = 0.06;
  float rip = ripples(vec2(x, z));
  float h = sea(wp, t) + rip;
  float hx = sea(wp + vec2(e, 0.0), t) + ripples(vec2(x + e, z)) - h;
  float hz = sea(wp + vec2(0.0, e), t) + ripples(vec2(x, z + e)) - h;
  vec3 n = normalize(vec3(-hx / e, 1.0, -hz / e));
  vec3 P = vec3(x, h, z);
  vec3 V = normalize(vec3(0.0, camH, 0.0) - P);
  vec3 L = normalize(vec3(uMoonX * 0.45, 0.13, 1.0));
  float spec = max(dot(reflect(-V, n), L), 0.0);
  float glint = (pow(spec, 36.0) * 1.1 + pow(spec, 7.0) * 0.22) * uGlint;
  float crest = smoothstep(0.05, 0.6, h);
  float facing = clamp(-n.z * 2.2 + 0.15, 0.0, 1.0);
  float sx = uRes.x * 0.5 + x * f / z;
  float sy = horizon + (camH - h) * f / z;
  gl_Position = vec4(sx / uRes.x * 2.0 - 1.0, 1.0 - sy / uRes.y * 2.0, 0.0, 1.0);
  float near = 1.0 - v;
  float fog = smoothstep(1.0, 0.94, v) * smoothstep(0.0, 0.05, v);
  float far = smoothstep(0.55, 0.97, v);
  gl_PointSize = (0.85 + 1.0 * near * near + glint * 1.3) * uDpr * uSize;
  vec3 body = mix(uInk, uHi, 0.45);
  vec3 lit = mix(uHi, uHot, clamp(glint * 1.4, 0.0, 1.0));
  float wake = clamp(abs(rip) * 5.0, 0.0, 1.0);
  vCol = mix(body, lit, clamp(glint * 2.0 + crest * 0.3 + wake * 0.6, 0.0, 1.0));
  float base = (0.4 + 0.4 * near + 0.25 * far) * (0.3 + 0.7 * crest + 1.0 * facing);
  vA = (base * 0.62 + glint * (0.85 + far * 0.6) + wake * 0.7) * fog * (0.5 + 0.5 * aP.z) * mix(1.35, 1.0, uDark) * uThin;
}
`;

const OCEAN_FS = `
precision mediump float;
varying vec3 vCol; varying float vA;
void main() { vec2 q = gl_PointCoord - 0.5; float a = vA * smoothstep(0.5, 0.15, length(q)); gl_FragColor = vec4(vCol * a, a); }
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
            ctx.fillStyle = "#22d3ee";
            ctx.fillStyle = input;
            const v = ctx.fillStyle;
            if (v.startsWith("#")) return parseColor(v);
            const m = v.match(/[\d.]+/g);
            if (m) return [Number(m[0]) / 255, Number(m[1]) / 255, Number(m[2]) / 255];
        }
    }
    return [0.133, 0.827, 0.933];
}

const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

// Dark mode lights the glints up toward white; light mode inks them darker so they read on a pale page
function paletteFor(accent: string, dark: boolean) {
    const A = parseColor(accent);
    return dark
        ? { uAccent: A, uHi: mix(A, [1, 1, 1], 0.55), uHot: [1, 0.97, 0.99] as RGB, uInk: [1, 1, 1] as RGB, uDark: 1 }
        : { uAccent: mix(A, [0, 0, 0], 0.08), uHi: mix(A, [0, 0, 0], 0.3), uHot: mix(A, [0, 0, 0], 0.55), uInk: [0.09, 0.09, 0.11] as RGB, uDark: 0 };
}

// Seeded random so the particles land the same way on every load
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

const STILL_TIME = 12; // The frame shown with reduced motion

// Tracks the .dark class on <html> when theme is "auto"
function useIsDark(theme: ParticleOceanTheme) {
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

export default function ParticleOcean({
    children,
    accentColor = "#22d3ee",
    theme = "auto",
    speed = 1,
    waveHeight = 1,
    horizon = 0.71,
    particleCount = 64000,
    particleSize = 1,
    interactive = true,
    rippleStrength = 1,
    showMoonPath = true,
    moonlight = 1,
    moonPosition = 0,
    showHorizonLine = true,
    showHorizonGlow = true,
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
}: ParticleOceanProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const isDark = useIsDark(theme);
    const [glFailed, setGlFailed] = useState(false);
    const horizonAt = Math.min(0.95, Math.max(0.05, horizon));

    // Live values the render loop reads without restarting WebGL
    const settings = { palette: paletteFor(accentColor, isDark), speed, waveHeight, horizon: horizonAt, particleSize, interactive, rippleStrength, showMoonPath, moonlight, moonPosition, paused, quality };
    const live = useRef(settings);
    live.current = settings;
    const redraw = useRef<() => void>(() => { });
    useEffect(() => redraw.current(), [accentColor, isDark, speed, waveHeight, horizonAt, particleSize, showMoonPath, moonlight, moonPosition, paused]);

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
        const prog = gl.createProgram()!;
        gl.attachShader(prog, compile(gl.VERTEX_SHADER, OCEAN_VS));
        gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, OCEAN_FS));
        gl.linkProgram(prog);
        const uniforms: Record<string, WebGLUniformLocation | null> = {};
        const n = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS) as number;
        for (let i = 0; i < n; i++) {
            const info = gl.getActiveUniform(prog, i);
            if (info) uniforms[info.name] = gl.getUniformLocation(prog, info.name);
        }

        // Each dot: x across (-1..1), depth (0 = near, 1 = horizon), brightness variation
        const rand = seeded(1337);
        const count = Math.max(0, Math.round(particleCount));
        const data = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            data[i * 3] = rand() * 2 - 1;
            data[i * 3 + 1] = rand();
            data[i * 3 + 2] = rand();
        }
        const buf = gl.createBuffer()!;
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "aP");

        let W = 0;
        let H = 0;
        let dpr = 1;
        let t = STILL_TIME;
        let raf = 0;
        let last = 0;
        let running = false;
        let visible = true;

        // Ripple ring buffer: x, depth, start time, strength
        const rips = new Float32Array(16 * 4);
        let ripIndex = 0;
        let lastMove = { x: -1e4, y: -1e4, at: 0 };
        const ripLoc = uniforms["uRip[0]"] ?? null;

        const set = (name: string, v: number | number[]) => {
            const u = uniforms[name];
            if (!u) return;
            if (typeof v === "number") gl.uniform1f(u, v);
            else if (v.length === 2) gl.uniform2f(u, v[0], v[1]);
            else gl.uniform3f(u, v[0], v[1], v[2]);
        };

        const draw = () => {
            const L = live.current;
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            if (count === 0) return;
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE);
            gl.useProgram(prog);
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
            set("uTime", t);
            set("uRes", [W * dpr, H * dpr]);
            set("uDpr", dpr);
            set("uHorizon", L.horizon);
            set("uWave", Math.max(0, L.waveHeight));
            set("uGlint", L.showMoonPath ? Math.max(0, L.moonlight) : 0);
            set("uMoonX", Math.min(1, Math.max(-1, L.moonPosition)));
            set("uSize", Math.min(3, Math.max(0.1, L.particleSize)));
            // The same dots on a smaller sea crowd together, so each is drawn fainter to keep the look
            const seaArea = (W * H * (1 - L.horizon)) / (count / 64000);
            set("uThin", Math.min(1, Math.max(0.25, seaArea / (1280 * 760 * 0.29))));
            set("uRippleOn", L.interactive ? 1 : 0);
            if (ripLoc) gl.uniform4fv(ripLoc, rips);
            for (const [k, v] of Object.entries(L.palette)) set(k, v as number | number[]);
            gl.drawArrays(gl.POINTS, 0, count);
            gl.disableVertexAttribArray(loc);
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

        // Turns a point on screen into a spot on the water (ignores the sky above the horizon)
        const addRipple = (clientX: number, clientY: number, amount: number) => {
            const L = live.current;
            if (!L.interactive || reduceMotion || L.paused) return;
            const r = canvas.getBoundingClientRect();
            const sx = clientX - r.left;
            const sy = clientY - r.top;
            const f = r.height * 0.9;
            const below = sy - r.height * L.horizon;
            if (below < 4 || sx < 0 || sx > r.width) return;
            const z = Math.min(40, (1.45 * f) / below);
            const x = ((sx - r.width / 2) * z) / f;
            rips.set([x, z, t, amount * Math.min(2, Math.max(0.2, L.rippleStrength))], ripIndex * 4);
            ripIndex = (ripIndex + 1) % 16;
            if (!running) draw();
        };
        const host = sectionRef.current;
        const onMove = (e: PointerEvent) => {
            const now = performance.now();
            if (now - lastMove.at < 70 || Math.hypot(e.clientX - lastMove.x, e.clientY - lastMove.y) < 14) return;
            lastMove = { x: e.clientX, y: e.clientY, at: now };
            addRipple(e.clientX, e.clientY, 0.22);
        };
        const onDown = (e: PointerEvent) => addRipple(e.clientX, e.clientY, 0.6);
        host?.addEventListener("pointermove", onMove);
        host?.addEventListener("pointerdown", onDown);
        start();

        return () => {
            stop();
            ro.disconnect();
            io.disconnect();
            document.removeEventListener("visibilitychange", onVisibility);
            canvas.removeEventListener("webglcontextlost", onLost);
            host?.removeEventListener("pointermove", onMove);
            host?.removeEventListener("pointerdown", onDown);
            redraw.current = () => { };
            gl.deleteProgram(prog);
            gl.deleteBuffer(buf);
        };
    }, [particleCount, reduceMotion]);

    const bg = backgroundColor ?? (isDark ? defaultParticleOceanBackgrounds.dark : defaultParticleOceanBackgrounds.light);
    const accent = paletteFor(accentColor, isDark).uAccent.map((v) => Math.round(v * 255)).join(", ");
    const top = `${horizonAt * 100}%`;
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
                {/* Glow rising off the horizon, like moonlight in the haze */}
                {showHorizonGlow && (
                    <div
                        className="absolute left-1/2 h-[260px] w-[1100px] rounded-[50%]"
                        style={{ top, marginTop: -150, marginLeft: -550, background: `radial-gradient(closest-side, rgba(${accent}, 0.16), transparent)` }}
                    />
                )}
                {/* Fallback when WebGL is not available */}
                {glFailed && (
                    <div
                        className="absolute inset-x-0 bottom-0"
                        style={{ top, background: `linear-gradient(to bottom, rgba(${accent}, ${isDark ? 0.18 : 0.12}), transparent)` }}
                    />
                )}
                <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
                {showHorizonLine && (
                    <div
                        className="absolute inset-x-0 h-px"
                        style={{ top, marginTop: -1, background: `linear-gradient(90deg, transparent, rgba(${accent}, 0.5), transparent)`, filter: "blur(0.5px)" }}
                    />
                )}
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