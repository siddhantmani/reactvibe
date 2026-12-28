"use client"

import Flip from './Flip'

function FlipPreview() {
    return (
        <div className='flex justify-center items-center text-center h-full'>
            <Flip
                text="Flip into view"                   // The text
                as="h1"                                 // Element to render: "h1", "h2", "p", "span"…
                className="text-7xl font-bold tracking-tight"   // Classes for size, weight and colour

                // Flip
                splitBy="char"                          // "char" (each letter flips) or "word" (each word flips)
                axis="x"                                // "x" (lifts up like a card) or "y" (turns like a door)
                angle={90}                              // Starting angle in degrees (90 = lying flat)
                hinge="bottom"                          // Where pieces pivot: "bottom", "center" or "top" (axis "x")
                perspective={600}                       // 3D depth in px, lower = stronger
                duration={0.7}                          // Seconds for one piece to flip
                stagger={0.05}                          // Seconds between pieces
                delay={0.1}                             // Seconds before the first piece
                spring={true}                           // A little overshoot as each piece lands

                // When it plays
                trigger="view"                          // "view" (once when seen), "loop" (in, hold, away, repeat) or "hover" (replays on hover)
                holdTime={2}                            // Seconds the text stays before flipping away (loop)

                animate={true}                          // false shows the text with no flip
            />
        </div>
    )
}

export default FlipPreview