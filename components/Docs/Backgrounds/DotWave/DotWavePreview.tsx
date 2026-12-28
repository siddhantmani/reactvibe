"use client"

import DotWave from './DotWave'

function DotWavePreview() {
    return (
        <div>
            <DotWave
                accentColor="#22d3ee"           // Color of the wave crests; the rest of the dots are white (dark) or near-black (light)
                theme="auto"                    // "auto" follows your Tailwind dark mode, or force "light" / "dark"

                // Wave
                speed={1}                       // 1 = normal, 0.5 = calm, 2 = fast
                waveHeight={1}                  // 0 = flat grid, 1 = normal, 2 = big swells
                horizon={0.5}                   // Where the far edge of the grid sits (0.2 to 0.8 of the height from the top)
                rows={66}                       // Rows of dots from the horizon to the bottom edge
                dotGap={4}                      // Space between dots along a row, in px (4 is the smallest)
                dotSize={0.5}                   // Size of the dots (0.5 to 3)
                brightness={1}                  // Overall brightness of the dots (0.2 to 2)
                showCrests={true}               // Paint the tops of the waves in the accent color

                // Ripples
                interactive={true}              // Hover and tap the grid to send ripples across it
                rippleStrength={1}              // How big the ripples are (0.2 = subtle, 2 = big splash)

                // Finish
                showGrain={false}               // Fine film grain over everything
                showVeil={true}                 // Soft shade behind the center so text stays readable
                backgroundColor={undefined}     // Page color; leave undefined for #fafafa light / #050506 dark

                // Layout
                minHeight={740}                 // Minimum height; the section grows to fit its content
                height={undefined}              // Fixed height, e.g. 760 or "100dvh"
                quality={2}                     // Max pixel ratio the canvas draws at (lower = lighter on slower devices)
                paused={false}                  // Freeze the wave on the current frame
                animateIn={true}                // One-time blur-in entrance
                className=""            // Extra classes for the section
                contentClassName=""             // Extra classes for the content wrapper
            >
                {/* Your hero content sits on top of the dots */}

            </DotWave>
        </div>
    )
}

export default DotWavePreview