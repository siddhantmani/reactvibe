"use client"

import OutlineFill from "./OutlineFill"

function Page() {
    return (
        <OutlineFill
            text="Loading brilliance"               // The text
            as="h1"                                 // Element to render: "h1", "h2", "p", "span"…
            className="text-6xl font-extrabold tracking-tight"   // Classes for size and weight (bold fonts outline best)

            // Colours
            outlineColor="#a1a1aa"                  // Outline, light mode
            fillColor="#0891b2"                     // Fill, light mode
            outlineColorDark="#52525b"              // Outline, dark mode
            fillColorDark="#22d3ee"                 // Fill, dark mode
            strokeWidth={1.5}                       // Outline thickness in px

            // Fill
            direction="right"                       // "right" (left → right), "left", "up" (bottom → top) or "down"
            progress={undefined}                    // 0–1 to drive the fill yourself, e.g. a loading %; overrides trigger
            trigger="loop"                          // "loop" (fill, hold, empty), "view" (once when seen) or "hover"
            duration={1.6}                          // Seconds to fill
            holdTime={1.2}                          // Seconds it stays full before emptying (loop)

            animate={true}                          // false shows the text fully filled
        />
    )
}

export default Page