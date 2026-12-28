"use client"

import Filaments from './Filaments'

function FilamentsPreview() {
    return (
        <div>
            <Filaments
                accentColor="#d4d4d8"           // Color of the filaments and their haze; the brightest lines run toward white
                theme="auto"                    // "auto" follows the .dark class, or force "light" / "dark"

                // Canyon
                speed={1}                       // 1 = normal, 0.5 = slow drift, 2 = fast
                direction="up"                  // "up" rises from the bottom like a canyon, "down" hangs from the top
                curve={0.95}                    // How steep the canyon walls are (0 = flat band, 2 = tight U)
                floor={0.1}                     // Height of the canyon floor (0 = at the edge, 0.5 = halfway)
                density={1}                     // How many filaments there are (0.5 to 2)
                turbulence={1}                  // How much they twist and wander (0 = smooth, 2 = wild)
                crossLines={true}               // A second, fainter set of filaments crossing the first
                flowSpeed={1}                   // How fast you fly into the canyon (0 = still, 2 = fast)
                flowDirection="toward"          // "toward" flies into the canyon, "away" pulls back out of it

                // Light
                lineWidth={1}                   // Thickness of the filaments (0.5 to 3)
                brightness={1}                  // Overall brightness (0.2 to 2)
                glow={1}                        // Soft glow around each filament (0 to 2)
                haze={1}                        // Misty light on the canyon floor and walls (0 to 2)

                // Pointer
                interactive={true}              // Filaments bend and light up around the pointer; a tap sends a ring through them
                interactionRadius={220}         // Size of the area around the pointer, in px
                interactionStrength={1}         // How strongly the filaments react (0 to 2)

                // Finish
                showGrain={true}                // Fine film grain over everything
                showVeil={true}                 // Soft shade behind the center so text stays readable
                backgroundColor={undefined}     // Page color; leave undefined for #fafafa light / #050506 dark

                // Layout
                minHeight={740}                 // Minimum height; the section grows to fit its content
                height={undefined}              // Fixed height, e.g. 760 or "100dvh"
                quality={1.5}                   // Max pixel ratio the canvas draws at (lower = lighter on the GPU)
                paused={false}                  // Freeze the filaments on the current frame
                animateIn={true}                // One-time blur-in entrance
                className=""            // Extra classes for the section
                contentClassName=""             // Extra classes for the content wrapper
            >
                {/* Your hero content sits on top of the filaments */}

            </Filaments>
        </div>
    )
}

export default FilamentsPreview