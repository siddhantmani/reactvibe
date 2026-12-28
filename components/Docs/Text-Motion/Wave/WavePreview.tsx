"use client"

import Wave from './Wave'

function WavePreview() {
    return (
        <div className='flex justify-center items-center h-full text-center'>
            <Wave
                text="Riding the wave"                  // The text
                as="h1"                                 // Element to render: "h1", "h2", "p", "span"…
                className="text-7xl font-bold tracking-tight"   // Classes for size, weight and colour

                // Wave
                height={0.22}                           // How high each letter rises, in em (scales with the text)
                duration={0.9}                          // Seconds for one letter's rise and fall
                stagger={0.07}                          // Seconds between neighbouring letters
                pause={0.6}                             // Seconds of rest between waves
                waveStyle="smooth"                      // "smooth" (gentle swell) or "bounce" (springy hop with a squash)
                peakColor=""                            // Colour a letter takes at the top, e.g. "#38bdf8"; "" = no change
                direction="right"                       // Which way the wave travels: "right" or "left"

                // When it plays
                trigger="loop"                          // "loop", "view" (once when seen) or "hover"

                animate={true}                          // false shows the text still
            />
        </div>
    )
}

export default WavePreview