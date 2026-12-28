"use client";

import { CSSProperties, KeyboardEvent, ReactNode, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface StatusAction {
    label: string;
    href?: string;
    onClick?: () => void;
}

export interface SearchPage {
    title: string;
    path: string;
    keywords?: string[]; // extra words that should match this page
}

// The pages people can search. The first few are shown when nothing is typed.
export const defaultPages: SearchPage[] = [
    { title: "Getting started", path: "/docs/introduction", keywords: ["install", "setup", "start"] },
    { title: "Pricing", path: "/pricing", keywords: ["price", "plans", "cost", "billing"] },
    { title: "Components", path: "/docs/components", keywords: ["ui", "button", "card"] },
    { title: "Changelog", path: "/changelog", keywords: ["updates", "release", "new"] },
    { title: "Blog", path: "/blog", keywords: ["posts", "articles", "news"] },
    { title: "Contact", path: "/contact", keywords: ["support", "help", "email"] },
];

export const defaultLinks: StatusAction[] = [
    { label: "Status page", href: "#" },
    { label: "Contact support", href: "#" },
];

const words = (s: string) =>
    s
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .split(" ")
        .filter(Boolean);

// Simple, forgiving score: whole words, word starts and partial matches all count
const score = (query: string, page: SearchPage) => {
    const q = words(query);
    if (q.length === 0) return 0;
    const haystack = words(`${page.title} ${page.path} ${(page.keywords ?? []).join(" ")}`);
    let total = 0;
    q.forEach((w) => {
        haystack.forEach((h) => {
            if (h === w) total += 3;
            else if (h.startsWith(w) || w.startsWith(h)) total += 2;
            else if (w.length > 2 && (h.includes(w) || w.includes(h))) total += 1;
        });
    });
    return total;
};

export interface SearchProps {
    code?: string;
    eyebrow?: string;
    title?: string;
    description?: ReactNode;
    accentColor?: string;

    // Search
    pages?: SearchPage[];
    initialQuery?: string; // leave empty to start from the broken URL
    useRealPath?: boolean;
    maxResults?: number;
    placeholder?: string;
    typingText?: string; // typed into the empty box as a hint
    suggestionsLabel?: string;
    popularLabel?: string;
    emptyText?: string;
    shortcut?: boolean; // ⌘K / Ctrl K focuses the search
    onSelect?: (page: SearchPage) => void;
    onSearch?: (query: string) => void; // Enter with no page highlighted

    // Actions
    primaryAction?: StatusAction | null;
    secondaryAction?: StatusAction | null;
    links?: StatusAction[];

    // Page
    showGrid?: boolean;
    minHeight?: string | number;
    height?: string | number;
    animate?: boolean;
    preview?: boolean;
}

export default function Search({
    code = "404",
    eyebrow = "ERROR 404",
    title = "We couldn’t find that page",
    description = "But it might be one of these. Search for what you were looking for, or pick a popular page.",
    accentColor = "#22d3ee",

    pages = defaultPages,
    initialQuery,
    useRealPath = true,
    maxResults = 4,
    placeholder = "Search the site",
    typingText = "old-pricing",
    suggestionsLabel = "Did you mean",
    popularLabel = "Popular pages",
    emptyText = "No pages match",
    shortcut = true,
    onSelect,
    onSearch,

    primaryAction = { label: "Back to home", href: "/" },
    secondaryAction = null,
    links = defaultLinks,

    showGrid = true,
    minHeight = "100dvh",
    height,
    animate = true,
    preview = false,
}: SearchProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const reduceMotion = useReducedMotion();
    const motionOn = animate && !reduceMotion;
    const inputRef = useRef<HTMLInputElement>(null);
    const listId = `search-list-${uid}`;

    const [query, setQuery] = useState(initialQuery ?? "");
    const [focused, setFocused] = useState(false);
    const [active, setActive] = useState(0);
    const [isMac, setIsMac] = useState(true);

    // Start from the broken URL ("/docs/old-pricing" → "old pricing"), read after load
    useEffect(() => {
        setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
        if (initialQuery !== undefined || !useRealPath || preview) return;
        const last = window.location.pathname.split("/").filter(Boolean).pop();
        if (last) setQuery(decodeURIComponent(last).replace(/[-_]+/g, " "));
    }, [initialQuery, useRealPath, preview]);

    // ⌘K / Ctrl K focuses the box
    useEffect(() => {
        if (!shortcut) return;
        const onKey = (e: globalThis.KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                inputRef.current?.focus();
                inputRef.current?.select();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [shortcut]);

    // results 
    const { results, mode } = useMemo(() => {
        if (!query.trim()) return { results: pages.slice(0, maxResults), mode: "popular" as const };
        const ranked = pages
            .map((p) => ({ p, s: score(query, p) }))
            .filter((r) => r.s > 0)
            .sort((a, b) => b.s - a.s)
            .map((r) => r.p)
            .slice(0, maxResults);
        return ranked.length ? { results: ranked, mode: "match" as const } : { results: pages.slice(0, maxResults), mode: "empty" as const };
    }, [query, pages, maxResults]);

    useEffect(() => setActive(0), [query]);

    const choose = (page: SearchPage) => onSelect?.(page);

    const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((a) => Math.min(results.length - 1, a + 1));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((a) => Math.max(0, a - 1));
        } else if (e.key === "Enter") {
            const page = results[active];
            if (mode !== "empty" && page) {
                e.preventDefault();
                choose(page);
                window.location.assign(page.path);
            } else if (query.trim()) {
                onSearch?.(query.trim());
            }
        } else if (e.key === "Escape") {
            setQuery("");
        }
    };

    const showTyping = motionOn && !query && !focused && typingText.length > 0;

    // fit to height (same as the other status pages) 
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

    const listLabel = mode === "match" ? suggestionsLabel : mode === "empty" ? `${emptyText} “${query.trim()}”. ${popularLabel}` : popularLabel;

    return (
        <section
            ref={sectionRef}
            className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-neutral-900 transition-colors duration-300 dark:bg-[#050505] dark:text-neutral-100 ${preview ? "py-8" : "py-16"
                }`}
            style={height !== undefined ? { height, minHeight: 0 } : { minHeight: preview ? "100%" : minHeight }}
        >
            <style>{`
                @keyframes search-type-${uid} { 0% { width: 0; } 35%, 80% { width: ${typingText.length}ch; } 100% { width: 0; } }
                @keyframes search-caret-${uid} { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
            `}</style>

            {/* Dot grid */}
            {showGrid && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 text-black/[0.08] dark:text-white/[0.09]"
                    style={{
                        backgroundImage: "radial-gradient(currentColor 1px, transparent 1.2px)",
                        backgroundSize: "18px 18px",
                        WebkitMask: "radial-gradient(ellipse 55% 55% at 50% 42%, #000 30%, transparent 100%)",
                        mask: "radial-gradient(ellipse 55% 55% at 50% 42%, #000 30%, transparent 100%)",
                    }}
                />
            )}

            <div
                ref={contentRef}
                className={`relative flex w-full flex-col items-center ${preview ? "gap-5" : "gap-8"}`}
                style={fitScale < 1 ? { transform: `scale(${fitScale})`, transformOrigin: "center" } : undefined}
            >
                {/* Search palette */}
                <motion.div
                    className="flex w-full max-w-[460px] flex-col gap-1.5 rounded-2xl border border-neutral-200 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.25)] dark:border-white/[0.12] dark:bg-[#0c0c0e] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)]"
                    {...fade(0)}
                >
                    <label className="relative flex h-12 items-center gap-2.5 border-b border-neutral-100 px-3 dark:border-white/[0.08]">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" aria-hidden="true">
                            <path d="M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14 M21 21l-4.3-4.3" />
                        </svg>
                        <span className="sr-only">{placeholder}</span>
                        <input
                            ref={inputRef}
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => setFocused(true)}
                            onBlur={() => setFocused(false)}
                            onKeyDown={onKeyDown}
                            placeholder={showTyping ? "" : placeholder}
                            role="combobox"
                            aria-expanded="true"
                            aria-controls={listId}
                            aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
                            autoComplete="off"
                            spellCheck={false}
                            className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-neutral-100 dark:placeholder:text-neutral-500 [&::-webkit-search-cancel-button]:hidden"
                        />
                        {/* Typing hint while the box is empty and idle */}
                        {showTyping && (
                            <span aria-hidden="true" className="pointer-events-none absolute left-[38px] top-1/2 flex -translate-y-1/2 items-center">
                                <span
                                    className="inline-block overflow-hidden whitespace-nowrap text-[15px] text-neutral-400 dark:text-neutral-500"
                                    style={{ animation: `search-type-${uid} 5s steps(${typingText.length}) infinite` }}
                                >
                                    {typingText}
                                </span>
                                <span className="h-[18px] w-px" style={{ background: accentColor, animation: `search-caret-${uid} 1s steps(1) infinite` }} />
                            </span>
                        )}
                        {shortcut && (
                            <kbd className="shrink-0 rounded-[5px] border border-neutral-200 px-1.5 py-0.5 font-mono text-[11px] text-neutral-500 dark:border-white/[0.14] dark:text-neutral-400">
                                {isMac ? "⌘K" : "Ctrl K"}
                            </kbd>
                        )}
                    </label>

                    <span className="px-3.5 pt-1 text-xs text-neutral-500 dark:text-neutral-400" aria-live="polite">
                        {listLabel}
                    </span>

                    <div id={listId} role="listbox" aria-label={listLabel} className="flex flex-col">
                        {results.map((page, i) => (
                            <motion.a
                                key={page.path}
                                id={`${listId}-${i}`}
                                role="option"
                                aria-selected={i === active}
                                href={page.path}
                                onClick={() => choose(page)}
                                onMouseEnter={() => setActive(i)}
                                layout={motionOn ? "position" : false}
                                className={`flex min-h-11 items-center justify-between gap-4 rounded-lg px-3.5 no-underline transition-colors ${i === active ? "bg-neutral-100 dark:bg-white/[0.06]" : ""
                                    }`}
                                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <span className="flex items-center gap-2.5 text-sm text-neutral-900 dark:text-neutral-100">
                                    {i === active && <span className="h-1.5 w-1.5 rounded-full" style={{ background: accentColor }} />}
                                    {page.title}
                                </span>
                                <span className="truncate font-mono text-xs text-neutral-500 dark:text-neutral-400">{page.path}</span>
                            </motion.a>
                        ))}
                    </div>
                </motion.div>

                {/* Text */}
                <motion.div className="relative flex max-w-[30rem] flex-col items-center gap-3.5 text-center" {...fade(0.1)}>
                    {eyebrow && (
                        <span className="font-mono text-xs tracking-[0.08em] text-cyan-700 dark:text-[var(--search-accent)]" style={{ ["--search-accent" as string]: accentColor }}>
                            {eyebrow}
                        </span>
                    )}
                    <h1 className={`m-0 font-bold leading-[1.1] tracking-tight ${preview ? "text-2xl" : "text-[clamp(28px,5vw,40px)]"}`}>
                        <span className="sr-only">Error {code}: </span>
                        {title}
                    </h1>
                    {description && (
                        <p className={`m-0 leading-relaxed text-neutral-600 dark:text-neutral-400 ${preview ? "text-sm" : "text-base"}`}>{description}</p>
                    )}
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
                            <a
                                key={l.label}
                                href={l.href ?? "#"}
                                onClick={l.onClick}
                                className="text-neutral-500 no-underline transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                            >
                                {l.label}
                            </a>
                        ))}
                    </motion.nav>
                )}
            </div>
        </section>
    );
}