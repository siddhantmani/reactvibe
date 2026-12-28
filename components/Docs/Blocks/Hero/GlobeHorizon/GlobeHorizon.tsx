"use client";

import { CSSProperties, useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";
import HoverPrefetchLink from "@/components/HoverPrefetchLink";

// Types & default data
export interface GlobeHorizonCity {
    code: string; // short code shown on the label, e.g. "FRA"
    name?: string; // full name, used for the accessible description
    lat: number; // latitude in degrees, north is positive
    lon: number; // longitude in degrees, east is positive
}

export interface GlobeHorizonAction {
    label: string;
    href: string;
}

export interface GlobeHorizonStatus {
    label: string; // text in the pill
    actionLabel?: string; // small chip at the end, e.g. "Status"
    href?: string; // where the pill links to
}

// The horizon shows the northern half of the globe, so these cities sit there
export const defaultHorizonCities: GlobeHorizonCity[] = [
    { code: "SEA", name: "Seattle", lat: 47.6, lon: -122.33 },
    { code: "SFO", name: "San Francisco", lat: 37.77, lon: -122.42 },
    { code: "LAX", name: "Los Angeles", lat: 34.05, lon: -118.24 },
    { code: "ORD", name: "Chicago", lat: 41.88, lon: -87.63 },
    { code: "YYZ", name: "Toronto", lat: 43.65, lon: -79.38 },
    { code: "IAD", name: "Washington, D.C.", lat: 38.9, lon: -77.04 },
    { code: "MIA", name: "Miami", lat: 25.76, lon: -80.19 },
    { code: "DUB", name: "Dublin", lat: 53.35, lon: -6.26 },
    { code: "LHR", name: "London", lat: 51.5, lon: -0.12 },
    { code: "CDG", name: "Paris", lat: 48.86, lon: 2.35 },
    { code: "MAD", name: "Madrid", lat: 40.42, lon: -3.7 },
    { code: "FRA", name: "Frankfurt", lat: 50.11, lon: 8.68 },
    { code: "ARN", name: "Stockholm", lat: 59.33, lon: 18.07 },
    { code: "WAW", name: "Warsaw", lat: 52.23, lon: 21.01 },
    { code: "IST", name: "Istanbul", lat: 41.0, lon: 28.97 },
    { code: "DXB", name: "Dubai", lat: 25.2, lon: 55.27 },
    { code: "BOM", name: "Mumbai", lat: 19.08, lon: 72.88 },
    { code: "HKG", name: "Hong Kong", lat: 22.32, lon: 114.17 },
    { code: "ICN", name: "Seoul", lat: 37.57, lon: 126.98 },
    { code: "HND", name: "Tokyo", lat: 35.68, lon: 139.69 },
];

export const defaultHorizonStatus: GlobeHorizonStatus = {
    label: "All 32 regions operational",
    actionLabel: "Status",
    href: "/status",
};

export const defaultHorizonPrimaryAction: GlobeHorizonAction = { label: "Start deploying", href: "/docs" };
export const defaultHorizonSecondaryAction: GlobeHorizonAction = { label: "Explore the network", href: "/network" };

export interface GlobeHorizonProps {
    status?: GlobeHorizonStatus | null;
    title?: string;
    titleMuted?: string;
    description?: string;
    primaryAction?: GlobeHorizonAction | null;
    secondaryAction?: GlobeHorizonAction | null;
    dragHint?: string;
    cities?: GlobeHorizonCity[];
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
    showStars?: boolean;
    dotSize?: number;
    glow?: number;
    theme?: "auto" | "light" | "dark";
    animateIn?: boolean;
    paused?: boolean;
    onArrive?: (city: GlobeHorizonCity, latencyMs: number) => void;
    className?: string;
}

/*
 * Land mask for the dotted continents. Each row is one band of latitude (0.9° apart, from the North Pole down to 58°S). A row holds runs of land as pairs of 2-character base-36 numbers: start index, run length. 
 */
const LAND_STEP = 0.9;
const LAND_RUNS =
    "|||||||0i02|0e040k03|0f040k08|0f010h030l0915011e01|0h040n0912031j01|0j040o0a16021p01|0m020p0c19011b01|0f010n030r0d1y02|0f010h010l010n010u010w0b1s022105|0i040n060z0b1v0225072j04|0h01110b1z012908|0i030p010r010t04140a23012b0c2p02|0i020l040q020u030y01160b26012c012e012g0g2z03|00010k010m050s010u010w010y0419081i022a012g0l3206|07030n010p030v010y071a011c091m01230125012f012j022m0v|07080i010o060v021001120114031c011e0a24062k012n0z3p04|060k0r040w020z02120115041f0b26092j012l012n042s012u16|0002060l0u020y041302170119021h09290b2l012o092y18|000207101a051j082c0c2p012r0a321a|0005080y1b061l081y0121012f092q012s1q|020206111c041n0621042h052n042u1t|090z19021d011f041p0624032k052q052x1v|0401090z1b011i011k021s052l012n042t25|08111d011l011u042n062v29|07131i031o011x042q062y2050015205|08070g010i0s1j051z032s07312154015604|07010a050g010n0p1l051s012v032z04391y5b01|0a050o0p1m051t022y07381w5a015e02|0d020r0o1o092v01320135033c1x5j02|0d010f010r0r1q092x02360138023b013d1z5n04|0c010t0s1s09300138023b023g205r05|0b010t0v1t0a32023b023j205w03|0w0v1t0e330236023e013j266103|0v010x0w1v0c2802340339023g013i2c5v015x016603|0w010y0w1w0g37023b043h2l6b02|0102100w1y0f39013c053j2m66016g01|1001121b2e013f043k2p6a01|12172f023l2s6e01|140116132a022g043m2v6i01|150117162i033m2z|16192m023q0v4m236r01|171b2j013t0p4j024n25|181d3w0a470d4m034q267401|18192i023y0a4a0b4p014t257301|19172j013u013z0749024d0a4w257603|19183w094b034i08512173017903|1a193y0a4c014f034l074w0254217d01|1b1640084e014j034n074v2d7h01|1c1641084c014g014m014o014q024v2875057k02|1c1643084i014p014t024x277b027n02|1e1445084q014x0150287e037r01|1f1447074r014y0253297d027j027t03|1g154b014i0957015a025d247m037v04|1h154d014h0b5d015f247p027w05|1i144f0f5h257s017x048301|1l114g0h5j277y028102|1l011n0z4g0j500158015l288201|1o0x4h0n58055m2a8401|1p011s0u4i0q5b085k2g|1q011t0l2j044k3i|1r011u0h2e012m024l1k681x|1s021v0f2n024f014l175t0e6a1w8e01|1t021w0d2o024k1b5x0d6d1v|1v011y0c2p024l1c5z0e6h016k1q|1w011z0c2r014m1d610e6k016n1p|1w02210a4m1f630e6l016x1g8f01|1y01220a2x014n1g660j701e8h02|1z0123092r034n1h680l731c8j01|25082v024o1k6a0l750m7s0m|25092l042x0332014p1k6b0l77027a0e7u0g8c01|26092l032z034r1j6d0j7b0f7w0e|0p0127092l0434034r1l6f0i7d0d7y0d8e02|280a2k052z0133063b014t1l6h0g7e0c810c8g018s01|2b0e4t1n6j0e7g0b830c8u02|2e0c4u1n6l0b7i098402870b8w02|2h012k0a4v1o6m0a7j078601890b8x02|2m0a4v1q6o077l078b0c8z01|2o084w1r6p057m068c0c9004|2s043m014x1s6q027o068d028g0992019501|2t0439013b013k014y1t7p058f018j0795019701|2u0337033b024z1s6x037r048k0695019702|2v0236043b063i023l01511z7s048g018n0292019701|2x02320137043c0b531y7t037x018p01930198019b01|2z03340j531y7v017y018i029b02|3101340l541x7y028j019805|350m561v7z028l0293019b02|360p580c5p1c8m0293039d01|360s5a035h015q1b8h038n039304|360t5u168i038n039204|360t5v148j038o029105|350v5v148l038p0390079i01|340x5v128m048r018x0b9e019i01|330x5u128m058x0a99039d019i01|330z5u118n048x0a9h019n01|2r0132145u108o048y0899019b029l04|32155v0z8o048y0898039n019s03|33195v0x8o058z0597029a019f019i029m039q07a701|321b5w0w8p0498019a019p0b|321d5x0v8q0398019b019r0a|311f5x0u8z019l019n019s09a303aa01|321e5w0u8r038w029m019r0a|331d5w0t8s069i019q0aac01|331c5x0s8z0293049a019c029s049z02|331c5w0t940199029z02ae01|331a5v0u9701a001|33185v0t|34175u0t9f059p02|34155t0u6w019c079o02|34145r0v6u029a079m03ae01|34145r0u6s04940399069m04|35125p0v6q04920d9k04|36105o0u6n058z0f9i04al01|1301370y5n0r6l068w0i9f06ai01|370x5m0q6k058u0q|370w5m0o6j058s0r|360w5l0n6i046v018n0v9y01|360u5l0m6g058j0y9x01|350u5k0m6e058g10|340s5j0l6c058c12|330p5i0l6b048a13|320o5g0l6a038813|320m5f0i8713|310m5e0i8413|300m5d0h8213|2y0m5c0g8012|2x0l5b0e7y11|2w0l5a0d7w10|2v0j580c7t10|2u0i570a7q0c860j|2t0i55097o09850h|2s0h54067l088302860c|2r0c340352017i038001820c8y01|2p0e7z0b8v01|2o0e7y09|2m0f7v088p01|2l0e7s068l04|2k098h03|2i0a8e01|2h072p027k0187018a01|2h067h038302|2e087e027z02|2c012e067s03|2c077n03|2b057j03|28012a047f01|2806|2507|2406|2305|2303|21042b01|2101|1z012101|1y03|1x01||";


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
    bloom: number; // sunrise glow on top of the horizon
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
        ? { accent, beam: mix(accent, [255, 255, 255], 0.8), dot: [255, 255, 255], dotMin: 0.06, dotMax: 0.95, grid: 0.06, glow: 0.38, rim: 1, bloom: 0.55, body0: "#111115", body1: "#060607", chip: "rgba(12,12,14,0.9)", chipLine: "rgba(255,255,255,0.12)", chipText: "#e4e4e7" }
        : { accent, beam: mix(accent, [0, 0, 0], 0.35), dot: [24, 24, 27], dotMin: 0.05, dotMax: 0.7, grid: 0.07, glow: 0.22, rim: 0.9, bloom: 0.5, body0: "#ffffff", body1: "#f1f1f4", chip: "rgba(255,255,255,0.95)", chipLine: "rgba(0,0,0,0.1)", chipText: "#27272a" };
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
    cities: GlobeHorizonCity[],
    opts: {
        tilt: number;
        startLongitude: number;
        reduced: boolean;
        layout: (w: number, h: number) => { r: number; x: number; y: number };
        inView: (x: number, y: number, w: number, h: number) => boolean;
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
        for (let i = 0; i < C.length; i++) {
            const f = facingCity(i);
            // Only cities on the visible part of the horizon
            if (f.z > 0.22 && opts.inView(f.x, f.y, W, H)) live.push(i);
        }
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
        const halo = 1.16;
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

        // Sunrise bloom on top of the horizon
        if (col.bloom > 0) {
            g.save();
            g.translate(cx, cy - R);
            g.scale(5, 1);
            const bl = g.createRadialGradient(0, 0, 0, 0, 0, 70);
            bl.addColorStop(0, rgba(col.beam, col.bloom * cfg.glow));
            bl.addColorStop(0.25, rgba(col.accent, col.bloom * 0.45 * cfg.glow));
            bl.addColorStop(1, rgba(col.accent, 0));
            g.fillStyle = bl;
            g.beginPath();
            g.arc(0, 0, 70, 0, Math.PI * 2);
            g.fill();
            g.restore();
        }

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
        yaw += dx;
        // Horizon: drag turns the globe sideways only
        vYaw = dx / dt;
        vPitch = 0;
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
            .filter((c) => c.z > 0.25 && opts.inView(facingCity(c.i).x, facingCity(c.i).y, W, H))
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

// Components

// A few fixed stars, as [left %, top %, size px]
const STARS: [number, number, number][] = [
    [8, 22, 1], [18, 64, 1], [27, 12, 1.2], [36, 41, 1], [71, 18, 1], [82, 46, 1.2], [91, 9, 1], [63, 6, 1],
    [4, 48, 1], [96, 70, 1], [13, 36, 1], [23, 80, 1], [44, 8, 1], [58, 30, 1.2], [77, 62, 1], [88, 28, 1],
];

export default function GlobeHorizon({
    status = defaultHorizonStatus,
    title = "Fast for every user,",
    titleMuted = "everywhere on Earth.",
    description = "Deploy once. Every request is answered by the region closest to the person who sent it, in milliseconds.",
    primaryAction = defaultHorizonPrimaryAction,
    secondaryAction = defaultHorizonSecondaryAction,
    dragHint = "Drag the globe",
    cities = defaultHorizonCities,
    accentColor = "#10b981",
    scrollX = true,
    width = 1280,
    height = 760,
    tilt = -14,
    startLongitude = -30,
    autoRotate = true,
    rotationSpeed = 4.5,
    direction = "right",
    draggable = true,
    showArcs = true,
    arcInterval = 560,
    maxArcs = 5,
    arcHeight = 0.55,
    showLabels = true,
    showMarkers = true,
    showGrid = true,
    showStars = true,
    dotSize = 1.3,
    glow = 1,
    theme = "auto",
    animateIn = true,
    paused = false,
    onArrive,
    className = "",
}: GlobeHorizonProps) {
    const uid = useId().replace(/:/g, "");
    const reduceMotion = useReducedMotion();
    const reduced = !!reduceMotion;
    const animate = animateIn && !reduced;

    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const engineRef = useRef<GlobeEngine | null>(null);
    const darkRef = useRef(false);
    const fontRef = useRef("500 11px ui-monospace, SFMono-Regular, Menlo, monospace");
    const accentRgb = useRef<Rgb>([16, 185, 129]);

    // Every frame reads the latest props from here, so changing a prop never restarts the globe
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

    // A stable key, so passing a new array with the same cities does not restart the globe
    const cityKey = cities.map((c) => `${c.code}:${c.lat}:${c.lon}`).join("|");
    const citiesRef = useRef(cities);
    citiesRef.current = cities;
    const onArriveRef = useRef(onArrive);
    onArriveRef.current = onArrive;

    // Accent color
    useEffect(() => {
        accentRgb.current = parseColor(accentColor, [16, 185, 129]);
        configRef.current = build();
        engineRef.current?.redraw();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [accentColor]);

    // Light and dark: follows the nearest `.dark` class unless `theme` forces one
    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const read = () => {
            const dark = theme === "dark" ? true : theme === "light" ? false : !!el.closest(".dark");
            darkRef.current = dark;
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

    // Start the engine; it restarts only when the cities, tilt, start or motion setting change
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        // The globe rises from just under the text, whatever height the text wraps to
        const horizonTop = () => {
            const c = contentRef.current;
            return c ? c.offsetTop + c.offsetHeight + 48 : 452;
        };
        const engine = createGlobeEngine(
            canvas,
            citiesRef.current,
            {
                tilt,
                startLongitude,
                reduced,
                layout: (w) => {
                    const r = Math.min(640, Math.max(360, w * 0.48));
                    return { r, x: w / 2, y: horizonTop() + r };
                },
                inView: (x, y, w, h) => y < h - 56 && y > horizonTop() + 24 && x > 40 && x < w - 40,
            },
            () => configRef.current ?? build(),
            (i, ms) => {
                const city = citiesRef.current[i];
                if (city) onArriveRef.current?.(city, ms);
            }
        );
        engineRef.current = engine;
        return () => {
            engine.destroy();
            engineRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cityKey, tilt, startLongitude, reduced]);

    // Repaint once when a visual prop changes while paused or still
    useEffect(() => {
        engineRef.current?.redraw();
    }, [showGrid, showMarkers, showLabels, dotSize, glow, paused]);

    // On narrow screens the hero keeps its width and scrolls sideways.
    // While it overflows, a horizontal swipe scrolls the row instead of turning the globe.
    const scrollRef = useRef<HTMLDivElement>(null);
    const [overflowing, setOverflowing] = useState(false);
    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        let centered = false;
        const check = () => {
            const over = scrollX && el.scrollWidth > el.clientWidth + 1;
            setOverflowing(over);
            // Start in the middle, where the headline is
            if (over && !centered) {
                el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
                centered = true;
            }
        };
        check();
        const ro = new ResizeObserver(check);
        ro.observe(el);
        return () => ro.disconnect();
    }, [width, scrollX]);

    const ease = [0.22, 1, 0.36, 1] as const;
    const item: Variants = {
        hidden: animate ? { opacity: 0, y: 12, filter: "blur(4px)" } : { opacity: 1 },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease } },
    };
    const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
    const words = title.split(" ").filter(Boolean);
    const mutedWords = titleMuted.split(" ").filter(Boolean);
    const names = cities.map((c) => c.name || c.code).join(", ");

    const accentStyle = { ["--gh-accent" as string]: accentColor } as CSSProperties;

    return (
        <div className={`bg-white dark:bg-[#050506] overflow-hidden transition-colors duration-300 ${className}`}>
            <style>{`
                @keyframes gh-ping-${uid} { 0% { transform: scale(1); opacity: .7 } 100% { transform: scale(2.8); opacity: 0 } }
                @keyframes gh-twinkle-${uid} { 0%, 100% { opacity: .25 } 50% { opacity: .9 } }
                @media (prefers-reduced-motion: reduce) { .gh-${uid} * { animation: none !important } }
            `}</style>

            <div ref={scrollRef} className={scrollX ? "w-full overflow-x-auto flex" : "w-full"}>
                <section
                    ref={sectionRef}
                    className={`gh-${uid} relative isolate overflow-hidden mx-auto ${scrollX ? "shrink-0" : "w-full"} bg-white text-neutral-950 dark:bg-[#050506] dark:text-zinc-100 transition-colors duration-300`}
                    style={{ ...accentStyle, ...(scrollX ? { width } : {}), minHeight: height }}
                >
                    {/* Stars (dark only) */}
                    {showStars && (
                        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 bottom-[40%] hidden dark:block">
                            {STARS.map(([x, y, s], i) => (
                                <span
                                    key={i}
                                    className="absolute rounded-full bg-white"
                                    style={{
                                        left: `${x}%`,
                                        top: `${y}%`,
                                        width: s,
                                        height: s,
                                        animation: `gh-twinkle-${uid} 5s ease-in-out ${-(i % 5)}s infinite`,
                                    }}
                                />
                            ))}
                        </div>
                    )}

                    {/* Soft light from the top */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-[-280px] h-[640px] w-[1100px] -ml-[550px] rounded-full"
                        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--gh-accent) 10%, transparent), transparent)" }}
                    />

                    {/* Globe */}
                    <motion.canvas
                        ref={canvasRef}
                        role="img"
                        aria-label={`Globe with requests travelling between ${names}.${draggable ? " Drag or use the arrow keys to turn it." : ""}`}
                        tabIndex={draggable ? 0 : -1}
                        className="absolute inset-0 z-0 block h-full w-full outline-none"
                        style={{ touchAction: overflowing ? "pan-x pan-y" : "pan-y" }}
                        initial={animate ? { opacity: 0, y: 60, filter: "blur(4px)" } : false}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 1.8, delay: 0.26, ease }}
                    />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[120px] bg-gradient-to-b from-transparent to-white dark:to-[#050506]" />

                    {/* Copy */}
                    <motion.div
                        ref={contentRef}
                        className="pointer-events-none relative z-[2] flex flex-col items-center px-6 pt-[76px] text-center"
                        variants={group}
                        initial="hidden"
                        animate="show"
                    >
                        {status && (
                            <motion.div variants={item} className="pointer-events-auto">
                                <HoverPrefetchLink
                                    href={status.href ?? "#"}
                                    className="group inline-flex h-8 items-center gap-2.5 rounded-full border border-black/10 bg-white/70 pl-3 pr-1.5 text-[13px] text-neutral-600 backdrop-blur-md transition-colors duration-300 hover:border-black/20 dark:border-white/[0.12] dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:border-white/25"
                                >
                                    <span className="relative h-[7px] w-[7px] shrink-0">
                                        <span className="absolute inset-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                                        <span className="absolute inset-0 rounded-full bg-emerald-600 dark:bg-emerald-400" style={{ animation: `gh-ping-${uid} 2.2s cubic-bezier(0,0,.2,1) infinite` }} />
                                    </span>
                                    <span>{status.label}</span>
                                    {status.actionLabel && (
                                        <span className="inline-flex h-[22px] items-center gap-1 rounded-full bg-black/5 px-2.5 text-xs font-medium text-neutral-950 dark:bg-white/[0.08] dark:text-zinc-100">
                                            {status.actionLabel}
                                            <Arrow className="h-[11px] w-[11px] transition-transform duration-300 group-hover:translate-x-0.5" />
                                        </span>
                                    )}
                                </HoverPrefetchLink>
                            </motion.div>
                        )}

                        <h1 className="mt-[26px] max-w-[19ch] text-[clamp(40px,5.6vw,66px)] font-semibold leading-[1.02] tracking-[-0.045em] [text-wrap:balance]">
                            <motion.span variants={group} className="inline">
                                {words.map((w, i) => (
                                    <motion.span key={`a${i}`} variants={item} className="inline-block">
                                        {w}
                                        {i < words.length - 1 ? "\u00a0" : ""}
                                    </motion.span>
                                ))}
                            </motion.span>{" "}
                            <br className="hidden sm:block" />
                            <motion.span variants={group} className="inline">
                                {mutedWords.map((w, i) => (
                                    <motion.span key={`b${i}`} variants={item} className="inline-block text-neutral-400 dark:text-zinc-500">
                                        {w}
                                        {i < mutedWords.length - 1 ? "\u00a0" : ""}
                                    </motion.span>
                                ))}
                            </motion.span>
                        </h1>

                        {description && (
                            <motion.p variants={item} className="mt-5 max-w-[31rem] text-[17px] leading-relaxed text-neutral-600 dark:text-zinc-400 [text-wrap:pretty]">
                                {description}
                            </motion.p>
                        )}

                        {(primaryAction || secondaryAction) && (
                            <motion.div variants={item} className="pointer-events-auto mt-[30px] flex flex-wrap justify-center gap-2.5">
                                {primaryAction && (
                                    <HoverPrefetchLink
                                        href={primaryAction.href}
                                        className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-xl bg-neutral-950 pl-5 pr-[18px] text-[14.5px] font-semibold text-white [transition-property:translate,transform,background-color,color,border-color] duration-300 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--gh-accent)] dark:bg-zinc-100 dark:text-neutral-950"
                                        style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35), 0 10px 30px -10px color-mix(in srgb, var(--gh-accent) 45%, transparent)" }}
                                    >
                                        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.5)_50%,transparent_65%)] transition-transform duration-700 group-hover:translate-x-[120%]" />
                                        {primaryAction.label}
                                        <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-[3px]" />
                                    </HoverPrefetchLink>
                                )}
                                {secondaryAction && (
                                    <HoverPrefetchLink
                                        href={secondaryAction.href}
                                        className="inline-flex h-11 items-center gap-2 rounded-xl border border-black/10 bg-white/70 px-[18px] text-[14.5px] font-medium text-neutral-950 backdrop-blur-md [transition-property:translate,transform,background-color,color,border-color] duration-300 hover:-translate-y-px hover:border-black/20 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--gh-accent)] dark:border-white/[0.12] dark:bg-white/[0.03] dark:text-zinc-100 dark:hover:border-white/25 dark:hover:bg-white/[0.06]"
                                    >
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                                            <circle cx="12" cy="12" r="9" />
                                            <path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z" />
                                        </svg>
                                        {secondaryAction.label}
                                    </HoverPrefetchLink>
                                )}
                            </motion.div>
                        )}
                    </motion.div>

                    {/* Drag hint */}
                    {draggable && dragHint && (
                        <motion.div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-[22px] z-[2] flex justify-center"
                            initial={animate ? { opacity: 0, filter: "blur(4px)" } : false}
                            animate={{ opacity: 1, filter: "blur(0px)" }}
                            transition={{ duration: 1, delay: 0.9, ease }}
                        >
                            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] tracking-[0.02em] text-neutral-400 dark:text-zinc-500">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M8 12h8M5 9l-3 3 3 3M19 9l3 3-3 3" />
                                </svg>
                                {dragHint}
                            </span>
                        </motion.div>
                    )}
                </section>
            </div>
        </div>
    );
}

function Arrow({ className = "" }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    );
}