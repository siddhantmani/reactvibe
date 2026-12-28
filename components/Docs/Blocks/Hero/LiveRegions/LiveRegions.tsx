"use client";

import { CSSProperties, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, Variants } from "framer-motion";
import HoverPrefetchLink from "@/components/HoverPrefetchLink";


// Types & default data
export interface LiveRegionsCity {
    code: string; // short code shown on labels, e.g. "FRA"
    name?: string; // full name, shown in the Regions card
    lat: number; // latitude in degrees, north is positive
    lon: number; // longitude in degrees, east is positive
}

export interface LiveRegionsAction {
    label: string;
    href: string;
}

export interface LiveRegionsStat {
    value: string; // e.g. "18"
    unit?: string; // small text after the value, e.g. "ms"
    label: string; // e.g. "Median response"
}

export interface LiveRegionsRequest {
    method: string; // e.g. "GET"
    path: string; // e.g. "/api/cart"
}

export const defaultLiveCities: LiveRegionsCity[] = [
    { code: "SFO", name: "San Francisco", lat: 37.77, lon: -122.42 },
    { code: "IAD", name: "Washington, D.C.", lat: 38.9, lon: -77.04 },
    { code: "YYZ", name: "Toronto", lat: 43.65, lon: -79.38 },
    { code: "MEX", name: "Mexico City", lat: 19.43, lon: -99.13 },
    { code: "GRU", name: "São Paulo", lat: -23.55, lon: -46.63 },
    { code: "SCL", name: "Santiago", lat: -33.45, lon: -70.67 },
    { code: "LHR", name: "London", lat: 51.5, lon: -0.12 },
    { code: "FRA", name: "Frankfurt", lat: 50.11, lon: 8.68 },
    { code: "CDG", name: "Paris", lat: 48.86, lon: 2.35 },
    { code: "ARN", name: "Stockholm", lat: 59.33, lon: 18.07 },
    { code: "JNB", name: "Johannesburg", lat: -26.2, lon: 28.05 },
    { code: "DXB", name: "Dubai", lat: 25.2, lon: 55.27 },
    { code: "BOM", name: "Mumbai", lat: 19.08, lon: 72.88 },
    { code: "SIN", name: "Singapore", lat: 1.35, lon: 103.82 },
    { code: "HKG", name: "Hong Kong", lat: 22.32, lon: 114.17 },
    { code: "HND", name: "Tokyo", lat: 35.68, lon: 139.69 },
    { code: "ICN", name: "Seoul", lat: 37.57, lon: 126.98 },
    { code: "SYD", name: "Sydney", lat: -33.87, lon: 151.21 },
];

// Codes from `cities` listed in the Regions card (click one to fly there)
export const defaultLiveRegionCodes: string[] = ["FRA", "IAD", "HND", "GRU"];

export const defaultLiveRequests: LiveRegionsRequest[] = [
    { method: "GET", path: "/" },
    { method: "GET", path: "/api/cart" },
    { method: "POST", path: "/api/checkout" },
    { method: "GET", path: "/products/42" },
    { method: "GET", path: "/api/session" },
    { method: "GET", path: "/images/hero.avif" },
    { method: "POST", path: "/api/events" },
    { method: "GET", path: "/docs/getting-started" },
];

export const defaultLiveStats: LiveRegionsStat[] = [
    { value: "32", label: "Regions" },
    { value: "18", unit: "ms", label: "Median response" },
];

export const defaultLivePrimaryAction: LiveRegionsAction = { label: "Start deploying", href: "/docs" };
export const defaultLiveSecondaryAction: LiveRegionsAction = { label: "Read the docs", href: "/docs/getting-started" };

export interface LiveRegionsProps {
    eyebrow?: string;
    title?: string;
    titleMuted?: string;
    description?: string;
    primaryAction?: LiveRegionsAction | null;
    secondaryAction?: LiveRegionsAction | null;
    stats?: LiveRegionsStat[];
    counterLabel?: string;
    counterStart?: number;
    showRequestsCard?: boolean;
    requestsTitle?: string;
    requests?: LiveRegionsRequest[];
    showRegionsCard?: boolean;
    regionsTitle?: string;
    regionCodes?: string[];
    cities?: LiveRegionsCity[];
    accentColor?: string;
    scrollX?: boolean;
    width?: number;
    height?: number;
    tilt?: number;
    startLongitude?: number;
    autoRotate?: boolean;
    rotationSpeed?: number;
    direction?: "left" | "right";
    draggable?: boolean;
    showArcs?: boolean;
    arcInterval?: number;
    maxArcs?: number;
    arcHeight?: number;
    showLabels?: boolean;
    showMarkers?: boolean;
    showGrid?: boolean;
    dotSize?: number;
    glow?: number;
    theme?: "auto" | "light" | "dark";
    animateIn?: boolean;
    paused?: boolean;
    onArrive?: (city: LiveRegionsCity, latencyMs: number) => void;
    className?: string;
}

/*Land mask for the dotted continents. Each row is one band of latitude (1.2° apart, from the North Pole down to 58°S). A row holds runs of land as pairs of 2-character base-36 numbers: start index, run length.
 Dots in a row are spread evenly around that latitude, so the spacing stays the same everywhere on the sphere.
 */
