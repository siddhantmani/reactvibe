"use client";

import { CSSProperties, ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

export interface LimelightProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string; // label and focus ring
    lightColor?: string; // colour of the beam and the lit number in dark mode (an "r, g, b" string)
    lightModeColor?: string; // colour of the beam and the lit number in light mode

    // Light
    swaySpeed?: number; // seconds for the beam to swing there and back
    swayAngle?: number; // degrees the beam swings each way
    beamWidth?: number; // degrees across the beam
    showFog?: boolean;
    showFloor?: boolean;

    // Actions
    primaryAction?: StatusAction | null;
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Page
    minHeight?: string | number;
    height?: string | number;
    animate?: boolean;
    preview?: boolean;
}

export default function Limelight({
    code = "404",
    eyebrow = "ERROR 404",
    title = "Nothing on this stage",
    description = "We looked everywhere the light could reach. The page you wanted has left the building.",
    accentColor = "#fde68a",
    lightColor = "255, 247, 230",
    lightModeColor = "28, 25, 23",

    swaySpeed = 7,
    swayAngle = 9,
    beamWidth = 60,
    showFog = true,
    showFloor = true,

    primaryAction = { label: "Back to home", href: "/" },
    secondaryAction = { label: "See what’s new", href: "/changelog" },
    links = defaultLinks,

    minHeight = "100dvh",
    height,
    animate = true,
    preview = false,
}: LimelightProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;

    // fit to height 
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [fitScale, setFitScale] = useState(1);
    useIsoLayoutEffect(() => {
        const section = sectionRef.current;
        const content = contentRef.current;
        if (!section || !content || height === undefined) {
            setFitScale(1);
            return;
        }
        const measure = () => {
            const cs = getComputedStyle(section);
            const available = section.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
            const natural = content.offsetHeight;
            setFitScale(natural > 0 ? Math.min(1, available / natural) : 1);
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(section);
        ro.observe(content);
        return () => ro.disconnect();
    }, [height, preview]);

    // shared bits 
    const fade = (delay: number) =>
        motionOn
            ? {
                initial: { opacity: 0, y: 10, filter: "blur(4px)" },
                whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                viewport: { once: true },
                transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
            }
            : {};

    const actionClass = (primary: boolean) =>
        `inline-flex h-11 items-center rounded-[10px] px-[18px] text-sm no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050505] ${primary
            ? "font-semibold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
            : "font-medium border border-neutral-300 text-neutral-900 hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-100 dark:hover:bg-white/[0.06]"
        }`;
    const renderAction = (a: StatusAction, primary: boolean) => (
        <a
            key={a.label}
            href={a.href ?? "#"}
            onClick={(e) => {
                if (!a.href) e.preventDefault();
                a.onClick?.();
            }}
            className={actionClass(primary)}
            style={{ "--tw-ring-color": accentColor } as CSSProperties}
        >
            {a.label}
        </a>
    );

    // Everything that moves shares one timing, so the beam, the lit part of the number and the floor stay in sync
    const sync = (name: string): CSSProperties =>
        motionOn ? { animation: `${name}-${uid} ${swaySpeed}s ease-in-out infinite` } : {};

    const digitSize = preview ? "clamp(90px, 20vw, 130px)" : "clamp(120px, 26vw, 200px)";
    const floorShift = preview ? 50 : 90;
    const half = beamWidth / 2;
    // Beam colours come from CSS variables so light and dark mode can differ
    const beam = (v: "soft" | "mid" | "fog" | "fog2" | "floor") => `var(--ll-${v})`;

    return (
        <section
            ref={sectionRef}
            className={`ll-${uid} relative flex w-full flex-col items-center justify-center overflow-hidden px-6 text-neutral-900 transition-colors duration-300 dark:text-neutral-100 ${preview ? "py-8" : "py-16"}`}
            style={height !== undefined ? { height, minHeight: 0 } : { minHeight: preview ? "100%" : minHeight }}
        >
            <style>{`
                /* Light mode: a white stage; the beam uses the same colour as the lit number */
                .ll-${uid} {
                    background: #ffffff;
                    --ll-soft: rgba(${lightModeColor}, 0.05); --ll-mid: rgba(${lightModeColor}, 0.16);
                    --ll-fog: rgba(${lightModeColor}, 0.07); --ll-fog2: rgba(${lightModeColor}, 0.05); --ll-floor: rgba(${lightModeColor}, 0.16);
                    --ll-digit: #e7e5e4; --ll-digit-lit: rgb(${lightModeColor}); --ll-line: rgba(0,0,0,0.1);
                }
                /* Dark mode: a black stage with a warm beam */
                .dark .ll-${uid} {
                    background: #050505;
                    --ll-soft: rgba(${lightColor}, 0.10); --ll-mid: rgba(${lightColor}, 0.30);
                    --ll-fog: rgba(${lightColor}, 0.10); --ll-fog2: rgba(${lightColor}, 0.08); --ll-floor: rgba(${lightColor}, 0.2);
                    --ll-digit: #18181b; --ll-digit-lit: rgb(${lightColor}); --ll-line: rgba(255,255,255,0.12);
                }
                @keyframes sway-${uid} { 0%, 100% { transform: rotate(-${swayAngle}deg); } 50% { transform: rotate(${swayAngle}deg); } }
                @keyframes lit-${uid} { 0%, 100% { -webkit-mask-position: 20% 50%; mask-position: 20% 50%; } 50% { -webkit-mask-position: 80% 50%; mask-position: 80% 50%; } }
                @keyframes floor-${uid} { 0%, 100% { transform: translateX(${floorShift}px); } 50% { transform: translateX(-${floorShift}px); } }
                @keyframes fog-a-${uid} { 0%, 100% { transform: translateX(-30px); opacity: 0.6; } 50% { transform: translateX(30px); opacity: 1; } }
                @keyframes fog-b-${uid} { 0%, 100% { transform: translateX(25px); opacity: 1; } 50% { transform: translateX(-25px); opacity: 0.5; } }
            `}</style>

            <div
                ref={contentRef}
                className={`relative flex w-full flex-col items-center ${preview ? "gap-5" : "gap-8"}`}
                style={fitScale < 1 ? { transform: `scale(${fitScale})`, transformOrigin: "center" } : undefined}
            >
                {/* Stage */}
                <motion.div
                    aria-hidden="true"
                    className="relative flex w-full items-end justify-center"
                    style={{ maxWidth: preview ? 360 : 560, height: preview ? 190 : 300 }}
                    {...fade(0)}
                >
                    {/* The swinging beam: soft-edged, fading into fog */}
                    <div
                        className="pointer-events-none absolute left-1/2"
                        style={{ top: preview ? -80 : -110, width: preview ? 380 : 520, height: preview ? 300 : 420, marginLeft: preview ? -190 : -260, transformOrigin: "50% 0", ...sync("sway") }}
                    >
                        <div
                            className="absolute"
                            style={{
                                inset: "-40px -120px 0",
                                background: `conic-gradient(from ${180 - half}deg at 50% 0%, transparent 0deg, ${beam("soft")} ${half * 0.4}deg, ${beam("mid")} ${half}deg, ${beam("soft")} ${half * 1.6}deg, transparent ${beamWidth}deg)`,
                                WebkitMask: "linear-gradient(180deg, #000 0%, #000 45%, transparent 95%)",
                                mask: "linear-gradient(180deg, #000 0%, #000 45%, transparent 95%)",
                                filter: "blur(22px)",
                            }}
                        />
                        {showFog && motionOn && (
                            <>
                                <div
                                    className="absolute rounded-full"
                                    style={{ left: "30%", top: "38%", width: "40%", height: "26%", background: `radial-gradient(ellipse, ${beam("fog")}, transparent 70%)`, filter: "blur(20px)", animation: `fog-a-${uid} 9s ease-in-out infinite` }}
                                />
                                <div
                                    className="absolute rounded-full"
                                    style={{ left: "22%", top: "60%", width: "56%", height: "30%", background: `radial-gradient(ellipse, ${beam("fog2")}, transparent 70%)`, filter: "blur(26px)", animation: `fog-b-${uid} 12s ease-in-out infinite` }}
                                />
                            </>
                        )}
                    </div>

                    {/* The number: dark, with a lit layer that follows the beam */}
                    <div className="relative" style={{ marginBottom: preview ? 18 : 30 }}>
                        <span className="block font-extrabold leading-none tracking-[-0.06em] text-[var(--ll-digit)]" style={{ fontSize: digitSize }}>
                            {code}
                        </span>
                        <span
                            className="absolute inset-0 font-extrabold leading-none tracking-[-0.06em] text-[var(--ll-digit-lit)]"
                            style={{
                                fontSize: digitSize,
                                WebkitMask: "radial-gradient(ellipse 30% 110% at center, #000 0%, transparent 70%) no-repeat",
                                mask: "radial-gradient(ellipse 30% 110% at center, #000 0%, transparent 70%) no-repeat",
                                WebkitMaskSize: "200% 100%",
                                maskSize: "200% 100%",
                                WebkitMaskPosition: "50% 50%",
                                maskPosition: "50% 50%",
                                ...sync("lit"),
                            }}
                        >
                            {code}
                        </span>
                    </div>

                    {/* Pool of light on the floor */}
                    {showFloor && (
                        <>
                            <div
                                className="pointer-events-none absolute left-1/2 rounded-full"
                                style={{
                                    bottom: preview ? 6 : 10,
                                    width: preview ? 220 : 320,
                                    height: preview ? 28 : 40,
                                    marginLeft: preview ? -110 : -160,
                                    background: `radial-gradient(ellipse, ${beam("floor")}, transparent 70%)`,
                                    filter: "blur(14px)",
                                    ...sync("floor"),
                                }}
                            />
                            <div
                                className="absolute inset-x-0 h-px"
                                style={{ bottom: preview ? 16 : 28, background: "linear-gradient(90deg, transparent, var(--ll-line), transparent)" }}
                            />
                        </>
                    )}
                </motion.div>

                {/* Text */}
                <motion.div className="relative flex max-w-[30rem] flex-col items-center gap-3.5 text-center" {...fade(0.1)}>
                    {eyebrow && (
                        <span className="font-mono text-xs tracking-[0.08em] text-amber-700 dark:text-[var(--ll-accent)]" style={{ ["--ll-accent" as string]: accentColor }}>
                            {eyebrow}
                        </span>
                    )}
                    <h1 className={`m-0 font-bold leading-[1.1] tracking-tight ${preview ? "text-2xl" : "text-[clamp(28px,5vw,40px)]"}`}>
                        <span className="sr-only">Error {code}: </span>
                        {title}
                    </h1>
                    {description && <p className={`m-0 leading-relaxed text-neutral-600 dark:text-neutral-400 ${preview ? "text-sm" : "text-base"}`}>{description}</p>}
                </motion.div>

                {/* Actions */}
                {(primaryAction || secondaryAction) && (
                    <motion.div className="relative flex flex-wrap justify-center gap-2.5" {...fade(0.2)}>
                        {primaryAction && renderAction(primaryAction, true)}
                        {secondaryAction && renderAction(secondaryAction, false)}
                    </motion.div>
                )}

                {/* Footer links */}
                {links.length > 0 && !preview && (
                    <motion.nav className="relative flex gap-5 text-[13px]" aria-label="Help" {...fade(0.3)}>
                        {links.map((l) => (
                            <a key={l.label} href={l.href ?? "#"} onClick={l.onClick} className="text-neutral-500 no-underline transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100">
                                {l.label}
                            </a>
                        ))}
                    </motion.nav>
                )}
            </div>
        </section>
    );
}