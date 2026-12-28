"use client"

import OutlineFill from "./OutlineFill"

function OutlineFillPreview() {
    return (
        <div className="flex justify-center items-center text-center h-full">
            <OutlineFill
                text="Loading brilliance"               // The text
                as="h1"                                 // Element to render: "h1", "h2", "p", "span"…
                className="text-7xl font-extrabold tracking-tight"   // Classes for size and weight (bold fonts outline best)

                // Colours
                outlineColor="#a1a1aa"                  // Outline, light mode
                fillColor="#10b981"                     // Fill, light mode
                outlineColorDark="#52525b"              // Outline, dark mode
                fillColorDark="#10b981"                 // Fill, dark mode
                strokeWidth={1.5}                       // Outline thickness in px

                // Fill
                direction="right"                       // "right" (left → right), "left", "up" (bottom → top) or "down"
                progress={undefined}                    // 0–1 to drive the fill yourself, e.g. a loading %; overrides trigger
                trigger="loop"                          // "loop" (fill, hold, empty), "view" (once when seen) or "hover"
                duration={1.6}                          // Seconds to fill
                holdTime={1.2}                          // Seconds it stays full before emptying (loop)

                animate={true}                          // false shows the text fully filled
            />
        </div>
    )
}

export default OutlineFillPreview