"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Types and default values

export type GravityWellTheme = "auto" | "light" | "dark";

// Page colors behind the well: light, and dark when <html> has the .dark class
export const defaultGravityWellBackgrounds = {
    light: "#fafafa",
    dark: "#050506",
};

export interface GravityWellProps {
    children?: ReactNode; // Your hero content, drawn above the well
    accentColor?: string; // Color of the glowing throat and the brightest dots
    theme?: GravityWellTheme; // "auto" follows the .dark class on <html>, or force "light" / "dark"

    // Well
    speed?: number; // 1 = normal; 0.5 = slow orbit, 2 = fast
    size?: number; // Scale of the whole well, 0.5 to 2
    offsetY?: number; // Moves the well up (negative) or down (positive), in px
    ringCount?: number; // How many rings of dots circle the well
    density?: number; // How many dots sit on each ring, 0.3 to 2
    brightness?: number; // Overall brightness of the dots and the glow, 0.2 to 2

    // Streams
    showStreams?: boolean; // Dots spiralling down into the throat
    streamCount?: number; // How many spiralling dots
    twinkle?: boolean; // Dots flash softly as they orbit

    // Glow
    showCore?: boolean; // The glowing throat at the bottom of the well
    coreIntensity?: number; // Brightness of the throat glow, 0 to 2
    quietCenter?: boolean; // Dims the dots behind the middle of the section so text stays readable

    // Pointer
    interactive?: boolean; // The well tilts toward the pointer, and a tap drops a ring of light into it
    tilt?: number; // How far the well tilts with the pointer, 0 to 2
    pulseStrength?: number; // Brightness of the ring a tap sends in, 0 to 2

    // Finish
    showGrain?: boolean; // Fine film grain over everything
    showVeil?: boolean; // Soft shade behind the center so text stays readable
    backgroundColor?: string; // Overrides the page color (#fafafa light, #050506 dark)

    // Layout
    minHeight?: number | string; // Minimum height of the section
    height?: number | string; // Fixed height, e.g. 760 or "100dvh"
    quality?: number; // Max pixel ratio the canvas draws at; lower is lighter on the GPU
    paused?: boolean; // Freeze the well on the current frame
    animateIn?: boolean; // Blur-in entrance on first view
    className?: string; // Extra classes on the section
    contentClassName?: string; // Extra classes on the content wrapper
}

// Shaders

// A funnel seen from above: rings of dots orbit faster the deeper they sit, while streams of
// dots spiral down into a glowing throat. The camera leans toward the pointer.
const COMMON = `
precision highp float;
uniform float uTime; uniform vec2 uRes; uniform float uDpr;
uniform vec3 uAccent; uniform vec3 uHi; uniform vec3 uHot; uniform vec3 uInk; uniform float uDark;
uniform float uScale; uniform float uOffsetY; uniform vec2 uTilt; uniform float uBright;
float wellY(float r) { return -0.62 / (r + 0.16) + 0.42; }
vec3 toView(vec3 P) {
  vec3 E = vec3(uTilt.x * 0.9, 1.75 + uTilt.y * 0.55, -4.4);
  vec3 F = normalize(vec3(0.0, 0.2, 0.0) - E);
  vec3 R = normalize(cross(vec3(0.0, 1.0, 0.0), F));
  vec3 U = cross(F, R);
  vec3 v = P - E;
  return vec3(dot(v, R), dot(v, U), dot(v, F));
}
vec2 toScreen(vec3 V) { float f = uRes.y * 1.25 * uScale; return vec2(uRes.x * 0.5 + V.x * f / V.z, uRes.y * 0.5 - V.y * f / V.z + uOffsetY); }
`;

