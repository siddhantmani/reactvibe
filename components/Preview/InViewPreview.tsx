"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface InViewPreviewProps {
    children: ReactNode;
    delay?: number; // ms to wait after coming into view, so cards in a row start one by one
    threshold?: number; // how much of the card must be visible (0–1)
    className?: string;
}

/**
 * Renders its children only while it's on screen.
 * - Off screen: nothing is mounted, so no timers, animations or simulations run.
 * - Comes into view: mounts after `delay`, so the preview starts fresh from its first frame.
 * - Scrolls away: unmounts again, which stops everything inside it.
 * The wrapper keeps its size the whole time, so the page never jumps.
 */
export function InViewPreview({ children, delay = 0, threshold = 0.2, className = "w-full h-full" }: InViewPreviewProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Watch whether the card is on screen
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold });
        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold]);

    // Mount after a short delay when visible, unmount right away when not
    useEffect(() => {
        if (!inView) {
            setMounted(false);
            return;
        }
        const t = setTimeout(() => setMounted(true), delay);
        return () => clearTimeout(t);
    }, [inView, delay]);

    return (
        <div ref={ref} className={className}>
            {mounted && (
                <motion.div
                    className="h-full w-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    {children}
                </motion.div>
            )}
        </div>
    );
}