"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface ChecklistStep {
    id: string;
    title: string;
    description?: string; // shown under the next step
    done?: boolean;
    actionLabel?: string; // button on the next step, defaults to "Start"
    href?: string; // where the button goes
}

// Each row on screen is one entry here
export const defaultSteps: ChecklistStep[] = [
    { id: "workspace", title: "Create your workspace", done: true },
    { id: "team", title: "Invite your team", done: true },
    { id: "data", title: "Connect a data source", done: true },
    {
        id: "dashboard",
        title: "Build your first dashboard",
        description: "Pick a template or start from a blank canvas. Takes about 2 minutes.",
        actionLabel: "Start",
    },
    { id: "alerts", title: "Set up alerts", description: "Get notified in Slack or email when a metric changes." },
];

const Check = ({ size = 12 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <motion.path d="M20 6L9 17l-5-5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, ease: "easeOut" }} />
    </svg>
);

export interface OnboardingChecklistProps {
    title?: string;
    icon?: ReactNode;
    steps?: ChecklistStep[];
    accentColor?: string;

    // Behaviour
    interactive?: boolean;
    showDescription?: boolean;
    strikeDone?: boolean;
    defaultActionLabel?: string;

    // Completed state
    completeTitle?: string;
    completeText?: string;
    dismissLabel?: string;

    // Card
    width?: number;
    animate?: boolean;
    onStepToggle?: (step: ChecklistStep, done: boolean) => void;
    onStepAction?: (step: ChecklistStep) => void;
    onComplete?: () => void;
    onDismiss?: () => void;
}

export default function OnboardingChecklist({
    title = "Get started",
    icon,
    steps = defaultSteps,
    accentColor = "#4f46e5",

    interactive = true,
    showDescription = true,
    strikeDone = true,
    defaultActionLabel = "Start",

    completeTitle = "You're all set",
    completeText = "Every step is done. Your workspace is ready.",
    dismissLabel = "Dismiss",

    width = 380,
    animate: animateProp = true,
    onStepToggle,
    onStepAction,
    onComplete,
    onDismiss,
}: OnboardingChecklistProps) {
    const reduceMotion = useReducedMotion();
    const motionOn = animateProp && !reduceMotion;

    // Done state lives here so the demo can be clicked; it follows `steps` when they change
    const [done, setDone] = useState<Record<string, boolean>>(() => Object.fromEntries(steps.map((s) => [s.id, !!s.done])));
    useEffect(() => setDone(Object.fromEntries(steps.map((s) => [s.id, !!s.done]))), [steps]);

    const doneCount = steps.filter((s) => done[s.id]).length;
    const allDone = steps.length > 0 && doneCount === steps.length;
    const nextId = steps.find((s) => !done[s.id])?.id;

    // Fire onComplete once, when the last step gets checked
    const wasDone = useRef(allDone);
    useEffect(() => {
        if (allDone && !wasDone.current) onComplete?.();
        wasDone.current = allDone;
    }, [allDone, onComplete]);

    const toggle = (step: ChecklistStep) => {
        if (!interactive) return;
        const value = !done[step.id];
        setDone((d) => ({ ...d, [step.id]: value }));
        onStepToggle?.(step, value);
    };

    const ring = { "--tw-ring-color": accentColor } as CSSProperties;

    return (
        <motion.div
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0c0c0e] p-5 text-neutral-900 dark:text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.12)] transition-colors duration-300"
            style={{ width: "100%", maxWidth: width }}
            initial={motionOn ? { opacity: 0, filter: "blur(4px)", y: 8 } : false}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                    {icon && <span className="text-neutral-500 dark:text-neutral-400">{icon}</span>}
                    {title}
                </span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                    {doneCount} of {steps.length} done
                </span>
            </div>

            {/* Progress */}
            <div
                className="h-1.5 overflow-hidden rounded-full bg-neutral-100 dark:bg-white/[0.06]"
                role="progressbar"
                aria-valuenow={doneCount}
                aria-valuemin={0}
                aria-valuemax={steps.length}
            >
                <motion.div
                    className="h-full rounded-full"
                    style={{ background: accentColor }}
                    initial={motionOn ? { width: 0 } : false}
                    animate={{ width: `${steps.length ? (doneCount / steps.length) * 100 : 0}%` }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
            </div>

            <AnimatePresence mode="wait" initial={false}>
                {allDone ? (
                    /* Completed */
                    <motion.div
                        key="complete"
                        className="flex flex-col items-center gap-3 py-4 text-center"
                        initial={motionOn ? { opacity: 0, scale: 0.96 } : false}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                    >
                        <motion.span
                            className="flex h-12 w-12 items-center justify-center rounded-full text-white"
                            style={{ background: accentColor }}
                            initial={motionOn ? { scale: 0 } : false}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.1 }}
                        >
                            <Check size={22} />
                        </motion.span>
                        <span className="flex flex-col gap-1">
                            <span className="text-sm font-semibold">{completeTitle}</span>
                            <span className="text-xs text-neutral-500 dark:text-neutral-400">{completeText}</span>
                        </span>
                        {onDismiss && (
                            <button
                                type="button"
                                onClick={onDismiss}
                                className="h-8 rounded-lg border border-neutral-200 dark:border-white/10 px-3 text-xs font-medium hover:bg-neutral-50 dark:hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2"
                                style={ring}
                            >
                                {dismissLabel}
                            </button>
                        )}
                    </motion.div>
                ) : (
                    /* Steps */
                    <motion.ul key="steps" className="-mx-2.5 my-0 flex list-none flex-col gap-0.5 p-0" exit={{ opacity: 0 }}>
                        {steps.map((step, i) => {
                            const isDone = !!done[step.id];
                            const isNext = step.id === nextId;
                            return (
                                <motion.li
                                    key={step.id}
                                    className={`rounded-[10px] px-2.5 transition-colors duration-300 ${isNext ? "bg-neutral-100 dark:bg-white/[0.06]" : ""}`}
                                    initial={motionOn ? { opacity: 0, x: -6 } : false}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.35, delay: motionOn ? 0.1 + i * 0.05 : 0 }}
                                >
                                    <div className="flex min-h-11 items-center gap-3">
                                        {/* Check circle */}
                                        <button
                                            type="button"
                                            onClick={() => toggle(step)}
                                            disabled={!interactive}
                                            aria-pressed={isDone}
                                            aria-label={`${isDone ? "Mark as not done" : "Mark as done"}: ${step.title}`}
                                            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-neutral-300 dark:border-white/20 text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-default dark:focus-visible:ring-offset-[#0c0c0e]"
                                            style={{
                                                ...ring,
                                                background: isDone ? accentColor : "transparent",
                                                borderColor: isDone || isNext ? accentColor : undefined,
                                            }}
                                        >
                                            {isDone && <Check />}
                                        </button>

                                        {/* Title */}
                                        <span
                                            className={`relative flex-1 text-[13px] transition-colors duration-300 ${isDone
                                                ? "text-neutral-500 dark:text-neutral-500"
                                                : isNext
                                                    ? "font-semibold text-neutral-900 dark:text-neutral-100"
                                                    : "text-neutral-700 dark:text-neutral-300"
                                                }`}
                                        >
                                            <span className="relative">
                                                {step.title}
                                                {/* Strike-through that draws across when checked */}
                                                {strikeDone && (
                                                    <motion.span
                                                        className="absolute left-0 top-1/2 h-px w-full origin-left bg-current"
                                                        initial={false}
                                                        animate={{ scaleX: isDone ? 1 : 0 }}
                                                        transition={{ duration: motionOn ? 0.3 : 0, ease: "easeOut" }}
                                                    />
                                                )}
                                            </span>
                                        </span>

                                        {/* Action on the next step */}
                                        {isNext && (
                                            <motion.a
                                                href={step.href ?? "#"}
                                                onClick={(e) => {
                                                    if (!step.href) e.preventDefault();
                                                    onStepAction?.(step);
                                                }}
                                                className="flex h-[30px] items-center rounded-lg bg-neutral-900 dark:bg-white px-3 text-xs font-semibold text-white dark:text-neutral-900 no-underline hover:bg-neutral-800 dark:hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2"
                                                style={ring}
                                                initial={motionOn ? { opacity: 0, scale: 0.9 } : false}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ duration: 0.25 }}
                                            >
                                                {step.actionLabel ?? defaultActionLabel}
                                            </motion.a>
                                        )}
                                    </div>

                                    {/* Description under the next step */}
                                    <AnimatePresence initial={false}>
                                        {showDescription && isNext && step.description && (
                                            <motion.p
                                                className="m-0 overflow-hidden pl-8 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400"
                                                initial={motionOn ? { height: 0, opacity: 0 } : false}
                                                animate={{ height: "auto", opacity: 1, paddingBottom: 12 }}
                                                exit={{ height: 0, opacity: 0, paddingBottom: 0 }}
                                                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                            >
                                                {step.description}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>
                                </motion.li>
                            );
                        })}
                    </motion.ul>
                )}
            </AnimatePresence>
        </motion.div>
    );
}