const WELL_VS = `
${COMMON}
attribute vec4 aW;
uniform vec2 uPulse; uniform float uTwinkle; uniform float uQuiet;
varying vec3 vCol; varying float vA;
void main() {
  float t = uTime;
  float r = aW.x;
  float th = aW.y;
  float br = 1.0;
  if (aW.w > 0.5) {
    float p = fract(aW.z * 7.13 + t * 0.03 * (0.6 + aW.z));
    r = mix(2.75, 0.2, pow(p, 1.25));
    th += p * 10.0 + t * 0.05;
    br = smoothstep(0.0, 0.25, p) * smoothstep(1.0, 0.8, p) * 1.3;
  } else {
    th += t * 0.075 / pow(r + 0.05, 1.5);
    r *= 1.0 + (aW.z - 0.5) * 0.014;
  }
  // a tap sends a bright ring sliding down the funnel into the throat
  float age = uTime - uPulse.x;
  float wave = 0.0;
  if (uPulse.y > 0.0 && age >= 0.0 && age < 3.0) {
    float front = 2.8 - age * 1.35;
    wave = exp(-pow((r - front) / 0.16, 2.0)) * smoothstep(3.0, 1.6, age) * uPulse.y;
  }
  vec3 P = vec3(r * cos(th), wellY(r) - wave * 0.12, r * sin(th));
  vec3 V = toView(P);
  vec2 s = toScreen(V);
  gl_Position = vec4(s.x / uRes.x * 2.0 - 1.0, 1.0 - s.y / uRes.y * 2.0, 0.0, 1.0);
  float spark = pow(0.5 + 0.5 * sin(t * (0.8 + aW.z * 3.0) + aW.z * 91.0), 5.0) * uTwinkle;
  float inner = smoothstep(2.8, 0.2, r);
  gl_PointSize = (0.8 + 1.5 * spark + wave * 1.2) * uDpr * clamp(4.6 / V.z, 0.6, 1.6) * mix(1.0, uScale, 0.5);
  vCol = mix(uInk, mix(uHi, uHot, max(spark, wave)), clamp(inner * 0.9 + spark * 0.4 + wave, 0.0, 1.0));
  float rim = smoothstep(2.75, 2.2, r);
  vec2 cz = (s - uRes * vec2(0.5, 0.45)) / (uRes * vec2(0.27, 0.2));
  float calm = mix(mix(1.0, 0.3, uQuiet), 1.0, smoothstep(0.55, 1.15, length(cz)));
  vA = uBright * ((0.16 + 0.75 * spark) * br * mix(0.55, 1.25, inner) * calm + wave * 1.2) * rim * clamp(5.0 / V.z, 0.5, 1.2) * mix(0.9, 1.0, uDark);
}
`;

const WELL_FS = `
precision mediump float;
varying vec3 vCol; varying float vA;
void main() { vec2 q = gl_PointCoord - 0.5; float a = vA * smoothstep(0.5, 0.1, length(q)); gl_FragColor = vec4(vCol * a, a); }
`;

const CORE_VS = `
attribute vec2 aP;
void main() { gl_Position = vec4(aP, 0.0, 1.0); }
`;

