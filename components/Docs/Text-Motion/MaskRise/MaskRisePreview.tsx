"use client"

import MaskRise from "./MaskRise"

function MaskRisePreview() {
    return (
        <div className="flex justify-center items-center h-full text-center">
            <MaskRise
                text="Every word rises into place"      // The text
                as="h1"                                 // Element to render: "h1", "h2", "p", "span"…
                className="text-7xl font-bold tracking-tight"   // Classes for size, weight and colour

                // Reveal
                splitBy="word"                          // "word" (each word rises) or "char" (each letter rises)
                direction="up"                          // "up" (rise from below) or "down" (drop from above)
                duration={0.8}                          // Seconds for one piece to rise
                stagger={0.08}                          // Seconds between pieces (try 0.03 with "char")
                delay={0.1}                             // Seconds before the first piece
                blur={false}                            // Pieces sharpen from a slight blur as they rise
                rotate={false}                          // Pieces tilt slightly as they rise, then straighten

                // When it plays
                trigger="view"                          // "view" (once when seen), "loop" (in, hold, out, repeat) or "hover" (replays on hover)
                holdTime={2}                            // Seconds the text stays before rising out (loop only)

                animate={true}                          // false shows the text with no reveal
            />
        </div>
    )
}

export default MaskRisePreview