const LAND_STEP = 1.2;
const LAND_RUNS =
    "|||||0d02|0b07|0b0b0v01|0c040h070s021401|0b010d040i080v021a01|0b010d010h010j0a0z011f01|0b010g020m010o081d011k03|0f010h050r081f011m051x011z01|0d020i010k010t081j011q05|0e030i040o020v081m011q011t0c2801|00010g040o050x091q011u021x0j|05040i040o010q060z091l031y04230l|050e0k030o010q010s020v0213071n061w0120022301250v|0001050g0n010r040w010y0214061p081y012007280x|0003070p0z0416061s061z0222092c0z|0102040s110218051j031v031z03241d|070q0y0213031b031m021x04221k|060s15031d031z04241o|050t13041g022105271k3s04|06050c010e0l16031j0124052a1j3w03|08030h0j170427052f1g3x014101|0a010j0j19072a012c022i1f4501|0a010l0k1b0727022d012f022j1h4803|08010m0m1c0829032g012m1j4e03|07010o0n1d0a2b012d022j012n012p1k4i03|0p0o1e0c2d012g022k1x4n02|0q0o1g0b2f022i032m1z4s01|0s102k032o204p01|0t0w1q011u012p244u01|0u010w0w1u032o012q264x01|0v010x0w1y022s28|0w102v0j3f013i1m|0x0y1w022x0837083i013k1m5901|0y0w300537013a083o1m5e02|0y0x2x0739023e053s1j5g015i01|0z0x2z073d023h053o033u1k|0z0w31063c013g013j023n1o5c045o01|100w320639013j013m023q1n5i015r01|120u35053j023o023s1p5l025t02|130v38013e063r013w013y01411l5p025w03|140u3a013e083v014101431l5t025x05|160s3b0c451m5y016002|180q3c0e471o6101|190p3d0h3y03481p6302|1a011c0n3e0k3z22|1b011d0d1s021y023f164n1g|1b021e0b1z023f0x4d0b4q1f|1d011g09200223013g0z4g0a4t024w1b|1f011h0922013g114j0b4y1b|1g011j0725013h124l0b4y0157146c01|1h011k073h144n0f5a116d01|1l06220124023i154p0g5c0h5u0h|1m061y0227023j164r0f5f015h0b5w0c6901|0j011m071y022d013k164t0d5i0a5y0a6b01|1o071x032b012d033l174v0c5k0960096c016l01|1r0a3m184x0a5l08620a6n01|1t083n184y085n06630266096o02|1y083n1b50065p0468096q01|21053o1b50045q0469096r03|23042h012o013p1d5a015r056b016d076v01|25022f012i013q1c57025t036f056v016x01|25022e0a2p013s1h5u026c016h026w01|27012a022d0d3t1h5v015y016d016i016z01|29012c0g3u1g5y026e016x016z02|2d0f3w1e5z026f026t017001|2d0l3y074a106h026t04|2d0m4d0w6d026h026s03|2d0n4e0v6f026i026s04|2d0n4e0t6g036k016r057401|2b0p4e0s6f016h036p076y047401|2b0o30024e0r6h036p0770017801|2b0u4e0r6i036q056x027201760178027b03|2b0y4f0p6h016j036q056x016z01750278027b05|2a104f0n6j026y0279097o01|2a124g0n6i016k016z017c077k017n01|2b114f0m6k0378017c077p02|2b114f0m6n0473017a057g027r01|2b104f0m6s016z017c027h017l01|2b0z4f0l7h02|2c0x4e0m76017b01|2c0w4d0n560171057a01|2c0u4c0m55016y057802|2c0u4b0n53036u087703|2d0s490n50046s0a75037q01|2e0q480l4y046o0e73047w01|2f0o480j4x046m0j|2e0o470h4w036j0m|2d0n470g4u046e0q7g01|2d0m460g4s046b0r|2c0j450g4r03680t|2b0i440f4q02670t|2a0h420e650t|290g410d620t|280g400c600t|270f3z0a5y0s|260e3x0a5v0s|250e3w085t0a650f|240d3v075r0664026709|220d3t025n0361016309|210b61086o01|200b5y07|1y0b5v056i02|1x086d03|1w076a01|1u065n026401|1t065k016001|1s055u03|1q055o03|1q035k02|1n05|1l05|1k04|1j03|1j02|1h011j01|1g031x01||";


// Helpers
type Rgb = [number, number, number];

interface Palette {
    accent: Rgb;
    beam: Rgb; // bright head of each arc
    dot: Rgb; // land dots
    dotMin: number; // dot opacity at the edge of the globe
    dotMax: number; // dot opacity facing you
    grid: number; // opacity of the latitude and longitude lines
    glow: number; // atmosphere strength
    rim: number; // rim light strength
    body0: string; // sphere fill, lit side
    body1: string; // sphere fill, shadow side
    chip: string; // label background
    chipLine: string; // label border
    chipText: string; // label text
}

interface EngineConfig {
    autoRotate: boolean;
    speed: number;
    direction: number; // 1 spins toward the right, -1 toward the left
    draggable: boolean;
    showArcs: boolean;
    showLabels: boolean;
    showMarkers: boolean;
    showGrid: boolean;
    arcInterval: number;
    maxArcs: number;
    arcHeight: number;
    dotSize: number;
    glow: number;
    paused: boolean;
    font: string;
    palette: Palette;
}

interface GlobeEngine {
    redraw: () => void;
    focus: (index: number) => void;
    destroy: () => void;
}

const D2R = Math.PI / 180;
const B36 = "0123456789abcdefghijklmnopqrstuvwxyz";

let landCache: Float32Array | null = null;

// Decodes the land runs once into unit vectors (x, y, z) shared by every globe on the page.
function landPoints(): Float32Array {
    if (landCache) return landCache;
    const out: number[] = [];
    const num = (s: string, i: number) => B36.indexOf(s[i]) * 36 + B36.indexOf(s[i + 1]);
    LAND_RUNS.split("|").forEach((row, i) => {
        const lat = 90 - (i + 0.5) * LAND_STEP;
        const n = Math.max(1, Math.round((360 / LAND_STEP) * Math.cos(lat * D2R)));
        const cl = Math.cos(lat * D2R);
        const sl = Math.sin(lat * D2R);
        for (let k = 0; k + 3 < row.length; k += 4) {
            const start = num(row, k);
            const len = num(row, k + 2);
            for (let j = start; j < start + len; j++) {
                const lon = (-180 + ((j + 0.5) * 360) / n) * D2R;
                out.push(cl * Math.sin(lon), sl, cl * Math.cos(lon));
            }
        }
    });
    landCache = new Float32Array(out);
    return landCache;
}

const toVec = (lat: number, lon: number): Rgb => {
    const cl = Math.cos(lat * D2R);
    return [cl * Math.sin(lon * D2R), Math.sin(lat * D2R), cl * Math.cos(lon * D2R)];
};

const rgba = (c: Rgb, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t)) as Rgb;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Reads any CSS color (hex, rgb, named) through a canvas so the accent can be blended.
function parseColor(color: string, fallback: Rgb): Rgb {
    if (typeof document === "undefined") return fallback;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return fallback;
    ctx.fillStyle = "#000";
    ctx.fillStyle = color;
    const v = String(ctx.fillStyle);
    if (v[0] === "#" && v.length === 7) return [parseInt(v.slice(1, 3), 16), parseInt(v.slice(3, 5), 16), parseInt(v.slice(5, 7), 16)];
    const m = v.match(/\d+(\.\d+)?/g);
    return m && m.length >= 3 ? [Number(m[0]), Number(m[1]), Number(m[2])] : fallback;
}

function makePalette(accent: Rgb, dark: boolean): Palette {
    return dark
        ? { accent, beam: mix(accent, [255, 255, 255], 0.8), dot: [255, 255, 255], dotMin: 0.07, dotMax: 0.92, grid: 0.07, glow: 0.3, rim: 0.85, body0: "#121216", body1: "#060607", chip: "rgba(12,12,14,0.9)", chipLine: "rgba(255,255,255,0.12)", chipText: "#e4e4e7" }
        : { accent, beam: mix(accent, [0, 0, 0], 0.35), dot: [24, 24, 27], dotMin: 0.06, dotMax: 0.72, grid: 0.08, glow: 0.2, rim: 0.85, body0: "#ffffff", body1: "#eeeef1", chip: "rgba(255,255,255,0.95)", chipLine: "rgba(0,0,0,0.1)", chipText: "#27272a" };
}

