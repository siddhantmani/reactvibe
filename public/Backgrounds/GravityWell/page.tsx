"use client"

import GravityWell from './GravityWell'

function GravityWellPreview() {
    return (
        <div>
            <GravityWell
                accentColor="#a78bfa"           // Color of the glowing throat and the brightest dots
                theme="auto"                    // "auto" follows the .dark class, or force "light" / "dark"

                // Well
                speed={1}                       // 1 = normal, 0.5 = slow orbit, 2 = fast
                size={1}                        // Scale of the whole well (0.5 to 2)
                offsetY={0}                     // Moves the well up (negative) or down (positive), in px
                ringCount={42}                  // How many rings of dots circle the well
                density={1}                     // How many dots sit on each ring (0.3 = sparse, 2 = dense)
                brightness={100}                  // Overall brightness of the dots and the glow (0.2 = dim, 2 = bright)

                // Streams
                showStreams={true}              // Dots spiralling down into the throat
                streamCount={2600}              // How many spiralling dots
                twinkle={true}                  // Dots flash softly as they orbit

                // Glow
                showCore={true}                 // The glowing throat at the bottom of the well
                coreIntensity={1}               // Brightness of the throat glow (0 to 2)
                quietCenter={true}              // Dims the dots behind the middle so text stays readable

                // Pointer
                interactive={true}              // The well tilts toward the pointer; a tap drops a ring of light into it
                tilt={1}                        // How far it tilts with the pointer (0 = none, 2 = a lot)
                pulseStrength={1}               // Brightness of the ring a tap sends in (0 to 2)

                // Finish
                showGrain={true}                // Fine film grain over everything
                showVeil={true}                 // Soft shade behind the center so text stays readable
                backgroundColor={undefined}     // Page color; leave undefined for #fafafa light / #050506 dark

                // Layout
                minHeight={740}                 // Minimum height; the section grows to fit its content
                height={undefined}              // Fixed height, e.g. 760 or "100dvh"
                quality={1.5}                   // Max pixel ratio the canvas draws at (lower = lighter on the GPU)
                paused={false}                  // Freeze the well on the current frame
                animateIn={true}                // One-time blur-in entrance
                className=""                    // Extra classes for the section
                contentClassName=""             // Extra classes for the content wrapper
            >
                {/* Your hero content sits above the well */}

            </GravityWell>
        </div>
    )
}

export default GravityWellPreview