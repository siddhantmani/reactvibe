"use client"

import ParticleDrape from './ParticleDrape'

function ParticleDrapePreview() {
    return (
        <div>
            <ParticleDrape
                accentColor="#a5b4fc"           // Color of the dots; the sheen runs toward white
                theme="auto"                    // "auto" follows the .dark class, or force "light" / "dark"

                // Fabric
                speed={1}                       // 1 = normal, 0.5 = slow drift, 2 = fast
                foldDepth={1}                   // How deep the folds are (0 = flat sheet, 2 = heavy folds)
                twist={1}                       // How much the sheet twists over itself (0 = flat, 2 = a lot)
                size={1}                        // Scale of the sheet (0.5 to 2)
                positionX={0.56}                // Horizontal center of the sheet (0 = left edge, 1 = right edge)
                positionY={0.47}                // Vertical center of the sheet (0 = top edge, 1 = bottom edge)
                columns={300}                   // Dots across the sheet
                rows={160}                      // Dots down the sheet

                // Light
                dotSize={1}                     // Size of each dot (0.5 to 3)
                brightness={1}                  // Overall brightness of the dots (0.2 to 2)
                sheen={1}                       // Bright highlights along the folds (0 = none, 2 = strong)

                // Pointer
                interactive={true}              // Dots move aside around the pointer; a tap sends a ring through the fabric
                interactionRadius={180}         // Size of the area around the pointer, in px
                interactionStrength={1}         // How far the dots move aside (0 to 2)

                // Finish
                showGrain={true}                // Fine film grain over everything
                showVeil={true}                 // Soft shade behind the center so text stays readable
                backgroundColor={undefined}     // Page color; leave undefined for #fafafa light / #050506 dark

                // Layout
                minHeight={740}                 // Minimum height; the section grows to fit its content
                height={undefined}              // Fixed height, e.g. 760 or "100dvh"
                quality={1.5}                   // Max pixel ratio the canvas draws at (lower = lighter on the GPU)
                paused={false}                  // Freeze the fabric on the current frame
                animateIn={true}                // One-time blur-in entrance
                className=""            // Extra classes for the section
                contentClassName=""             // Extra classes for the content wrapper
            >
                {/* Your hero content sits on top of the fabric */}

            </ParticleDrape>
        </div>
    )
}

export default ParticleDrapePreview