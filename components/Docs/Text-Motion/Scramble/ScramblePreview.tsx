"use client"

import Scramble, { defaultGlyphs } from './Scramble'

function ScramblePreview() {
    return (
        <div className='flex justify-center items-center h-full text-center'>
            <Scramble
                text="Decrypting the future"           // The text that resolves
                as="h1"                                 // Element to render: "h1", "h2", "p", "span"…
                className="text-7xl font-bold tracking-tight"   // Classes for the text (size, weight, colour)

                // Scramble
                glyphs={defaultGlyphs}                  // Characters shown while scrambling
                speed={14}                              // Letters settled per second
                scrambleTime={0.3}                      // Seconds of pure scrambling before letters start to settle
                flickerRate={50}                        // Milliseconds between glyph changes
                direction="left"                        // Settle order: "left", "right", "center" or "random"
                scrambleColor=""                        // Colour of unsettled letters, "" = same as the text

                // When it plays
                trigger="view"                          // "view", "mount", "hover" or "loop"
                delay={0.2}                             // Seconds before it starts
                loopDelay={2.5}                         // Seconds between loops (trigger "loop")
                onComplete={() => console.log('resolved')}

                animate={true}                          // false shows the plain text with no effect
            />
        </div>
    )
}

export default ScramblePreview