// Drawn full screen so the glow never gets clipped by a GPU's point-size limit
const CORE_FS = `
${COMMON}
uniform float uCore; uniform vec2 uPulse;
void main() {
  vec2 c = toScreen(toView(vec3(0.0, wellY(0.22), 0.0)));
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 q = (p - c) / (uRes.y * 0.7 * uScale) * vec2(1.0, 1.8);
  float d = dot(q, q) * 4.0;
  float age = uTime - uPulse.x;
  float flash = uPulse.y > 0.0 && age > 1.6 && age < 3.6 ? exp(-pow((age - 2.1) / 0.35, 2.0)) * uPulse.y : 0.0;
  float a = (exp(-d * 9.0) * 0.5 + exp(-d * 2.2) * 0.12) * mix(0.5, 1.0, uDark) * uCore * uBright * (1.0 + flash * 0.9);
  vec3 col = mix(uAccent, uHi, exp(-d * 9.0));
  gl_FragColor = vec4(col * a, a);
}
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

// Dark mode lights the well up toward white; light mode inks them darker so they read on a pale page
function paletteFor(accent: string, dark: boolean) {
    const A = parseColor(accent);
    // A very light accent (like white) would vanish on a pale page, so light mode inks it darker
    const lum = 0.2126 * A[0] + 0.7152 * A[1] + 0.0722 * A[2];
    const ink = Math.max(0, (lum - 0.6) / 0.4) * 0.5;
    return dark
        ? { uAccent: A, uHi: mix(A, [1, 1, 1], 0.55), uHot: [1, 0.97, 0.99] as RGB, uInk: [1, 1, 1] as RGB, uDark: 1 }
        : { uAccent: mix(A, [0, 0, 0], 0.08 + ink), uHi: mix(A, [0, 0, 0], 0.3 + ink * 0.6), uHot: mix(A, [0, 0, 0], 0.55 + ink * 0.3), uInk: [0.09, 0.09, 0.11] as RGB, uDark: 0 };
}

// Seeded random so the well looks the same on every load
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

const STILL_TIME = 20; // The frame shown with reduced motion

// "auto" follows the .dark class on <html>, the same switch Tailwind's dark: classes use
function useIsDark(theme: GravityWellTheme) {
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

type Layer = {
    p: WebGLProgram;
    uniforms: Record<string, WebGLUniformLocation | null>;
    attribs: { loc: number; buf: WebGLBuffer; size: number }[];
    mode: number;
    count: number;
    kind: "core" | "dots";
};

export default function GravityWell({
    children,
    accentColor = "#a78bfa",
    theme = "auto",
    speed = 1,
    size = 1,
    offsetY = 0,
    ringCount = 42,
    density = 1,
    brightness = 1,
    showStreams = true,
    streamCount = 2600,
    twinkle = true,
    showCore = true,
    coreIntensity = 1,
    quietCenter = true,
    interactive = true,
    tilt = 1,
    pulseStrength = 1,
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
}: GravityWellProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const isDark = useIsDark(theme);
    const forced = theme !== "auto";
    const [glFailed, setGlFailed] = useState(false);

    // Live values the render loop reads without restarting WebGL
    const settings = { palette: paletteFor(accentColor, isDark), speed, size, offsetY, brightness, twinkle, showCore, coreIntensity, quietCenter, interactive, tilt, pulseStrength, paused, quality };
    const live = useRef(settings);
    live.current = settings;
    const redraw = useRef<() => void>(() => { });
    useEffect(() => redraw.current(), [accentColor, isDark, speed, size, offsetY, brightness, twinkle, showCore, coreIntensity, quietCenter, interactive, tilt, pulseStrength, paused]);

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

        // Rings: radius, starting angle, random seed, 0. Streams: 0, angle, seed, 1.
        const rand = seeded(1337);
        const pts: number[] = [];
        const K = Math.max(2, Math.round(ringCount));
        const dens = Math.min(2, Math.max(0.3, density));
        for (let k = 0; k < K; k++) {
            const r = 0.2 + Math.pow(k / (K - 1), 1.25) * 2.55;
            const n = Math.round((150 + (1500 * r) / 2.75) * dens);
            for (let i = 0; i < n; i++) {
                if (rand() < 0.14) continue;
                pts.push(r, ((i + rand() * 0.6) / n) * Math.PI * 2, rand(), 0);
            }
        }
        if (showStreams) for (let i = 0; i < Math.max(0, Math.round(streamCount)); i++) pts.push(0, rand() * Math.PI * 2, rand(), 1);
        const data = new Float32Array(pts);

        const layers: Layer[] = [
            layer("core", CORE_VS, CORE_FS, { aP: [new Float32Array([-1, -1, 3, -1, -1, 3]), 2] }, gl.TRIANGLES, 3),
            layer("dots", WELL_VS, WELL_FS, { aW: [data, 4] }, gl.POINTS, data.length / 4),
        ];

        let W = 0;
        let H = 0;
        let dpr = 1;
        let t = STILL_TIME;
        let raf = 0;
        let last = 0;
        let running = false;
        let visible = true;

        // Pointer: eased tilt toward the pointer, and the last tap
        const tiltNow = { x: 0, y: 0, tx: 0, ty: 0 };
        const pulse = [-100, 0];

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
                if (layer.kind === "core" && !L.showCore) continue;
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
                set(u, "uScale", Math.min(2, Math.max(0.5, L.size)));
                set(u, "uOffsetY", L.offsetY * dpr);
                set(u, "uTilt", [tiltNow.x, tiltNow.y]);
                set(u, "uPulse", [pulse[0], pulse[1]]);
                set(u, "uTwinkle", L.twinkle ? 1 : 0);
                set(u, "uQuiet", L.quietCenter ? 1 : 0);
                set(u, "uCore", Math.min(2, Math.max(0, L.coreIntensity)));
                set(u, "uBright", Math.min(2, Math.max(0.2, L.brightness)));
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
            const ease = 1 - Math.pow(0.02, dt);
            tiltNow.x += (tiltNow.tx - tiltNow.x) * ease;
            tiltNow.y += (tiltNow.ty - tiltNow.y) * ease;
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
            if (!L.interactive) return;
            const r = canvas.getBoundingClientRect();
            const k = Math.min(2, Math.max(0, L.tilt));
            tiltNow.tx = (((e.clientX - r.left) / (r.width || 1)) * 2 - 1) * k;
            tiltNow.ty = (((e.clientY - r.top) / (r.height || 1)) * 2 - 1) * -k;
        };
        const onLeave = () => {
            tiltNow.tx = 0;
            tiltNow.ty = 0;
        };
        const onDown = () => {
            const L = live.current;
            if (!L.interactive) return;
            pulse[0] = t;
            pulse[1] = Math.min(2, Math.max(0, L.pulseStrength));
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
    }, [ringCount, density, showStreams, streamCount, reduceMotion]);

    const accent = paletteFor(accentColor, isDark).uAccent.map((v) => Math.round(v * 255)).join(", ");
    const sectionStyle: CSSProperties = {
        backgroundColor: backgroundColor ?? (forced ? (isDark ? defaultGravityWellBackgrounds.dark : defaultGravityWellBackgrounds.light) : undefined),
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
                        style={{ background: `radial-gradient(ellipse 50% 30% at 50% 85%, rgba(${accent}, ${isDark ? 0.3 : 0.16}), transparent 70%)` }}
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