function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}


// Canvas Engine
interface Arc {
    a: number;
    b: number;
    ang: number;
    t0: number;
    dur: number;
    lift: number;
    landed: boolean;
    still?: boolean; // reduced motion: drawn finished, never fades
}

interface Ping {
    c: number;
    t0: number;
    ms: number;
}

function createGlobeEngine(
    canvas: HTMLCanvasElement,
    cities: LiveRegionsCity[],
    opts: {
        tilt: number;
        startLongitude: number;
        reduced: boolean;
        layout: (w: number, h: number) => { r: number; x: number; y: number };
    },
    getConfig: () => EngineConfig,
    onLand: (index: number, ms: number) => void
): GlobeEngine {
    const maybeCtx = canvas.getContext("2d");
    if (!maybeCtx) return { redraw: () => { }, focus: () => { }, destroy: () => { } };
    const ctx: CanvasRenderingContext2D = maybeCtx;
    const P = landPoints();
    const N = P.length / 3;
    const C = cities.map((c) => toVec(c.lat, c.lon));

    let W = 0;
    let H = 0;
    let dpr = 1;
    let R = 100;
    let cx = 0;
    let cy = 0;
    let yaw = -opts.startLongitude * D2R;
    const basePitch = opts.tilt * D2R;
    let pitch = basePitch;
    let vYaw = 0;
    let vPitch = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    let target: { yaw: number; pitch: number } | null = null;
    let holdUntil = 0;
    let raf = 0;
    let running = false;
    let visible = true;
    let last = 0;
    let nextSpawn = 0;
    const arcs: Arc[] = [];
    const pings: Ping[] = [];

    let sY = 0;
    let cY = 1;
    let sP = 0;
    let cP = 1;
    const out: Rgb = [0, 0, 0];
    const rot = (x: number, y: number, z: number): Rgb => {
        const x1 = x * cY + z * sY;
        const z1 = -x * sY + z * cY;
        out[0] = x1;
        out[1] = y * cP - z1 * sP;
        out[2] = y * sP + z1 * cP;
        return out;
    };

    const facingCity = (i: number) => {
        const v = C[i];
        const p = rot(v[0], v[1], v[2]);
        return { x: cx + p[0] * R, y: cy - p[1] * R, z: p[2] };
    };

    const spawn = (now: number, cfg: EngineConfig) => {
        const live: number[] = [];
        for (let i = 0; i < C.length; i++) if (facingCity(i).z > 0.22) live.push(i);
        if (live.length < 2) return;
        for (let tries = 0; tries < 12; tries++) {
            const a = live[(Math.random() * live.length) | 0];
            const b = live[(Math.random() * live.length) | 0];
            if (a === b || arcs.some((x) => x.b === b)) continue;
            const va = C[a];
            const vb = C[b];
            const ang = Math.acos(Math.max(-1, Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2])));
            if (ang < 0.18 || ang > 1.9) continue;
            arcs.push({ a, b, ang, t0: now, dur: 1100 + ang * 900, lift: (0.06 + ang * 0.16) * cfg.arcHeight, landed: false });
            return;
        }
    };

    const S: Rgb = [0, 0, 0];
    const arcPoint = (A: Arc, u: number): [number, number, boolean] => {
        const va = C[A.a];
        const vb = C[A.b];
        const s = Math.sin(A.ang) || 1e-6;
        const k0 = Math.sin((1 - u) * A.ang) / s;
        const k1 = Math.sin(u * A.ang) / s;
        const h = 1 + A.lift * Math.sin(Math.PI * u);
        S[0] = (va[0] * k0 + vb[0] * k1) * h;
        S[1] = (va[1] * k0 + vb[1] * k1) * h;
        S[2] = (va[2] * k0 + vb[2] * k1) * h;
        const q = rot(S[0], S[1], S[2]);
        // In front of the sphere, or lifted far enough to show past its edge
        const vis = q[2] > 0 || q[0] * q[0] + q[1] * q[1] > 1;
        return [cx + q[0] * R, cy - q[1] * R, vis];
    };

    function draw(now: number) {
        const cfg = getConfig();
        const col = cfg.palette;
        const glow = col.glow * cfg.glow;
        sY = Math.sin(yaw);
        cY = Math.cos(yaw);
        sP = Math.sin(pitch);
        cP = Math.cos(pitch);
        const g = ctx;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, W, H);

        // Atmosphere
        const halo = 1.28;
        const atm = g.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * halo);
        atm.addColorStop(0, rgba(col.accent, glow * 0.9));
        atm.addColorStop(0.35, rgba(col.accent, glow * 0.28));
        atm.addColorStop(1, rgba(col.accent, 0));
        g.fillStyle = atm;
        g.beginPath();
        g.arc(cx, cy, R * halo, 0, Math.PI * 2);
        g.fill();

        // Sphere body, lit from the upper left
        const body = g.createRadialGradient(cx - R * 0.35, cy - R * 0.55, R * 0.05, cx, cy, R);
        body.addColorStop(0, col.body0);
        body.addColorStop(1, col.body1);
        g.fillStyle = body;
        g.beginPath();
        g.arc(cx, cy, R, 0, Math.PI * 2);
        g.fill();

        // Rim light, brightest at the top
        const rim = g.createLinearGradient(0, cy - R, 0, cy + R);
        rim.addColorStop(0, rgba(col.accent, col.rim));
        rim.addColorStop(0.5, rgba(col.accent, col.rim * 0.25));
        rim.addColorStop(1, rgba(col.accent, 0));
        g.strokeStyle = rim;
        g.lineWidth = 1.2;
        g.beginPath();
        g.arc(cx, cy, R, 0, Math.PI * 2);
        g.stroke();

        // Latitude and longitude lines
        if (cfg.showGrid && col.grid > 0) {
            g.strokeStyle = rgba(col.dot, col.grid);
            g.lineWidth = 0.75;
            g.beginPath();
            const line = (lat: number, lon: number, first: boolean) => {
                const v = toVec(lat, lon);
                const p = rot(v[0], v[1], v[2]);
                if (p[2] <= 0) return false;
                if (first) g.moveTo(cx + p[0] * R, cy - p[1] * R);
                else g.lineTo(cx + p[0] * R, cy - p[1] * R);
                return true;
            };
            for (let lon = -180; lon < 180; lon += 20) {
                let on = false;
                for (let lat = -80; lat <= 80; lat += 4) on = line(lat, lon, !on);
            }
            for (let lat = -60; lat <= 75; lat += 15) {
                let on = false;
                for (let lon = -180; lon <= 180; lon += 4) on = line(lat, lon, !on);
            }
            g.stroke();
        }

        // Land dots, grouped into a few brightness buckets so there are only a handful of fills
        const BK = 7;
        const paths: Path2D[] = [];
        for (let k = 0; k < BK; k++) paths.push(new Path2D());
        const dotR = cfg.dotSize;
        for (let i = 0; i < N; i++) {
            const x = P[i * 3];
            const y = P[i * 3 + 1];
            const z = P[i * 3 + 2];
            const x1 = x * cY + z * sY;
            const z1 = -x * sY + z * cY;
            const y2 = y * cP - z1 * sP;
            const z2 = y * sP + z1 * cP;
            if (z2 <= 0.02) continue;
            const sx = cx + x1 * R;
            const sy = cy - y2 * R;
            const lit = 0.55 + 0.45 * Math.max(0, x1 * -0.35 + y2 * 0.55 + z2 * 0.76);
            const v = Math.min(1, Math.pow(z2, 0.7) * lit);
            const k = Math.min(BK - 1, (v * BK) | 0);
            const rr = dotR * (0.55 + 0.45 * z2);
            paths[k].moveTo(sx + rr, sy);
            paths[k].arc(sx, sy, rr, 0, Math.PI * 2);
        }
        for (let k = 0; k < BK; k++) {
            g.fillStyle = rgba(col.dot, col.dotMin + (col.dotMax - col.dotMin) * ((k + 0.5) / BK));
            g.fill(paths[k]);
        }

        // City markers
        if (cfg.showMarkers) {
            for (let i = 0; i < C.length; i++) {
                const p = facingCity(i);
                if (p.z < 0.05) continue;
                const a = Math.min(1, p.z * 1.6);
                g.fillStyle = rgba(col.accent, 0.95 * a);
                g.beginPath();
                g.arc(p.x, p.y, 2.1, 0, Math.PI * 2);
                g.fill();
                g.strokeStyle = rgba(col.accent, 0.35 * a);
                g.lineWidth = 1;
                g.beginPath();
                g.arc(p.x, p.y, 5, 0, Math.PI * 2);
                g.stroke();
            }
        }

        // Arcs
        g.lineCap = "round";
        for (let n = arcs.length - 1; n >= 0; n--) {
            const A = arcs[n];
            const p = A.still ? 1 : (now - A.t0) / A.dur;
            if (p > 1.9) {
                arcs.splice(n, 1);
                continue;
            }
            const head = easeInOut(Math.min(1, p));
            const fade = p <= 1 ? 1 : Math.max(0, 1 - (p - 1) / 0.9);
            const tail = Math.max(0, head - 0.42);

            // Faint trail behind the head
            let prev = arcPoint(A, 0);
            g.lineWidth = 1;
            g.strokeStyle = rgba(col.accent, 0.22 * fade);
            g.beginPath();
            for (let s = 1; s <= 48; s++) {
                const q = arcPoint(A, (s / 48) * head);
                if (prev[2] && q[2]) {
                    g.moveTo(prev[0], prev[1]);
                    g.lineTo(q[0], q[1]);
                }
                prev = q;
            }
            g.stroke();

            // Bright comet
            if (p <= 1.05) {
                prev = arcPoint(A, tail);
                for (let s = 1; s <= 22; s++) {
                    const f = s / 22;
                    const q = arcPoint(A, tail + (head - tail) * f);
                    if (prev[2] && q[2]) {
                        g.strokeStyle = rgba(col.beam, f * f * 0.95);
                        g.lineWidth = 0.6 + f * 1.6;
                        g.beginPath();
                        g.moveTo(prev[0], prev[1]);
                        g.lineTo(q[0], q[1]);
                        g.stroke();
                    }
                    prev = q;
                }
                const hd = arcPoint(A, head);
                if (hd[2] && (p < 1 || A.still)) {
                    const hg = g.createRadialGradient(hd[0], hd[1], 0, hd[0], hd[1], 9);
                    hg.addColorStop(0, rgba(col.beam, 0.95));
                    hg.addColorStop(0.3, rgba(col.accent, 0.5));
                    hg.addColorStop(1, rgba(col.accent, 0));
                    g.fillStyle = hg;
                    g.beginPath();
                    g.arc(hd[0], hd[1], 9, 0, Math.PI * 2);
                    g.fill();
                }
            }

            if (p >= 1 && !A.landed) {
                A.landed = true;
                const ms = Math.round(6 + A.ang * 38 + Math.random() * 6);
                pings.push({ c: A.b, t0: now, ms });
                onLand(A.b, ms);
            }
        }

        // Pings and latency labels
        const placed: [number, number, number, number][] = [];
        for (let n = pings.length - 1; n >= 0; n--) {
            const pg = pings[n];
            const t = (now - pg.t0) / 1900;
            if (t > 1) {
                pings.splice(n, 1);
                continue;
            }
            const p = facingCity(pg.c);
            if (p.z < 0.05) continue;
            const t1 = Math.min(1, t * 1.6);
            g.strokeStyle = rgba(col.accent, (1 - t1) * 0.8);
            g.lineWidth = 1.2;
            g.beginPath();
            g.arc(p.x, p.y, 4 + easeInOut(t1) * 22, 0, Math.PI * 2);
            g.stroke();

            if (!cfg.showLabels) continue;
            const inA = Math.min(1, t * 6);
            const outA = t > 0.8 ? Math.max(0, 1 - (t - 0.8) / 0.2) : 1;
            const label = `${cities[pg.c].code}  ${pg.ms} ms`;
            g.font = cfg.font;
            const bw = g.measureText(label).width + 26;
            const bh = 24;
            const bx = Math.round(p.x - bw / 2);
            let by = Math.round(p.y - 40 - (1 - inA) * 6);
            // Stack labels that would overlap
            for (let guard = 0; guard < 4; guard++) {
                const hit = placed.some((q) => bx < q[0] + q[2] + 6 && bx + bw + 6 > q[0] && by < q[1] + q[3] + 6 && by + bh + 6 > q[1]);
                if (!hit) break;
                by -= bh + 8;
            }
            placed.push([bx, by, bw, bh]);
            g.globalAlpha = inA * outA * Math.min(1, p.z * 2);
            roundRectPath(g, bx + 0.5, by + 0.5, bw, bh, 8);
            g.fillStyle = col.chip;
            g.fill();
            g.strokeStyle = col.chipLine;
            g.lineWidth = 1;
            g.stroke();
            g.fillStyle = rgba(col.accent, 1);
            g.beginPath();
            g.arc(bx + 11, by + bh / 2 + 0.5, 2.6, 0, Math.PI * 2);
            g.fill();
            g.fillStyle = col.chipText;
            g.textBaseline = "middle";
            g.fillText(label, bx + 19, by + bh / 2 + 1);
            g.globalAlpha = 1;
        }
    }

    const frame = (now: number) => {
        raf = 0;
        if (!running) return;
        const cfg = getConfig();
        const dt = Math.min(64, now - (last || now));
        last = now;
        if (!cfg.paused) {
            if (!dragging) {
                if (target) {
                    let dy = target.yaw - yaw;
                    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
                    const k = Math.min(1, dt * 0.006);
                    yaw += dy * k;
                    pitch += (target.pitch - pitch) * k;
                    if (Math.abs(dy) < 0.002 && Math.abs(target.pitch - pitch) < 0.002) target = null;
                } else {
                    const spin = cfg.autoRotate && !opts.reduced && now > holdUntil ? (cfg.direction * cfg.speed * D2R * dt) / 1000 : 0;
                    yaw += vYaw * dt + spin;
                    pitch += vPitch * dt;
                    vYaw *= Math.pow(0.94, dt / 16);
                    vPitch *= Math.pow(0.9, dt / 16);
                }
            }
            pitch = Math.max(basePitch - 45 * D2R, Math.min(basePitch + 45 * D2R, pitch));
            if (cfg.showArcs && !opts.reduced && now > nextSpawn && arcs.length < cfg.maxArcs) {
                spawn(now, cfg);
                nextSpawn = now + cfg.arcInterval * (0.6 + Math.random() * 0.8);
            }
            draw(now);
        }
        raf = requestAnimationFrame(frame);
    };

    const start = () => {
        // With reduced motion the globe is a still frame that only redraws when dragged
        if (opts.reduced || running || !visible || document.hidden) return;
        running = true;
        last = 0;
        raf = requestAnimationFrame(frame);
    };
    const stop = () => {
        running = false;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
    };

    const resize = () => {
        dpr = Math.min(2, window.devicePixelRatio || 1);
        // offsetWidth ignores CSS transforms, so the globe stays sharp inside scaled previews
        W = canvas.offsetWidth;
        H = canvas.offsetHeight;
        canvas.width = Math.max(1, Math.round(W * dpr));
        canvas.height = Math.max(1, Math.round(H * dpr));
        const l = opts.layout(W, H);
        R = l.r;
        cx = l.x;
        cy = l.y;
        draw(performance.now());
    };

    // Pointer: drag to turn, with a little inertia on release
    const scale = () => {
        const r = canvas.getBoundingClientRect();
        return canvas.offsetWidth / (r.width || 1);
    };
    const local = (e: PointerEvent) => {
        const r = canvas.getBoundingClientRect();
        const k = scale();
        return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k };
    };
    const onGlobe = (x: number, y: number, pad = 1.05) => (x - cx) * (x - cx) + (y - cy) * (y - cy) < R * R * pad * pad;

    const down = (e: PointerEvent) => {
        if (!getConfig().draggable) return;
        const p = local(e);
        if (!onGlobe(p.x, p.y)) return;
        dragging = true;
        target = null;
        lastX = e.clientX;
        lastY = e.clientY;
        lastT = performance.now();
        vYaw = 0;
        vPitch = 0;
        try {
            canvas.setPointerCapture(e.pointerId);
        } catch { }
        canvas.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
        const cfg = getConfig();
        if (!dragging) {
            if (!cfg.draggable) return;
            const p = local(e);
            canvas.style.cursor = onGlobe(p.x, p.y) ? "grab" : "";
            return;
        }
        const k = scale();
        const now = performance.now();
        const dt = Math.max(1, now - lastT);
        const dx = ((e.clientX - lastX) * k) / R;
        const dy = ((e.clientY - lastY) * k) / R;
        yaw += dx;
        pitch += dy;
        vYaw = dx / dt;
        vPitch = dy / dt;
        lastX = e.clientX;
        lastY = e.clientY;
        lastT = now;
        if (!running || cfg.paused) draw(now);
    };
    const up = (e: PointerEvent) => {
        if (!dragging) return;
        dragging = false;
        canvas.style.cursor = "grab";
        try {
            canvas.releasePointerCapture(e.pointerId);
        } catch { }
        if (opts.reduced || getConfig().paused) {
            vYaw = 0;
            vPitch = 0;
        }
    };
    // Arrow keys turn the globe when it has focus
    const key = (e: KeyboardEvent) => {
        if (!getConfig().draggable) return;
        const step = 15 * D2R;
        if (e.key === "ArrowLeft") yaw -= step;
        else if (e.key === "ArrowRight") yaw += step;
        else if (e.key === "ArrowUp") pitch -= step;
        else if (e.key === "ArrowDown") pitch += step;
        else return;
        e.preventDefault();
        holdUntil = performance.now() + 3000;
        draw(performance.now());
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("keydown", key);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else stop();
    });
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    if (opts.reduced) {
        // One calm frame with two finished routes between the cities facing you
        const now = performance.now();
        sY = Math.sin(yaw);
        cY = Math.cos(yaw);
        sP = Math.sin(pitch);
        cP = Math.cos(pitch);
        const front = C.map((_, i) => ({ i, z: facingCity(i).z }))
            .filter((c) => c.z > 0.25)
            .sort((a, b) => b.z - a.z)
            .map((c) => c.i);
        const angle = (a: number, b: number) => Math.acos(Math.max(-1, Math.min(1, C[a][0] * C[b][0] + C[a][1] * C[b][1] + C[a][2] * C[b][2])));
        // Two long routes read better than two short ones
        const farthest = (from: number, skip: number[]) =>
            front.filter((i) => skip.indexOf(i) < 0 && angle(from, i) < 1.9).sort((x, y) => angle(from, y) - angle(from, x))[0];
        const pairs: [number, number][] = [];
        if (front.length >= 2) {
            const a = front[0];
            const b = farthest(a, [a]);
            if (b !== undefined) {
                pairs.push([a, b]);
                const c = farthest(b, [a, b]);
                if (c !== undefined) pairs.push([c, a]);
            }
        }
        pairs.forEach(([a, b]) => {
            const ang = Math.acos(Math.max(-1, Math.min(1, C[a][0] * C[b][0] + C[a][1] * C[b][1] + C[a][2] * C[b][2])));
            arcs.push({ a, b, ang, t0: now, dur: 1, lift: (0.06 + ang * 0.16) * getConfig().arcHeight, landed: true, still: true });
        });
        draw(now);
    }
    start();

    return {
        redraw: () => {
            if (!running || getConfig().paused) draw(performance.now());
        },
        focus: (index: number) => {
            const v = C[index];
            if (!v) return;
            holdUntil = performance.now() + 4200;
            target = { yaw: -Math.atan2(v[0], v[2]), pitch: Math.max(basePitch - 0.6, Math.min(basePitch + 0.6, Math.asin(v[1]))) };
            if (opts.reduced) {
                yaw = target.yaw;
                pitch = target.pitch;
                target = null;
                draw(performance.now());
            }
        },
        destroy: () => {
            stop();
            ro.disconnect();
            io.disconnect();
            document.removeEventListener("visibilitychange", onVisibility);
            canvas.removeEventListener("pointerdown", down);
            canvas.removeEventListener("pointermove", move);
            canvas.removeEventListener("pointerup", up);
            canvas.removeEventListener("pointercancel", up);
            canvas.removeEventListener("keydown", key);
        },
    };
}

