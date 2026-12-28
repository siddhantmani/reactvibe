"use client"

import Satin from './Satin'

function SatinPreview() {
    return (
        <div>
            <Satin
                accentColor="#f472b6"           // Color of the silk; dark mode deepens it, light mode makes it a pale pearl
                theme="auto"                    // "auto" follows the .dark class, or force "light" / "dark"

                // Fabric
                speed={1}                       // 1 = normal, 0.5 = slow drift, 2 = fast
                foldSize={1}                    // Size of the folds (0.5 = many small folds, 2 = a few large ones)
                foldDepth={1}                   // How deep the folds and creases are (0.3 to 2)
                angle={0}                       // Direction the folds run, in degrees

                // Light
                brightness={1}                  // Overall brightness (0.2 to 2)
                gloss={1}                       // Sharp glossy highlights on the fold tops (0 to 2)
                sheen={1}                       // Soft silky sheen running along the folds (0 to 2)
                vignette={1}                    // Darkening toward the edges (0 = none, 1 = normal)

                // Pointer
                interactive={true}              // The light follows the pointer; a tap drops a ripple into the fabric
                lightFollow={1}                 // How far the light swings with the pointer (0 to 2)
                rippleStrength={1}              // How strong the tap ripple is (0 to 2)

                // Finish
                showGrain={true}                // Fine film grain over everything
                showVeil={true}                 // Soft shade behind the center so text stays readable
                backgroundColor={undefined}     // Page color shown before the satin draws; leave undefined for #fafafa light / #050506 dark

                // Layout
                minHeight={740}                 // Minimum height; the section grows to fit its content
                height={undefined}              // Fixed height, e.g. 760 or "100dvh"
                quality={1.5}                   // Max pixel ratio the canvas draws at (lower = lighter on the GPU)
                paused={false}                  // Freeze the satin on the current frame
                animateIn={true}                // One-time blur-in entrance
                className=""            // Extra classes for the section
                contentClassName=""             // Extra classes for the content wrapper
            >
                {/* Your hero content sits on top of the satin */}

            </Satin>
        </div>
    )
}

export default SatinPreview