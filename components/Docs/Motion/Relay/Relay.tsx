"use client";

import {
    CSSProperties,
    ReactNode,
    useEffect,
    useId,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const Icon = ({ d, className = "w-4 h-4" }: { d: string; className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
    >
        <path d={d} />
    </svg>
);

const icons = {
    satellite: "M7 7l3-3 4 4-3 3z M13 13l3-3 4 4-3 3z M10 10l4 4 M3 21c0-3 2-5 5-5 M3 17a4 4 0 0 1 4-4",
    radar: "M12 3a9 9 0 1 0 9 9 M12 7a5 5 0 1 0 5 5 M12 12l7-7",
    waves: "M2 13c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2 M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2 M12 3v6",
    balloon: "M12 3a6 6 0 0 0-6 6c0 4 6 9 6 9s6-5 6-9a6 6 0 0 0-6-6z M12 18v3",
    thermometer: "M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z",
    plane: "M22 2L11 13 M22 2l-7 20-4-9-9-4z",
    history: "M3 12a9 9 0 1 0 3-6.7L3 8 M3 3v5h5 M12 7v5l3 2",
    cloud: "M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z",
    sparkle: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z",
};

// Types and default data
export interface RelayInput {
    id: string;
    label: string;
    icon?: ReactNode;
}

export interface RelayOutput {
    id: string;
    value: string; // e.g. "2.4B+", "15 min", "$120K" — the number part counts up
    label: string;
}

export interface RelayHub {
    icon?: ReactNode;
    badge?: string; // pill above the hub
    badgeIcon?: ReactNode;
}

export const defaultHub: RelayHub = {
    icon: <Icon d={icons.cloud} className="w-11 h-11" />,
    badge: "Live Forecast Engine",
    badgeIcon: <Icon d={icons.sparkle} />,
};

export const defaultInputs: RelayInput[] = [
    { id: "satellites", label: "Weather Satellites", icon: <Icon d={icons.satellite} /> },
    { id: "radar", label: "Radar Stations", icon: <Icon d={icons.radar} /> },
    { id: "buoys", label: "Ocean Buoys", icon: <Icon d={icons.waves} /> },
    { id: "balloons", label: "Weather Balloons", icon: <Icon d={icons.balloon} /> },
    { id: "sensors", label: "Ground Sensors", icon: <Icon d={icons.thermometer} /> },
    { id: "aircraft", label: "Aircraft Reports", icon: <Icon d={icons.plane} /> },
    { id: "history", label: "Historical Records", icon: <Icon d={icons.history} /> },
];

export const defaultOutputs: RelayOutput[] = [
    { id: "points", value: "2.4B+", label: "Data points a day" },
    { id: "stations", value: "180K+", label: "Live stations" },
    { id: "interval", value: "15 min", label: "Forecast refresh" },
    { id: "grid", value: "1 km", label: "Grid resolution" },
];

export const defaultStatusMessages = [
    "Reading satellite passes",
    "Merging radar sweeps",
    "Checking ocean temperatures",
    "Updating the forecast",
];


// helper function
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const cubicLength = (p0: number[], p1: number[], p2: number[], p3: number[]) => {
    let len = 0;
    let prev = p0;
    for (let i = 1; i <= 48; i++) {
        const t = i / 48;
        const mt = 1 - t;
        const pt = [0, 1].map(
            (k) => mt ** 3 * p0[k] + 3 * mt ** 2 * t * p1[k] + 3 * mt * t ** 2 * p2[k] + t ** 3 * p3[k]
        );
        len += Math.hypot(pt[0] - prev[0], pt[1] - prev[1]);
        prev = pt;
    }
    return len;
};

// Horizontal connector from (x0, y0) to (x1, y1).
// The bend (where the line changes height) happens between bx0 and bx1;
// everything outside that range is a straight line.
const buildPath = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    bx0: number,
    bx1: number,
    type: "elbow" | "smooth",
    curve: number
) => {
    const dy = y1 - y0;
    if (Math.abs(dy) < 0.5) return { d: `M ${x0} ${y0} L ${x1} ${y1}`, length: Math.abs(x1 - x0) };

    const bend = Math.max(0, bx1 - bx0);
    const leadIn = Math.max(0, bx0 - x0);
    const leadOut = Math.max(0, x1 - bx1);

    if (type === "smooth") {
        const k = bend * (0.2 + 0.6 * curve);
        return {
            d: `M ${x0} ${y0} L ${bx0} ${y0} C ${bx0 + k} ${y0}, ${bx1 - k} ${y1}, ${bx1} ${y1} L ${x1} ${y1}`,
            length: leadIn + cubicLength([bx0, y0], [bx0 + k, y0], [bx1 - k, y1], [bx1, y1]) + leadOut,
        };
    }

    const s = Math.sign(dy);
    const tx = (bx0 + bx1) / 2;
    const r = Math.max(0, curve * Math.min(Math.abs(dy) / 2, bend / 2));
    const d = [
        `M ${x0} ${y0}`,
        `L ${tx - r} ${y0}`,
        `Q ${tx} ${y0} ${tx} ${y0 + s * r}`,
        `L ${tx} ${y1 - s * r}`,
        `Q ${tx} ${y1} ${tx + r} ${y1}`,
        `L ${x1} ${y1}`,
    ].join(" ");
    const length = tx - r - x0 + (Math.abs(dy) - 2 * r) + (x1 - tx - r) + 2 * r * 1.1478;
    return { d, length };
};

function CountUp({ value, run, delay = 0 }: { value: string; run: boolean; delay?: number }) {
    const match = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
    const [display, setDisplay] = useState(run && match ? `${match[1]}0${match[3]}` : value);

    useEffect(() => {
        if (!run || !match) {
            setDisplay(value);
            return;
        }
        const [, prefix, num, suffix] = match;
        const target = parseFloat(num.replace(/,/g, ""));
        const decimals = (num.split(".")[1] || "").length;
        let raf = 0;
        let start = 0;
        const timeout = setTimeout(() => {
            const tick = (t: number) => {
                if (!start) start = t;
                const p = Math.min(1, (t - start) / 1400);
                const eased = 1 - Math.pow(1 - p, 3);
                setDisplay(`${prefix}${(target * eased).toFixed(decimals)}${suffix}`);
                if (p < 1) raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
        }, delay * 1000);
        return () => {
            clearTimeout(timeout);
            cancelAnimationFrame(raf);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value, run, delay]);

    return <>{display}</>;
}

type Hovered = { side: "in" | "out"; index: number } | { side: "hub" } | null;

export interface RelayProps {
    inputs?: RelayInput[];
    outputs?: RelayOutput[];
    hub?: RelayHub;
    statusMessages?: string[];
    statusInterval?: number;
    accentColor?: string;

    // Layout
    leftCurveLength?: number;
    leftCurveBend?: number;
    leftCurveStraight?: number;
    rightCurveLength?: number;
    rightCurveBend?: number;
    rightCurveStraight?: number;
    inputWidth?: number;
    inputHeight?: number;
    inputGap?: number;
    outputWidth?: number;
    outputHeight?: number;
    outputGap?: number;
    hubSize?: number;
    hubGap?: number;

    // Curves
    curveType?: "elbow" | "smooth";
    curve?: number;
    curveWidth?: number;
    curveColor?: string;
    curveStyle?: "solid" | "dashed" | "dotted";
    dashLength?: number;
    dashGap?: number;
    curveFlow?: boolean;

    // Particles
    showParticles?: boolean;
    inputParticleColor?: string;
    outputParticleColor?: string;
    particleSpeed?: number;
    particleLength?: number;
    particleWeight?: number;
    particleRadius?: number;
    particleCount?: number;
    particleStagger?: number;
    particleDirection?: "forward" | "reverse";
    particleGlow?: boolean;
    particleTrail?: boolean;
    uniformVelocity?: boolean;

    // Behaviour
    showEndpoints?: boolean;
    highlightOnHover?: boolean;
    hubPulse?: boolean;
    countUp?: boolean;
    animateIn?: boolean;
    paused?: boolean;
    onInputClick?: (input: RelayInput) => void;
    onOutputClick?: (output: RelayOutput) => void;
}

export default function Relay({
    inputs = defaultInputs,
    outputs = defaultOutputs,
    hub = defaultHub,
    statusMessages = defaultStatusMessages,
    statusInterval = 2.4,
    accentColor = "#0ea5e9",

    leftCurveLength = 220,
    leftCurveBend,
    leftCurveStraight,
    rightCurveLength = 220,
    rightCurveBend,
    rightCurveStraight,
    inputWidth = 240,
    inputHeight = 44,
    inputGap = 12,
    outputWidth = 220,
    outputHeight = 112,
    outputGap = 16,
    hubSize = 112,
    hubGap = 10,

    curveType = "elbow",
    curve = 0.7,
    curveWidth = 1.25,
    curveColor = "",
    curveStyle = "dashed",
    dashLength = 5,
    dashGap = 5,
    curveFlow = true,

    showParticles = true,
    inputParticleColor = "",
    outputParticleColor = "",
    particleSpeed = 2.6,
    particleLength = 14,
    particleWeight = 2.5,
    particleRadius = 1.25,
    particleCount = 1,
    particleStagger = 0.25,
    particleDirection = "forward",
    particleGlow = true,
    particleTrail = true,
    uniformVelocity = true,

    showEndpoints = true,
    highlightOnHover = true,
    hubPulse = true,
    countUp = true,
    animateIn = true,
    paused = false,
    onInputClick,
    onOutputClick,
}: RelayProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const svgRef = useRef<SVGSVGElement>(null);
    const inputRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const reduceMotion = useReducedMotion();
    const [hovered, setHovered] = useState<Hovered>(null);
    const [pillWidths, setPillWidths] = useState<number[]>([]);
    const [statusIndex, setStatusIndex] = useState(0);

    const intro = animateIn && !reduceMotion;
    const baseDelay = intro ? 1 : 0;
    const forward = particleDirection === "forward";
    const inColor = inputParticleColor || accentColor;
    const outColor = outputParticleColor || accentColor;

    const inColH = inputs.length * inputHeight + Math.max(0, inputs.length - 1) * inputGap;
    const outColH = outputs.length * outputHeight + Math.max(0, outputs.length - 1) * outputGap;
    const H = Math.max(inColH, outColH, hubSize + 200);
    const hubEdge = hubSize / 2 + 10; // 10px = dashed ring offset

    const lBend = Math.max(0, leftCurveBend ?? leftCurveLength / 2);
    const lStraight = Math.max(0, leftCurveStraight ?? leftCurveLength / 2);
    const rBend = Math.max(0, rightCurveBend ?? rightCurveLength / 2);
    const rStraight = Math.max(0, rightCurveStraight ?? rightCurveLength / 2);

    // Width is built from the parts, so these lengths push the columns in or out
    const leftBendStart = inputWidth;
    const leftBendEnd = leftBendStart + lBend;
    const leftEnd = leftBendEnd + lStraight;
    const hubCX = leftEnd + hubGap + hubEdge;
    const rightStart = hubCX + hubEdge + hubGap;
    const rightBendStart = rightStart + rStraight;
    const rightX = rightBendStart + rBend;
    const W = rightX + outputWidth;
    const hubCY = H / 2;

    const inY = (i: number) => (H - inColH) / 2 + i * (inputHeight + inputGap) + inputHeight / 2;
    const outY = (i: number) => (H - outColH) / 2 + i * (outputHeight + outputGap) + outputHeight / 2;

    // Measure pill widths so every curve starts exactly at its pill's edge
    useIsoLayoutEffect(() => {
        const measure = () =>
            setPillWidths(inputRefs.current.slice(0, inputs.length).map((el) => el?.offsetWidth ?? inputWidth));
        measure();
        const ro = new ResizeObserver(measure);
        inputRefs.current.forEach((el) => el && ro.observe(el));
        return () => ro.disconnect();
    }, [inputs, inputWidth]);

    const c = clamp(curve, 0, 1);

    const inPaths = useMemo(
        () =>
            inputs.map((_, i) => {
                const x0 = Math.min(pillWidths[i] ?? inputWidth, inputWidth);
                return { x0, y0: inY(i), ...buildPath(x0, inY(i), leftEnd, hubCY, leftBendStart, leftBendEnd, curveType, c) };
            }),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [inputs, pillWidths, inputWidth, leftEnd, hubCY, leftBendStart, leftBendEnd, curveType, c, H, inputHeight, inputGap]
    );

    const outPaths = useMemo(
        () =>
            outputs.map((_, i) => ({
                x1: rightX,
                y1: outY(i),
                ...buildPath(rightStart, hubCY, rightX, outY(i), rightBendStart, rightX, curveType, c),
            })),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [outputs, rightStart, hubCY, rightX, rightBendStart, curveType, c, H, outputHeight, outputGap]
    );

    const maxLength = Math.max(...inPaths.map((p) => p.length), ...outPaths.map((p) => p.length), 1);
    const durFor = (len: number) => (uniformVelocity ? (particleSpeed * len) / maxLength : particleSpeed);

    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;
        if (paused) svg.pauseAnimations();
        else svg.unpauseAnimations();
    }, [paused]);

    useEffect(() => {
        if (paused || reduceMotion || statusMessages.length < 2) return;
        const id = setInterval(() => setStatusIndex((i) => (i + 1) % statusMessages.length), statusInterval * 1000);
        return () => clearInterval(id);
    }, [paused, reduceMotion, statusMessages.length, statusInterval]);

    const isActive = (side: "in" | "out", index: number) =>
        highlightOnHover &&
        hovered !== null &&
        (hovered.side === "hub" || (hovered.side === side && hovered.index === index));
    const isDimmed = (side: "in" | "out", index: number) =>
        highlightOnHover && hovered !== null && hovered.side !== "hub" && !isActive(side, index);

    const dashArray =
        curveStyle === "dotted" ? `0 ${dashGap}` : curveStyle === "dashed" ? `${dashLength} ${dashGap}` : undefined;
    const dashPeriod = curveStyle === "dotted" ? dashGap : dashLength + dashGap;
    const flowStyle: CSSProperties =
        curveFlow && dashArray && !reduceMotion
            ? {
                animation: `relay-flow-${uid} ${particleSpeed * 2}s linear infinite`,
                animationPlayState: paused ? "paused" : "running",
            }
            : {};

    const renderCurve = (key: string, d: string, active: boolean, color: string) => (
        <g key={key}>
            <path
                d={d}
                strokeWidth={curveWidth}
                strokeDasharray={dashArray}
                strokeLinecap={curveStyle === "dotted" ? "round" : "butt"}
                className={curveColor ? "" : "stroke-neutral-300 dark:stroke-neutral-700 transition-colors duration-300"}
                style={{
                    ...(curveColor ? { stroke: curveColor } : {}),
                    ...flowStyle,
                    opacity: active ? 0 : 1,
                    transition: "opacity 400ms ease",
                }}
            />
            {/* Solid route that draws itself over the dashed one on hover */}
            {highlightOnHover && (
                <path
                    d={d}
                    pathLength={1}
                    strokeWidth={curveWidth + 0.5}
                    stroke={color}
                    strokeLinecap="round"
                    strokeDasharray="1 1"
                    style={{
                        strokeDashoffset: active ? 0 : 1,
                        transition: "stroke-dashoffset 600ms cubic-bezier(0.65, 0, 0.35, 1)",
                    }}
                />
            )}
        </g>
    );

    /* Every particle shares one cycle (`period`). The first side launches at 0,
       the second side launches the moment the first particle reaches the hub,
       so the relay stays in sync on every loop regardless of curve lengths. */
    const inDurs = inPaths.map((p) => durFor(p.length));
    const outDurs = outPaths.map((p) => durFor(p.length));
    const firstDurs = forward ? inDurs : outDurs;
    const secondDurs = forward ? outDurs : inDurs;
    const handoff = firstDurs.length ? Math.min(...firstDurs.map((d, i) => i * particleStagger + d)) : 0;
    const firstEnd = Math.max(0, ...firstDurs.map((d, i) => i * particleStagger + d));
    const secondEnd = Math.max(0, ...secondDurs.map((d, i) => i * particleStagger + d));
    const period = Math.max(firstEnd, secondEnd, 0.1);
    const inOffset = forward ? 0 : handoff;
    const outOffset = forward ? handoff : 0;

    const renderParticles = (key: string, d: string, dur: number, offset: number, gradient: string, color: string, dim: boolean) => {
        const n = Math.max(1, particleCount);
        const f = Math.min(1, dur / period); // share of the cycle spent travelling
        const fmt = (v: number) => v.toFixed(4);
        return (
            <g
                key={key}
                filter={particleGlow ? `url(#${uid}-glow)` : undefined}
                style={{ opacity: dim ? 0.2 : 1, transition: "opacity 300ms ease" }}
            >
                {Array.from({ length: n }).map((_, k) => {
                    const begin = `${baseDelay + offset + (k * period) / n}s`;
                    return (
                        <rect
                            key={k}
                            width={particleLength}
                            height={particleWeight}
                            rx={particleRadius}
                            x={-particleLength / 2}
                            y={-particleWeight / 2}
                            fill={particleTrail ? `url(#${gradient})` : color}
                            opacity={0}
                        >
                            <animateMotion
                                dur={`${period}s`}
                                begin={begin}
                                repeatCount="indefinite"
                                path={d}
                                rotate={forward ? "auto" : "auto-reverse"}
                                keyPoints={forward ? "0;1;1" : "1;0;0"}
                                keyTimes={`0;${fmt(f)};1`}
                                calcMode="linear"
                            />
                            <animate
                                attributeName="opacity"
                                values="0;1;1;0;0"
                                keyTimes={`0;${fmt(f * 0.08)};${fmt(f * 0.9)};${fmt(f)};1`}
                                dur={`${period}s`}
                                begin={begin}
                                repeatCount="indefinite"
                            />
                        </rect>
                    );
                })}
            </g>
        );
    };

    const ringSize = hubSize + 20;

    return (
        <div className="bg-white dark:bg-[#050505] flex items-center justify-center p-6 overflow-hidden transition-colors duration-300">
            <style>{`
                @keyframes relay-flow-${uid} { to { stroke-dashoffset: ${forward ? -dashPeriod * 4 : dashPeriod * 4}; } }
                @keyframes relay-march-${uid} { to { stroke-dashoffset: -24; } }
                @keyframes relay-pulse-${uid} {
                    0% { transform: scale(1); opacity: 0.45; }
                    100% { transform: scale(1.55); opacity: 0; }
                }
                @keyframes relay-dot-${uid} { 0%, 80%, 100% { opacity: 0.2; } 40% { opacity: 1; } }
            `}</style>

            <div className="w-full overflow-x-auto flex">
                <div className="relative shrink-0 mx-auto my-4" style={{ width: W, height: H }}>
                    {/* Connectors + particles */}
                    <svg
                        ref={svgRef}
                        width={W}
                        height={H}
                        viewBox={`0 0 ${W} ${H}`}
                        fill="none"
                        className="absolute inset-0 overflow-visible pointer-events-none"
                        aria-hidden="true"
                    >
                        <defs>
                            <clipPath id={`${uid}-reveal`}>
                                <motion.rect
                                    y={-20}
                                    height={H + 40}
                                    initial={intro ? { x: hubCX, width: 0 } : false}
                                    animate={{ x: -20, width: W + 40 }}
                                    transition={{ duration: 0.7, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
                                />
                            </clipPath>
                            <filter id={`${uid}-glow`} x="-50%" y="-200%" width="200%" height="500%">
                                <feGaussianBlur stdDeviation="2" result="blur" />
                                <feMerge>
                                    <feMergeNode in="blur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                            <linearGradient id={`${uid}-trail-in`} x1="0" x2="1" y1="0" y2="0">
                                <stop offset="0" stopColor={inColor} stopOpacity="0" />
                                <stop offset="0.6" stopColor={inColor} stopOpacity="0.7" />
                                <stop offset="1" stopColor={inColor} stopOpacity="1" />
                            </linearGradient>
                            <linearGradient id={`${uid}-trail-out`} x1="0" x2="1" y1="0" y2="0">
                                <stop offset="0" stopColor={outColor} stopOpacity="0" />
                                <stop offset="0.6" stopColor={outColor} stopOpacity="0.7" />
                                <stop offset="1" stopColor={outColor} stopOpacity="1" />
                            </linearGradient>
                        </defs>

                        <g clipPath={`url(#${uid}-reveal)`}>
                            {inPaths.map((p, i) => renderCurve(`in-${inputs[i].id}`, p.d, isActive("in", i), inColor))}
                            {outPaths.map((p, i) => renderCurve(`out-${outputs[i].id}`, p.d, isActive("out", i), outColor))}

                            {showEndpoints && (
                                <>
                                    {inPaths.map((p, i) => (
                                        <circle key={`ein-${inputs[i].id}`} cx={p.x0 + 4} cy={p.y0} r={3} fill={inColor} />
                                    ))}
                                    {outPaths.map((p, i) => (
                                        <circle key={`eout-${outputs[i].id}`} cx={p.x1 - 4} cy={p.y1} r={3} fill={outColor} />
                                    ))}
                                    <circle cx={leftEnd} cy={hubCY} r={3} fill={inColor} />
                                    <circle cx={rightStart} cy={hubCY} r={3} fill={outColor} />
                                </>
                            )}

                            {showParticles && !reduceMotion && (
                                <>
                                    {inPaths.map((p, i) =>
                                        renderParticles(
                                            `pin-${inputs[i].id}`,
                                            p.d,
                                            durFor(p.length),
                                            inOffset + i * particleStagger,
                                            `${uid}-trail-in`,
                                            inColor,
                                            isDimmed("in", i)
                                        )
                                    )}
                                    {outPaths.map((p, i) =>
                                        renderParticles(
                                            `pout-${outputs[i].id}`,
                                            p.d,
                                            durFor(p.length),
                                            outOffset + i * particleStagger,
                                            `${uid}-trail-out`,
                                            outColor,
                                            isDimmed("out", i)
                                        )
                                    )}
                                </>
                            )}
                        </g>
                    </svg>

                    {/* Inputs */}
                    {inputs.map((input, i) => (
                        <motion.div
                            key={input.id}
                            className="absolute left-0 flex items-center"
                            style={{ top: inY(i) - inputHeight / 2, height: inputHeight, maxWidth: inputWidth }}
                            initial={intro ? { opacity: 0, x: -12 } : false}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.45, delay: intro ? 0.15 + i * 0.05 : 0, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <button
                                ref={(el) => {
                                    inputRefs.current[i] = el;
                                }}
                                type="button"
                                onClick={() => onInputClick?.(input)}
                                onMouseEnter={() => setHovered({ side: "in", index: i })}
                                onMouseLeave={() => setHovered(null)}
                                onFocus={() => setHovered({ side: "in", index: i })}
                                onBlur={() => setHovered(null)}
                                className="flex h-full max-w-full items-center gap-2.5 rounded-full border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-950 pl-3 pr-4 text-sm font-medium text-neutral-800 dark:text-neutral-200 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2"
                                style={
                                    {
                                        borderColor: isActive("in", i) ? inColor : undefined,
                                        "--tw-ring-color": inColor,
                                    } as CSSProperties
                                }
                            >
                                <span
                                    className="shrink-0 text-neutral-500 dark:text-neutral-400 transition-colors duration-300"
                                    style={{ color: isActive("in", i) ? inColor : undefined }}
                                >
                                    {input.icon}
                                </span>
                                <span className="truncate">{input.label}</span>
                            </button>
                        </motion.div>
                    ))}
                    {/* Hub badge */}
                    {hub.badge && (
                        <motion.div
                            className="absolute flex justify-center"
                            style={{ left: hubCX - 150, width: 300, top: hubCY - ringSize / 2 - 64 }}
                            initial={intro ? { opacity: 0, y: 6 } : false}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: intro ? 0.1 : 0 }}
                        >
                            <span className="inline-flex items-center gap-2 rounded-full bg-neutral-900 dark:bg-white px-4 py-2 text-sm font-medium text-white dark:text-neutral-900">
                                {hub.badgeIcon}
                                {hub.badge}
                            </span>
                        </motion.div>
                    )}

                    {/* Hub */}
                    <motion.div
                        className="absolute"
                        style={{ left: hubCX - ringSize / 2, top: hubCY - ringSize / 2, width: ringSize, height: ringSize }}
                        initial={intro ? { opacity: 0, scale: 0.85 } : false}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        onMouseEnter={() => setHovered({ side: "hub" })}
                        onMouseLeave={() => setHovered(null)}
                    >
                        {/* Soft glow */}
                        <div
                            className="absolute inset-0 rounded-full blur-3xl opacity-25 dark:opacity-35"
                            style={{ background: accentColor, transform: "scale(1.6)" }}
                        />

                        {/* Pulse */}
                        {hubPulse && !reduceMotion && (
                            <div
                                className="absolute inset-[10px] rounded-[30%] border"
                                style={{
                                    borderColor: accentColor,
                                    animation: `relay-pulse-${uid} 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite`,
                                    animationPlayState: paused ? "paused" : "running",
                                }}
                            />
                        )}

                        {/* Marching dashed ring */}
                        <svg className="absolute inset-0 overflow-visible" width={ringSize} height={ringSize} aria-hidden="true">
                            <rect
                                x={1}
                                y={1}
                                width={ringSize - 2}
                                height={ringSize - 2}
                                rx={ringSize * 0.3}
                                fill="none"
                                stroke={accentColor}
                                strokeWidth={1.5}
                                strokeDasharray="4 4"
                                style={
                                    reduceMotion
                                        ? {}
                                        : {
                                            animation: `relay-march-${uid} 1.2s linear infinite`,
                                            animationPlayState: paused ? "paused" : "running",
                                        }
                                }
                            />
                        </svg>

                        {/* Core */}
                        <div
                            className="absolute inset-[10px] flex items-center justify-center rounded-[30%] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                            style={{ background: accentColor }}
                        >
                            {hub.icon}
                        </div>
                    </motion.div>

                    {/* Status line */}
                    {statusMessages.length > 0 && (
                        <div
                            className="absolute flex justify-center text-[15px] font-medium text-neutral-700 dark:text-neutral-300"
                            style={{ left: hubCX - 160, width: 320, top: hubCY + ringSize / 2 + 22 }}
                            aria-live="polite"
                        >
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={statusIndex}
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -4 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    {statusMessages[statusIndex % statusMessages.length]}
                                </motion.span>
                            </AnimatePresence>
                            <span className="ml-0.5" aria-hidden="true">
                                {[0, 1, 2].map((d) => (
                                    <span
                                        key={d}
                                        style={{
                                            animation: reduceMotion ? undefined : `relay-dot-${uid} 1.2s ${d * 0.15}s infinite`,
                                        }}
                                    >
                                        .
                                    </span>
                                ))}
                            </span>
                        </div>
                    )}

                    {/* Outputs */}
                    {outputs.map((output, i) => (
                        <motion.button
                            key={output.id}
                            type="button"
                            onClick={() => onOutputClick?.(output)}
                            onMouseEnter={() => setHovered({ side: "out", index: i })}
                            onMouseLeave={() => setHovered(null)}
                            onFocus={() => setHovered({ side: "out", index: i })}
                            onBlur={() => setHovered(null)}
                            className="absolute flex flex-col overflow-hidden rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-950 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2"
                            style={
                                {
                                    left: rightX,
                                    top: outY(i) - outputHeight / 2,
                                    width: outputWidth,
                                    height: outputHeight,
                                    borderColor: isActive("out", i) ? outColor : undefined,
                                    "--tw-ring-color": outColor,
                                } as CSSProperties
                            }
                            initial={intro ? { opacity: 0, x: 12 } : false}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.45, delay: intro ? 0.6 + i * 0.07 : 0, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <span className="flex flex-1 items-center justify-center px-3 text-[40px] font-medium leading-none tracking-tight tabular-nums text-neutral-900 dark:text-white">
                                <CountUp value={output.value} run={countUp && !reduceMotion} delay={intro ? 0.7 + i * 0.07 : 0} />
                            </span>
                            <span className="w-full bg-neutral-100 dark:bg-white/[0.05] py-2 text-center text-xs font-medium text-neutral-600 dark:text-neutral-400">
                                {output.label}
                            </span>
                        </motion.button>
                    ))}
                </div>
            </div>
        </div>
    );
}