// Component
interface LogEntry {
    id: number;
    method: string;
    path: string;
    code: string;
    ms: number;
}

export default function LiveRegions({
    eyebrow = "Edge network · 32 regions",
    title = "One hop from",
    titleMuted = "every user.",
    description = "Your app runs in every region at once. Each request takes the shortest path home, and you never pick a server again.",
    primaryAction = defaultLivePrimaryAction,
    secondaryAction = defaultLiveSecondaryAction,
    stats = defaultLiveStats,
    counterLabel = "Requests today",
    counterStart = 1284302,
    showRequestsCard = true,
    requestsTitle = "Live requests",
    requests = defaultLiveRequests,
    showRegionsCard = true,
    regionsTitle = "Regions",
    regionCodes = defaultLiveRegionCodes,
    cities = defaultLiveCities,
    accentColor = "#10b981",
    scrollX = true,
    width = 1280,
    height = 760,
    tilt = 18,
    startLongitude = 20,
    autoRotate = true,
    rotationSpeed = 7,
    direction = "right",
    draggable = true,
    showArcs = true,
    arcInterval = 900,
    maxArcs = 4,
    arcHeight = 1,
    showLabels = true,
    showMarkers = true,
    showGrid = true,
    dotSize = 1.25,
    glow = 1,
    theme = "auto",
    animateIn = true,
    paused = false,
    onArrive,
    className = "",
}: LiveRegionsProps) {
    const uid = useId().replace(/:/g, "");
    const reduceMotion = useReducedMotion();
    const reduced = !!reduceMotion;
    const animate = animateIn && !reduced;

    const rootRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const engineRef = useRef<GlobeEngine | null>(null);
    const darkRef = useRef(false);
    const fontRef = useRef("500 11px ui-monospace, SFMono-Regular, Menlo, monospace");
    const accentRgb = useRef<Rgb>([16, 185, 129]);

    // live UI state, fed by the globe 
    const listIdx = regionCodes
        .map((code) => cities.findIndex((c) => c.code.toLowerCase() === code.toLowerCase()))
        .filter((i) => i >= 0);
    const listRef = useRef(listIdx);
    listRef.current = listIdx;
    const [total, setTotal] = useState(counterStart);
    const [active, setActive] = useState<number>(listIdx[0] ?? -1);
    const [pinned, setPinned] = useState<number>(-1);
    const [latency, setLatency] = useState<Record<number, number>>({});
    const seq = useRef(3);
    const [log, setLog] = useState<LogEntry[]>(() =>
        [0, 1, 2]
            .map((k) => {
                const ci = listIdx[k % Math.max(1, listIdx.length)] ?? 0;
                const r = requests[k % Math.max(1, requests.length)];
                return r && cities[ci] ? { id: 3 - k, method: r.method, path: r.path, code: cities[ci].code, ms: 12 + k * 7 } : null;
            })
            .filter((x): x is LogEntry => !!x)
    );
    const pinTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    useEffect(() => () => {
        if (pinTimer.current) clearTimeout(pinTimer.current);
    }, []);
    useEffect(() => setTotal(counterStart), [counterStart]);

    const requestsRef = useRef(requests);
    requestsRef.current = requests;
    const citiesRef = useRef(cities);
    citiesRef.current = cities;
    const onArriveRef = useRef(onArrive);
    onArriveRef.current = onArrive;

    const handleLand = (i: number, ms: number) => {
        const city = citiesRef.current[i];
        if (!city) return;
        onArriveRef.current?.(city, ms);
        const reqs = requestsRef.current;
        const r = reqs.length ? reqs[(Math.random() * reqs.length) | 0] : null;
        seq.current += 1;
        const id = seq.current;
        if (r) setLog((l) => [{ id, method: r.method, path: r.path, code: city.code, ms }, ...l].slice(0, 3));
        setTotal((t) => t + 3 + ((Math.random() * 40) | 0));
        if (listRef.current.indexOf(i) >= 0) {
            setActive(i);
            setLatency((m) => ({ ...m, [i]: ms }));
        }
    };
    const landRef = useRef(handleLand);
    landRef.current = handleLand;

    // engine config 
    const build = (): EngineConfig => ({
        autoRotate,
        speed: rotationSpeed,
        direction: direction === "left" ? -1 : 1,
        draggable,
        showArcs,
        showLabels,
        showMarkers,
        showGrid,
        arcInterval: Math.max(150, arcInterval),
        maxArcs: Math.max(0, Math.round(maxArcs)),
        arcHeight: Math.max(0, arcHeight),
        dotSize: Math.max(0.3, dotSize),
        glow: Math.max(0, glow),
        paused,
        font: fontRef.current,
        palette: makePalette(accentRgb.current, darkRef.current),
    });
    const configRef = useRef<EngineConfig | null>(null);
    configRef.current = build();

    const cityKey = cities.map((c) => `${c.code}:${c.lat}:${c.lon}`).join("|");

    useEffect(() => {
        accentRgb.current = parseColor(accentColor, [16, 185, 129]);
        configRef.current = build();
        engineRef.current?.redraw();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [accentColor]);

    // Light and dark: follows the nearest `.dark` class unless `theme` forces one
    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;
        const read = () => {
            darkRef.current = theme === "dark" ? true : theme === "light" ? false : !!el.closest(".dark");
            fontRef.current = `500 11px ${getComputedStyle(el).fontFamily || "ui-monospace, monospace"}`;
            configRef.current = build();
            engineRef.current?.redraw();
        };
        read();
        if (theme !== "auto") return;
        const mo = new MutationObserver(read);
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
        if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
        return () => mo.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [theme]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const engine = createGlobeEngine(
            canvas,
            citiesRef.current,
            {
                tilt,
                startLongitude,
                reduced,
                // The glow reaches 1.28 × the radius, so keep it inside the canvas or its edge shows as a line
                layout: (w, h) => ({ r: Math.max(110, Math.min(292, h * 0.4, w / 2 / 1.3)), x: w * 0.5, y: h * 0.5 }),
            },
            () => configRef.current ?? build(),
            (i, ms) => landRef.current(i, ms)
        );
        engineRef.current = engine;
        return () => {
            engine.destroy();
            engineRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cityKey, tilt, startLongitude, reduced]);

    useEffect(() => {
        engineRef.current?.redraw();
    }, [showGrid, showMarkers, showLabels, dotSize, glow, paused]);

    const flyTo = (i: number) => {
        setPinned(i);
        setActive(i);
        if (pinTimer.current) clearTimeout(pinTimer.current);
        pinTimer.current = setTimeout(() => setPinned(-1), 4200);
        engineRef.current?.focus(i);
    };

    // sideways scroll 
    const scrollRef = useRef<HTMLDivElement>(null);
    const [overflowing, setOverflowing] = useState(false);
    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        const check = () => setOverflowing(scrollX && el.scrollWidth > el.clientWidth + 1);
        check();
        const ro = new ResizeObserver(check);
        ro.observe(el);
        return () => ro.disconnect();
    }, [width, scrollX]);

    // motion 
    const ease = [0.22, 1, 0.36, 1] as const;
    const item: Variants = {
        hidden: animate ? { opacity: 0, y: 12, filter: "blur(4px)" } : { opacity: 1 },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease } },
    };
    const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
    const late = (delay: number) => ({
        initial: animate ? { opacity: 0, y: 12, filter: "blur(4px)" } : false,
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        transition: { duration: 1, delay, ease },
    });

    const on = pinned >= 0 ? pinned : active;
    const names = cities.map((c) => c.name || c.code).join(", ");
    const accentStyle = { ["--lr-accent" as string]: accentColor } as CSSProperties;
    const card =
        "rounded-2xl border border-black/10 bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_24px_60px_-24px_rgba(24,24,27,0.2)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/[0.11] dark:bg-[#101013]/70 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_24px_60px_-24px_rgba(0,0,0,0.8)]";
    const mono = "font-mono text-[11px] font-medium";

    return (
        <div ref={rootRef} className={`bg-[#fafafa] dark:bg-[#060607] overflow-hidden transition-colors duration-300 ${className}`} style={accentStyle}>
            <style>{`
                @keyframes lr-ping-${uid} { 0% { transform: scale(1); opacity: .7 } 100% { transform: scale(2.8); opacity: 0 } }
                @media (prefers-reduced-motion: reduce) { .lr-${uid} * { animation: none !important } }
            `}</style>

            <div ref={scrollRef} className={scrollX ? "w-full overflow-x-auto flex" : "w-full"}>
                <section
                    className={`lr-${uid} relative isolate overflow-hidden mx-auto ${scrollX ? "shrink-0" : "w-full"} text-neutral-950 dark:text-zinc-100`}
                    style={{ ...(scrollX ? { width } : {}), minHeight: height }}
                >
                    {/* Dot grid and glow behind the globe */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.07)_1px,transparent_1.2px)] [background-size:22px_22px] dark:bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1.2px)]"
                        style={{
                            maskImage: "radial-gradient(ellipse 60% 70% at 72% 50%, #000, transparent 75%), linear-gradient(to right, #000 70%, transparent)",
                            WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 72% 50%, #000, transparent 75%), linear-gradient(to right, #000 70%, transparent)",
                            maskComposite: "intersect",
                            WebkitMaskComposite: "source-in",
                        }}
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 top-1/2 -mt-[410px] h-[820px] w-[820px] rounded-full"
                        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--lr-accent) 10%, transparent), transparent)" }}
                    />

                    <div className="relative mx-auto flex max-w-[1280px] flex-wrap items-stretch" style={{ minHeight: height }}>
                        {/* Copy */}
                        <motion.div
                            className="relative z-[2] flex min-w-0 flex-[1_1_440px] flex-col justify-center px-6 pb-16 pt-[72px] sm:pl-[72px]"
                            variants={group}
                            initial="hidden"
                            animate="show"
                        >
                            {eyebrow && (
                                <motion.div variants={item} className={`inline-flex items-center gap-2.5 self-start ${mono} text-xs uppercase tracking-[0.04em] text-neutral-400 dark:text-zinc-500`}>
                                    <span className="inline-flex h-6 items-center gap-[7px] rounded-full border border-black/10 px-[9px] normal-case tracking-[0.02em] text-neutral-950 dark:border-white/[0.11] dark:text-zinc-100">
                                        <Dot color="bg-emerald-600 dark:bg-emerald-400" uid={uid} />
                                        Live
                                    </span>
                                    {eyebrow}
                                </motion.div>
                            )}

                            <h1 className="mt-[22px] text-[clamp(40px,4.6vw,58px)] font-semibold leading-[1.02] tracking-[-0.045em]">
                                <motion.span variants={item} className="block">
                                    {title}
                                </motion.span>
                                <motion.span variants={item} className="block text-neutral-400 dark:text-zinc-500">
                                    {titleMuted}
                                </motion.span>
                            </h1>

                            {description && (
                                <motion.p variants={item} className="mt-5 max-w-[27rem] text-[16.5px] leading-relaxed text-neutral-600 dark:text-zinc-400 [text-wrap:pretty]">
                                    {description}
                                </motion.p>
                            )}

                            {(primaryAction || secondaryAction) && (
                                <motion.div variants={item} className="mt-[30px] flex flex-wrap gap-2.5">
                                    {primaryAction && (
                                        <HoverPrefetchLink
                                            href={primaryAction.href}
                                            className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-xl bg-neutral-950 pl-5 pr-[18px] text-[14.5px] font-semibold text-white [transition-property:translate,transform,background-color,color,border-color] duration-300 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lr-accent)] dark:bg-zinc-100 dark:text-neutral-950"
                                            style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35), 0 10px 30px -12px color-mix(in srgb, var(--lr-accent) 45%, transparent)" }}
                                        >
                                            <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.5)_50%,transparent_65%)] transition-transform duration-700 group-hover:translate-x-[120%]" />
                                            {primaryAction.label}
                                            <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-[3px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M5 12h14M13 6l6 6-6 6" />
                                            </svg>
                                        </HoverPrefetchLink>
                                    )}
                                    {secondaryAction && (
                                        <HoverPrefetchLink
                                            href={secondaryAction.href}
                                            className="inline-flex h-11 items-center rounded-xl border border-black/10 px-[18px] text-[14.5px] font-medium [transition-property:translate,transform,background-color,color,border-color] duration-300 hover:-translate-y-px hover:border-black/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lr-accent)] dark:border-white/[0.11] dark:hover:border-white/25"
                                        >
                                            {secondaryAction.label}
                                        </HoverPrefetchLink>
                                    )}
                                </motion.div>
                            )}

                            {(stats.length > 0 || counterLabel) && (
                                <motion.div variants={item} className="mt-12 flex max-w-[30rem] border-t border-black/10 dark:border-white/[0.11]">
                                    {stats.map((s, i) => (
                                        <div key={s.label} className={`flex flex-1 flex-col gap-1.5 pt-[18px] ${i ? "border-l border-black/10 px-4 dark:border-white/[0.11]" : "pr-4"}`}>
                                            <span className="text-[26px] font-semibold tabular-nums tracking-[-0.03em]">
                                                {s.value}
                                                {s.unit && <span className="ml-[3px] text-base text-neutral-400 dark:text-zinc-500">{s.unit}</span>}
                                            </span>
                                            <span className={`${mono} text-[11.5px] text-neutral-400 dark:text-zinc-500`}>{s.label}</span>
                                        </div>
                                    ))}
                                    {counterLabel && (
                                        <div className={`flex flex-1 flex-col gap-1.5 pt-[18px] ${stats.length ? "border-l border-black/10 pl-4 dark:border-white/[0.11]" : ""}`}>
                                            <span className="text-[26px] font-semibold tabular-nums tracking-[-0.03em]">{total.toLocaleString("en-US")}</span>
                                            <span className={`${mono} text-[11.5px] text-neutral-400 dark:text-zinc-500`}>{counterLabel}</span>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </motion.div>

                        {/* Globe and cards */}
                        <div className="relative min-h-[640px] min-w-0 flex-[1_1_560px]">
                            <motion.canvas
                                ref={canvasRef}
                                role="img"
                                aria-label={`Globe with requests travelling between ${names}.${draggable ? " Drag or use the arrow keys to turn it." : ""}`}
                                tabIndex={draggable ? 0 : -1}
                                className="absolute inset-0 block h-full w-full outline-none"
                                style={{ touchAction: overflowing ? "pan-x pan-y" : "pan-y" }}
                                initial={animate ? { opacity: 0, scale: 0.94, filter: "blur(4px)" } : false}
                                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                transition={{ duration: 1.6, delay: 0.2, ease }}
                            />

                            {showRequestsCard && (
                                <motion.div {...late(0.7)} className={`absolute right-6 top-10 w-[268px] overflow-hidden ${card}`}>
                                    <div className="flex items-center justify-between border-b border-black/[0.06] px-3.5 pb-2.5 pt-3 dark:border-white/[0.07]">
                                        <span className="inline-flex items-center gap-2 text-[12.5px] font-medium">
                                            <Dot color="bg-[var(--lr-accent)]" uid={uid} />
                                            {requestsTitle}
                                        </span>
                                        <span className={`${mono} text-neutral-400 dark:text-zinc-500`}>
                                            p50 {stats.find((s) => s.unit === "ms")?.value ?? "18"} ms
                                        </span>
                                    </div>
                                    <div className="py-1.5" aria-hidden="true">
                                        <AnimatePresence initial={false}>
                                            {log.map((l, i) => (
                                                <motion.div
                                                    key={l.id}
                                                    layout={!reduced}
                                                    initial={reduced ? false : { opacity: 0, y: -8, filter: "blur(4px)" }}
                                                    animate={{ opacity: i === 0 ? 1 : i === 1 ? 0.7 : 0.42, y: 0, filter: "blur(0px)" }}
                                                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                                                    transition={{ duration: 0.6, ease }}
                                                    className={`grid h-[30px] grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-2 px-3.5 ${mono} text-[11.5px]`}
                                                >
                                                    <span className={l.method === "POST" ? "text-[var(--lr-accent)]" : "text-neutral-400 dark:text-zinc-500"}>{l.method}</span>
                                                    <span className="truncate text-neutral-600 dark:text-zinc-400">{l.path}</span>
                                                    <span>
                                                        {l.code} <span className="text-neutral-400 dark:text-zinc-500">{l.ms} ms</span>
                                                    </span>
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>
                            )}

                            {showRegionsCard && listIdx.length > 0 && (
                                <motion.div {...late(0.82)} className={`absolute bottom-14 left-2 w-[276px] overflow-hidden ${card}`}>
                                    <div className="flex items-center justify-between border-b border-black/[0.06] px-3.5 pb-2.5 pt-3 dark:border-white/[0.07]">
                                        <span className="text-[12.5px] font-medium">{regionsTitle}</span>
                                        <span className={`${mono} text-neutral-400 dark:text-zinc-500`}>Click to fly there</span>
                                    </div>
                                    <div className="flex flex-col p-1.5">
                                        {listIdx.map((ci) => {
                                            const c = cities[ci];
                                            const isOn = ci === on;
                                            const ms = latency[ci] ?? 20;
                                            return (
                                                <button
                                                    key={c.code}
                                                    type="button"
                                                    onClick={() => flyTo(ci)}
                                                    aria-pressed={isOn}
                                                    className={`grid h-[38px] cursor-pointer grid-cols-[44px_minmax(0,1fr)_64px] items-center gap-2.5 rounded-[10px] px-2 text-left transition-colors duration-300 hover:bg-black/[0.03] focus-visible:outline-2 focus-visible:outline-[var(--lr-accent)] dark:hover:bg-white/[0.04] ${isOn ? "bg-black/[0.03] dark:bg-white/[0.04]" : ""}`}
                                                >
                                                    <span
                                                        className={`inline-flex h-[22px] items-center justify-center rounded-md border ${mono} transition-colors duration-300 ${isOn ? "border-[var(--lr-accent)] text-neutral-950 dark:text-zinc-100" : "border-black/10 text-neutral-600 dark:border-white/[0.11] dark:text-zinc-400"}`}
                                                        style={isOn ? { background: "color-mix(in srgb, var(--lr-accent) 14%, transparent)" } : undefined}
                                                    >
                                                        {c.code}
                                                    </span>
                                                    <span className="truncate text-[13px]">{c.name ?? c.code}</span>
                                                    <span className="flex flex-col items-end gap-1">
                                                        <span className={`${mono} text-[11.5px] tabular-nums text-neutral-600 dark:text-zinc-400`}>{ms} ms</span>
                                                        <span className="h-0.5 w-12 overflow-hidden rounded-sm bg-black/10 dark:bg-white/[0.11]">
                                                            <span className="block h-full rounded-sm bg-[var(--lr-accent)] transition-[width] duration-500" style={{ width: `${Math.max(8, Math.min(100, ms * 1.6))}%` }} />
                                                        </span>
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

function Dot({ color, uid }: { color: string; uid: string }) {
    return (
        <span className="relative h-1.5 w-1.5 shrink-0">
            <span className={`absolute inset-0 rounded-full ${color}`} />
            <span className={`absolute inset-0 rounded-full ${color}`} style={{ animation: `lr-ping-${uid} 2.2s cubic-bezier(0,0,.2,1) infinite` }} />
        </span>
    );
}