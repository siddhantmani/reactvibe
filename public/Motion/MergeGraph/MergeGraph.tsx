"use client";

import { CSSProperties, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface GraphCommit {
    id: string;
    message: string;
    hash?: string;
    at: number; // 0–100, position along the main line
}

export interface GraphBranch {
    id: string;
    name: string;
    from: number; // 0–100, where it forks off main
    to?: number; // 0–100, where it merges back (leave out for a branch that stays open)
    side?: "up" | "down"; // default: alternates up / down
    color?: string;
    commits?: GraphCommit[];
    mergeMessage?: string; // label of the merge commit on main
    mergeHash?: string;
}

export interface GraphMain {
    name: string;
    commits: GraphCommit[];
}

export interface GraphDeploy {
    title: string;
    subtitle?: string;
}

export const defaultMain: GraphMain = {
    name: "main",
    commits: [
        { id: "init", message: "init", hash: "a1f3e90", at: 2 },
        { id: "copy", message: "pricing copy", hash: "7c2d1b4", at: 32 },
    ],
};

export const defaultBranches: GraphBranch[] = [
    {
        id: "auth",
        name: "feature/auth",
        from: 9,
        to: 60,
        color: "#a78bfa",
        mergeMessage: "merge auth",
        mergeHash: "merge #128",
        commits: [
            { id: "oauth", message: "add oauth", hash: "3e8a0c2", at: 30 },
            { id: "tokens", message: "session tokens", hash: "b91f7d6", at: 44 },
        ],
    },
    {
        id: "cache",
        name: "fix/cache",
        from: 44,
        to: 84,
        color: "#fbbf24",
        mergeMessage: "merge cache",
        mergeHash: "merge #131",
        commits: [{ id: "evict", message: "evict stale keys", hash: "5d04ae8", at: 64 }],
    },
];

export const defaultDeploy: GraphDeploy = { title: "Deployed", subtitle: "v2.4.0 · prod" };

const cubicLength = (p0: number[], p1: number[], p2: number[], p3: number[]) => {
    let len = 0;
    let prev = p0;
    for (let i = 1; i <= 40; i++) {
        const t = i / 40;
        const mt = 1 - t;
        const pt = [0, 1].map(
            (k) => mt ** 3 * p0[k] + 3 * mt ** 2 * t * p1[k] + 3 * mt * t ** 2 * p2[k] + t ** 3 * p3[k]
        );
        len += Math.hypot(pt[0] - prev[0], pt[1] - prev[1]);
        prev = pt;
    }
    return len;
};

export interface MergeGraphProps {
    main?: GraphMain;
    branches?: GraphBranch[];
    deploy?: GraphDeploy | null;
    accentColor?: string;

    // Layout
    width?: number;
    laneGap?: number;
    curveWidth?: number;

    // Lines
    lineWidth?: number;
    lineStyle?: "solid" | "dashed" | "dotted";
    mainLineColor?: string;
    branchLineOpacity?: number;

    // Commits
    nodeSize?: number;
    mergeNodeSize?: number;
    lightCommits?: boolean;

    // Particles
    showParticles?: boolean;
    particleSpeed?: number;
    particleCount?: number;
    branchParticleCount?: number;
    particleStagger?: number;
    particleLength?: number;
    particleWeight?: number;
    particleGlow?: boolean;
    uniformVelocity?: boolean;

    // Labels
    showLabels?: boolean;
    showHashes?: boolean;
    showBranchTags?: boolean;

    // Behaviour
    highlightOnHover?: boolean;
    animateIn?: boolean;
    responsive?: boolean;
    paused?: boolean;
    onCommitClick?: (commit: GraphCommit, branchId: string) => void;
}

type PathInfo = { id: string; d: string; length: number; dur: number; color: string; count: number; offset: number };
type NodeInfo = {
    key: string;
    x: number;
    y: number;
    size: number;
    color: string;
    branchId: string;
    commit: GraphCommit;
    labelSide: "above" | "below";
    hits: { path: string; dist: number }[];
};

export default function MergeGraph({
    main = defaultMain,
    branches = defaultBranches,
    deploy = defaultDeploy,
    accentColor = "#10b981",

    width = 1200,
    laneGap = 160,
    curveWidth = 110,

    lineWidth = 1.5,
    lineStyle = "solid",
    mainLineColor = "",
    branchLineOpacity = 0.4,

    nodeSize = 12,
    mergeNodeSize = 16,
    lightCommits = true,

    showParticles = true,
    particleSpeed = 4.2,
    particleCount = 2,
    branchParticleCount = 1,
    particleStagger = 0.6,
    particleLength = 16,
    particleWeight = 3,
    particleGlow = true,
    uniformVelocity = true,

    showLabels = true,
    showHashes = true,
    showBranchTags = true,

    highlightOnHover = true,
    animateIn = true,
    responsive = true,
    paused = false,
    onCommitClick,
}: MergeGraphProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const wrapRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
    const deployRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);
    const [hovered, setHovered] = useState<string | null>(null);

    const intro = animateIn && !reduceMotion;
    const W = width;
    const deployWidth = deploy ? 176 : 0;
    const lineStart = 120;
    const lineEnd = W - deployWidth - (deploy ? 44 : 60);
    const xAt = (p: number) => lineStart + (Math.min(100, Math.max(0, p)) / 100) * (lineEnd - lineStart);

    // lanes: stack overlapping branches, alternate sides 
    const layout = useMemo(() => {
        const taken: Record<"up" | "down", { from: number; to: number; level: number }[]> = { up: [], down: [] };
        const placed = branches.map((b, i) => {
            const side = b.side ?? (i % 2 === 0 ? "up" : "down");
            const to = b.to ?? 100;
            let level = 1;
            while (taken[side].some((o) => o.level === level && b.from < o.to && to > o.from)) level++;
            taken[side].push({ from: b.from, to, level });
            return { branch: b, side, level };
        });
        const up = Math.max(0, ...placed.filter((p) => p.side === "up").map((p) => p.level));
        const down = Math.max(0, ...placed.filter((p) => p.side === "down").map((p) => p.level));
        const mainY = 110 + up * laneGap;
        const H = mainY + down * laneGap + 110;
        return { placed, mainY, H };
    }, [branches, laneGap]);

    const { mainY, H } = layout;

    // paths, nodes and timing 
    const { paths, nodes } = useMemo(() => {
        const paths: PathInfo[] = [];
        const nodes: NodeInfo[] = [];
        const mainLen = lineEnd - lineStart;

        paths.push({
            id: "main",
            d: `M ${lineStart} ${mainY} L ${lineEnd} ${mainY}`,
            length: mainLen,
            dur: 0,
            color: accentColor,
            count: Math.max(1, particleCount),
            offset: 0,
        });

        main.commits.forEach((c) =>
            nodes.push({
                key: `main:${c.id}`,
                x: xAt(c.at),
                y: mainY,
                size: nodeSize,
                color: accentColor,
                branchId: "main",
                commit: c,
                labelSide: "below",
                hits: [{ path: "main", dist: xAt(c.at) - lineStart }],
            })
        );

        layout.placed.forEach(({ branch, side, level }, i) => {
            const laneY = mainY + (side === "up" ? -1 : 1) * level * laneGap;
            const color = branch.color ?? accentColor;
            const x0 = xAt(branch.from);
            const open = branch.to === undefined;
            const x1 = open ? lineEnd : xAt(branch.to!);
            const cw = Math.min(curveWidth, (x1 - x0) / 2.2);
            const forkLen = cubicLength([x0, mainY], [x0 + cw * 0.64, mainY], [x0 + cw * 0.36, laneY], [x0 + cw, laneY]);
            const d = open
                ? `M ${x0} ${mainY} C ${x0 + cw * 0.64} ${mainY}, ${x0 + cw * 0.36} ${laneY}, ${x0 + cw} ${laneY} L ${x1} ${laneY}`
                : `M ${x0} ${mainY} C ${x0 + cw * 0.64} ${mainY}, ${x0 + cw * 0.36} ${laneY}, ${x0 + cw} ${laneY} L ${x1 - cw} ${laneY} C ${x1 - cw * 0.36} ${laneY}, ${x1 - cw * 0.64} ${mainY}, ${x1} ${mainY}`;
            const straight = open ? x1 - (x0 + cw) : x1 - cw - (x0 + cw);
            const length = forkLen * (open ? 1 : 2) + straight;

            paths.push({
                id: branch.id,
                d,
                length,
                dur: 0,
                color,
                count: Math.max(1, branchParticleCount),
                offset: particleStagger * (i + 1),
            });

            (branch.commits ?? []).forEach((c) => {
                const x = Math.min(Math.max(xAt(c.at), x0 + cw), open ? x1 : x1 - cw);
                nodes.push({
                    key: `${branch.id}:${c.id}`,
                    x,
                    y: laneY,
                    size: nodeSize,
                    color,
                    branchId: branch.id,
                    commit: c,
                    labelSide: side === "up" ? "above" : "below",
                    hits: [{ path: branch.id, dist: forkLen + (x - (x0 + cw)) }],
                });
            });

            if (!open) {
                nodes.push({
                    key: `${branch.id}:merge`,
                    x: x1,
                    y: mainY,
                    size: mergeNodeSize,
                    color: accentColor,
                    branchId: branch.id,
                    commit: {
                        id: `${branch.id}-merge`,
                        message: branch.mergeMessage ?? `merge ${branch.name.split("/").pop()}`,
                        hash: branch.mergeHash,
                        at: branch.to!,
                    },
                    labelSide: "below",
                    hits: [
                        { path: "main", dist: x1 - lineStart },
                        { path: branch.id, dist: length },
                    ],
                });
            }
        });

        // Same speed on every line, so the longest line takes particleSpeed seconds
        const maxLen = Math.max(1, ...paths.map((p) => p.length));
        paths.forEach((p) => (p.dur = uniformVelocity ? (particleSpeed * p.length) / maxLen : particleSpeed));
        return { paths, nodes };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [layout, main, accentColor, lineStart, lineEnd, mainY, laneGap, curveWidth, nodeSize, mergeNodeSize, particleCount, branchParticleCount, particleStagger, particleSpeed, uniformVelocity]);

    useIsoLayoutEffect(() => {
        if (!responsive) {
            setScale(1);
            return;
        }
        const el = wrapRef.current;
        if (!el) return;
        const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / W)));
        ro.observe(el);
        return () => ro.disconnect();
    }, [W, responsive]);

    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;
        if (paused) svg.pauseAnimations();
        else svg.unpauseAnimations();
    }, [paused]);

    const baseDelay = intro ? 1.1 : 0;

    // Light a commit while a particle passes it. Uses the SVG animation clock, so it stays exact through pauses.
    useEffect(() => {
        const refs = nodeRefs.current;
        const clear = () => {
            Object.values(refs).forEach((el) => el?.removeAttribute("data-lit"));
            deployRef.current?.removeAttribute("data-lit");
        };
        if (!lightCommits || !showParticles || reduceMotion) {
            clear();
            return;
        }
        const range = particleLength * 0.9;
        const mainPath = paths[0];
        let raf = 0;

        const positions = (p: PathInfo, t: number) => {
            const out: number[] = [];
            for (let k = 0; k < p.count; k++) {
                const begin = baseDelay + p.offset + (k * p.dur) / p.count;
                if (t < begin) continue;
                out.push((((t - begin) % p.dur) / p.dur) * p.length);
            }
            return out;
        };

        const tick = () => {
            const svg = svgRef.current;
            if (svg) {
                const t = svg.getCurrentTime();
                const pos: Record<string, number[]> = {};
                paths.forEach((p) => (pos[p.id] = positions(p, t)));

                nodes.forEach((node) => {
                    const el = refs[node.key];
                    if (!el) return;
                    const lit = node.hits.some((h) => (pos[h.path] ?? []).some((v) => Math.abs(v - h.dist) < range));
                    if (lit !== el.hasAttribute("data-lit")) {
                        if (lit) el.setAttribute("data-lit", "");
                        else el.removeAttribute("data-lit");
                    }
                });

                const deployEl = deployRef.current;
                if (deployEl) {
                    const lit = (pos.main ?? []).some((v) => v > mainPath.length - range * 2);
                    if (lit !== deployEl.hasAttribute("data-lit")) {
                        if (lit) deployEl.setAttribute("data-lit", "");
                        else deployEl.removeAttribute("data-lit");
                    }
                }
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => {
            cancelAnimationFrame(raf);
            clear();
        };
    }, [lightCommits, showParticles, reduceMotion, paths, nodes, particleLength, baseDelay]);

    const dim = (branchId: string) => highlightOnHover && hovered !== null && hovered !== branchId && branchId !== "main";
    const dashArray = lineStyle === "dotted" ? `0 ${lineWidth * 3}` : lineStyle === "dashed" ? `${lineWidth * 4} ${lineWidth * 3}` : undefined;
    const hoverHandlers = (branchId: string) => ({
        onMouseEnter: () => setHovered(branchId),
        onMouseLeave: () => setHovered(null),
        onFocus: () => setHovered(branchId),
        onBlur: () => setHovered(null),
    });

    return (
        <div className="bg-white dark:bg-[#050505] p-6 overflow-hidden transition-colors duration-300">
            <style>{`
                .mg-node-${uid} { transition: background-color 200ms ease, box-shadow 200ms ease, transform 200ms ease; }
                .mg-node-${uid}[data-lit] { background-color: var(--node) !important; box-shadow: 0 0 14px 2px var(--node); transform: scale(1.15); }
                .mg-deploy-${uid} { box-shadow: 0 0 32px -10px var(--node); transition: box-shadow 300ms ease; }
                .mg-deploy-${uid}[data-lit] { box-shadow: 0 0 44px -6px var(--node); }
            `}</style>

            <div className="w-full overflow-x-auto flex">
                <div className="relative shrink-0 mx-auto" style={{ width: W, height: H }}>
                    {/* Lines + particles */}
                    <svg
                        ref={svgRef}
                        width={W}
                        height={H}
                        viewBox={`0 0 ${W} ${H}`}
                        fill="none"
                        className="absolute inset-0 pointer-events-none"
                        aria-hidden="true"
                    >
                        <defs>
                            <filter id={`${uid}-glow`} x="-50%" y="-300%" width="200%" height="700%">
                                <feGaussianBlur stdDeviation="2" result="b" />
                                <feMerge>
                                    <feMergeNode in="b" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {paths.map((p, i) => {
                            const isMain = p.id === "main";
                            return (
                                <motion.path
                                    key={`line-${p.id}`}
                                    d={p.d}
                                    strokeWidth={lineWidth}
                                    strokeDasharray={dashArray}
                                    strokeLinecap="round"
                                    className={isMain && !mainLineColor ? "stroke-neutral-300 dark:stroke-white/25" : ""}
                                    style={{
                                        stroke: isMain ? mainLineColor || undefined : p.color,
                                        strokeOpacity: isMain ? 1 : branchLineOpacity,
                                    }}
                                    initial={intro ? (dashArray ? { opacity: 0 } : { pathLength: 0 }) : false}
                                    animate={dashArray ? { opacity: dim(p.id) ? 0.3 : 1 } : { pathLength: 1, opacity: dim(p.id) ? 0.3 : 1 }}
                                    transition={{
                                        pathLength: { duration: 0.9, delay: 0.1 + i * 0.15, ease: [0.65, 0, 0.35, 1] },
                                        opacity: { duration: 0.3 },
                                    }}
                                />
                            );
                        })}

                        {showParticles && !reduceMotion && (
                            <g filter={particleGlow ? `url(#${uid}-glow)` : undefined}>
                                {paths.map((p) => (
                                    <g key={`particles-${p.id}`} style={{ opacity: dim(p.id) ? 0.2 : 1, transition: "opacity 300ms ease" }}>
                                        {Array.from({ length: p.count }).map((_, k) => {
                                            const begin = `${(baseDelay + p.offset + (k * p.dur) / p.count).toFixed(3)}s`;
                                            return (
                                                <rect
                                                    key={k}
                                                    x={-particleLength / 2}
                                                    y={-particleWeight / 2}
                                                    width={particleLength}
                                                    height={particleWeight}
                                                    rx={particleWeight / 2}
                                                    fill={p.color}
                                                    opacity={0}
                                                >
                                                    <animateMotion dur={`${p.dur.toFixed(3)}s`} begin={begin} repeatCount="indefinite" path={p.d} rotate="auto" />
                                                    <animate
                                                        attributeName="opacity"
                                                        values="0;1;1;0"
                                                        keyTimes="0;0.06;0.92;1"
                                                        dur={`${p.dur.toFixed(3)}s`}
                                                        begin={begin}
                                                        repeatCount="indefinite"
                                                    />
                                                </rect>
                                            );
                                        })}
                                    </g>
                                ))}
                            </g>
                        )}
                    </svg>

                    {/* Branch tags */}
                    {showBranchTags && (
                        <>
                            <motion.div
                                className="absolute whitespace-nowrap rounded-full border bg-white dark:bg-[#050505] px-[9px] py-[3px] font-mono text-[11px]"
                                style={{ left: lineStart - 60, top: mainY - 44, borderColor: accentColor, color: accentColor }}
                                initial={intro ? { opacity: 0 } : false}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.4, delay: intro ? 0.2 : 0 }}
                            >
                                {main.name}
                            </motion.div>
                            {layout.placed.map(({ branch, side, level }, i) => {
                                const laneY = mainY + (side === "up" ? -1 : 1) * level * laneGap;
                                const color = branch.color ?? accentColor;
                                const x0 = xAt(branch.from);
                                return (
                                    <motion.button
                                        key={`tag-${branch.id}`}
                                        type="button"
                                        {...hoverHandlers(branch.id)}
                                        className="absolute whitespace-nowrap rounded-full border bg-white dark:bg-[#050505] px-[9px] py-[3px] font-mono text-[11px] focus-visible:outline-none"
                                        style={{ right: W - (x0 + 24), top: laneY - 12, borderColor: color, color }}
                                        initial={intro ? { opacity: 0 } : false}
                                        animate={{ opacity: dim(branch.id) ? 0.35 : 1 }}
                                        transition={{ duration: 0.4, delay: intro && hovered === null ? 0.5 + i * 0.15 : 0 }}
                                    >
                                        {branch.name}
                                    </motion.button>
                                );
                            })}
                        </>
                    )}

                    {/* Commits */}
                    {nodes.map((node, i) => {
                        const dimmed = dim(node.branchId);
                        return (
                            <motion.div
                                key={node.key}
                                className="absolute"
                                style={{ left: node.x, top: node.y }}
                                initial={intro ? { opacity: 0, scale: 0.6 } : false}
                                animate={{ opacity: dimmed ? 0.35 : 1, scale: 1 }}
                                transition={{ duration: 0.35, delay: intro && hovered === null ? 0.6 + i * 0.05 : 0 }}
                            >
                                <button
                                    ref={(el) => {
                                        nodeRefs.current[node.key] = el;
                                    }}
                                    type="button"
                                    aria-label={node.commit.message}
                                    onClick={() => onCommitClick?.(node.commit, node.branchId)}
                                    {...hoverHandlers(node.branchId)}
                                    className={`mg-node-${uid} absolute rounded-full bg-white dark:bg-[#050505] focus-visible:outline-none`}
                                    style={
                                        {
                                            left: -node.size / 2,
                                            top: -node.size / 2,
                                            width: node.size,
                                            height: node.size,
                                            border: `2px solid ${node.color}`,
                                            "--node": node.color,
                                        } as CSSProperties
                                    }
                                />
                                {showLabels && (
                                    <div
                                        className="pointer-events-none absolute flex w-[150px] flex-col items-center gap-0.5 text-center"
                                        style={{
                                            left: -75,
                                            ...(node.labelSide === "above" ? { bottom: node.size / 2 + 10 } : { top: node.size / 2 + 10 }),
                                        }}
                                    >
                                        <span className="whitespace-nowrap text-[13px] font-medium text-neutral-900 dark:text-neutral-100">
                                            {node.commit.message}
                                        </span>
                                        {showHashes && node.commit.hash && (
                                            <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">{node.commit.hash}</span>
                                        )}
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}

                    {/* Deploy */}
                    {deploy && (
                        <motion.div
                            ref={deployRef}
                            className={`mg-deploy-${uid} absolute flex items-center gap-3 rounded-[14px] border bg-white dark:bg-[#0c0c0e] px-3.5`}
                            style={
                                {
                                    left: lineEnd + 0,
                                    top: mainY - 34,
                                    width: deployWidth,
                                    height: 68,
                                    borderColor: accentColor,
                                    "--node": accentColor,
                                } as CSSProperties
                            }
                            initial={intro ? { opacity: 0, x: 10 } : false}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: intro ? 0.9 : 0 }}
                        >
                            <span
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-neutral-950"
                                style={{ background: accentColor }}
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                                    <path d="M20 6L9 17l-5-5" />
                                </svg>
                            </span>
                            <span className="flex flex-col gap-0.5">
                                <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{deploy.title}</span>
                                {deploy.subtitle && (
                                    <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">{deploy.subtitle}</span>
                                )}
                            </span>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}