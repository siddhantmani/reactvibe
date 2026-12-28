"use client";

import { createContext, CSSProperties, ReactNode, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, MotionStyle, useInView, useReducedMotion } from "framer-motion";

// types and default values

type Tag = "div" | "section" | "article" | "main" | "aside" | "header" | "footer" | "li";

export interface RenderInViewProps {
    children?: ReactNode; // Anything: a component, a section, a whole page block
    as?: Tag; // Element to render as, "div" by default
    mode?: "pause" | "unmount"; // "pause" keeps it mounted but frozen off-screen, "unmount" removes it until it comes back
    margin?: string; // How early it wakes up before scrolling into view, e.g. "200px" (same format as CSS margin)
    amount?: number | "some" | "all"; // How much must be visible to count as in view, 0 to 1
    unmountDelay?: number; // In "unmount" mode, ms to wait off-screen before removing it, so fast scrolling doesn't remount it again and again
    placeholderHeight?: number | string; // In "unmount" mode, the height kept before it has ever been shown
    animateIn?: boolean; // Blur-in entrance with whileInView
    once?: boolean; // Play the entrance only the first time
    delay?: number; // Entrance delay in seconds
    onInViewChange?: (inView: boolean) => void; // Called when it enters or leaves the view
    className?: string; // Extra classes on the wrapper
    style?: CSSProperties; // Extra styles on the wrapper
}

// helpers

// Lets anything inside ask "am I on screen right now?"
const InViewContext = createContext(true);

// true while the nearest RenderInView is in view (and true when there is none)
export function useInViewActive() {
    return useContext(InViewContext);
}

// A requestAnimationFrame loop that only runs while the nearest RenderInView is in view and the tab is visible.
// The callback gets the time since the last frame in seconds.
export function useInViewFrame(callback: (dt: number) => void, enabled = true) {
    const active = useInViewActive();
    const cb = useRef(callback);
    cb.current = callback;
    useEffect(() => {
        if (!active || !enabled) return;
        let raf = 0;
        let last = 0;
        let running = false;
        const loop = (now: number) => {
            if (!running) return;
            const dt = Math.min(0.05, (now - (last || now)) / 1000);
            last = now;
            cb.current(dt);
            raf = requestAnimationFrame(loop);
        };
        const start = () => {
            if (running || document.hidden) return;
            running = true;
            last = 0;
            raf = requestAnimationFrame(loop);
        };
        const stop = () => {
            running = false;
            cancelAnimationFrame(raf);
        };
        const onVisibility = () => (document.hidden ? stop() : start());
        document.addEventListener("visibilitychange", onVisibility);
        start();
        return () => {
            stop();
            document.removeEventListener("visibilitychange", onVisibility);
        };
    }, [active, enabled]);
}

// One shared rule: CSS animations and transitions inside a paused wrapper hold still
let styleAdded = false;
function addPauseStyle() {
    if (styleAdded || typeof document === "undefined") return;
    styleAdded = true;
    const el = document.createElement("style");
    el.setAttribute("data-render-in-view", "");
    el.textContent = "[data-inview-paused] *,[data-inview-paused] *::before,[data-inview-paused] *::after{animation-play-state:paused!important}";
    document.head.appendChild(el);
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// components

export default function RenderInView({
    children,
    as = "div",
    mode = "pause",
    margin = "200px",
    amount = 0,
    unmountDelay = 400,
    placeholderHeight,
    animateIn = true,
    once = true,
    delay = 0,
    onInViewChange,
    className = "",
    style,
}: RenderInViewProps) {
    const ref = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const inView = useInView(ref, { margin: margin as `${number}px`, amount });
    const [mounted, setMounted] = useState(false); // "unmount" mode: whether the children are rendered
    const size = useRef<{ w: number; h: number } | null>(null); // last size while on screen, kept so the page doesn't jump

    useEffect(() => addPauseStyle(), []);

    useEffect(() => {
        onInViewChange?.(inView);
    }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

    // "unmount" mode: mount right away when it comes into view, remove after a short delay when it leaves
    useEffect(() => {
        if (mode !== "unmount") return;
        if (inView) {
            setMounted(true);
            return;
        }
        const id = window.setTimeout(() => setMounted(false), unmountDelay);
        return () => window.clearTimeout(id);
    }, [inView, mode, unmountDelay]);

    // Remembers its size while visible, for the placeholder and for content-visibility
    useIsoLayoutEffect(() => {
        const el = ref.current;
        if (!el || typeof ResizeObserver === "undefined") return;
        const ro = new ResizeObserver(() => {
            if (!el.hasAttribute("data-inview-paused") && el.offsetHeight > 0) size.current = { w: el.offsetWidth, h: el.offsetHeight };
        });
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    // "pause" mode: videos inside stop while off-screen and carry on when back
    useEffect(() => {
        if (mode !== "pause") return;
        const el = ref.current;
        if (!el) return;
        el.querySelectorAll("video").forEach((v) => {
            if (inView) {
                if (v.dataset.inviewWasPlaying === "1") {
                    v.dataset.inviewWasPlaying = "";
                    v.play().catch(() => { });
                }
            } else if (!v.paused) {
                v.dataset.inviewWasPlaying = "1";
                v.pause();
            }
        });
    }, [inView, mode]);

    const paused = !inView;
    const showChildren = mode === "pause" || mounted;
    const kept = size.current;
    const placeholder = typeof placeholderHeight === "number" ? `${placeholderHeight}px` : placeholderHeight;

    const wrapperStyle: CSSProperties = {
        // the browser skips layout and paint for it while off-screen; the remembered size stops the scrollbar jumping
        // (only once its size is known, so it never collapses to zero before it was first shown)
        contentVisibility: mode === "pause" && kept ? "auto" : undefined,
        containIntrinsicSize: mode === "pause" && kept ? `auto ${kept.w}px auto ${kept.h}px` : undefined,
        minHeight: !showChildren ? (kept ? `${kept.h}px` : placeholder) : undefined,
        ...style,
    };

    const entrance = animateIn && !reduceMotion;
    const Motion = motion[as] as typeof motion.div;

    return (
        <Motion
            ref={ref as React.Ref<HTMLDivElement>}
            data-inview-paused={paused ? "" : undefined}
            className={className}
            style={wrapperStyle as MotionStyle}
            initial={entrance ? { opacity: 0, filter: "blur(3px)" } : false}
            whileInView={entrance ? { opacity: 1, filter: "blur(0px)" } : undefined}
            viewport={{ once, amount: 0.2, margin: "50px" }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay }}
        >
            <InViewContext.Provider value={inView}>{showChildren ? children : null}</InViewContext.Provider>
        </Motion>
    );
}