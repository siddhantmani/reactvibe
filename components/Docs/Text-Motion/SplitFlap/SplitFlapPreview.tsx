"use client"

import SplitFlap, { defaultCharset, defaultWords } from './SplitFlap'

function SplitFlapPreview() {
    return (
        <div className='flex justify-center items-center h-full'>
            <SplitFlap
                words={defaultWords}                    // Messages shown one after another (shown in capitals)
                tiles={0}                               // Number of tiles, 0 = fit the longest word
                align="left"                            // Where shorter words sit: "left", "center" or "right"

                // Look
                textColor="#fbbf24"                     // Letter colour
                tileColor="#1c1c1f"                     // Top half of each tile
                tileColorBottom="#141416"               // Bottom half of each tile
                tileSize={84}                           // Tile width in px on wide screens (height is 1.38×)
                gap={8}                                 // Space between tiles in px
                radius={10}                             // Tile corner radius in px
                fontFamily={undefined}                  // Defaults to JetBrains Mono, then the system monospace

                // Motion
                charset={defaultCharset}                // Order the letters flip through
                flipSpeed={70}                          // Milliseconds per flip
                stagger={90}                            // Milliseconds between neighbouring tiles starting
                maxFlips={10}                           // Most flips a tile makes to reach its letter
                interval={2.5}                          // Seconds each word stays once settled
                loop={true}                             // false stops on the last word
                startOnView={true}                      // Wait until the board scrolls into view

                animate={true}                          // false shows the first word with no flipping
            />
        </div>
    )
}

export default SplitFlapPreview