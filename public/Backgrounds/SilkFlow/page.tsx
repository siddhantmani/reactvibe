"use client"

import SilkFlow from './SilkFlow'

function SilkFlowPreview() {
    return (
        <div>
            <SilkFlow
                accentColor="#8b5cf6"           // Color of the silk strands and their glow
                theme="auto"                    // "auto" follows the .dark class, or force "light" / "dark"

                // Ribbon
                speed={1}                       // 1 = normal, 0.5 = slow, 2 = fast
                direction="left"                // "left" or "right": which way the waves travel along the ribbon
                position={0.53}                 // Vertical center of the ribbon (0 = top, 1 = bottom)
                ribbonWidth={1}                 // How wide the ribbon is (0.3 = thin thread, 2 = wide sheet)
                wave={1}                        // How much it curves up and down (0 = straight band, 2 = big S-curves)
                twist={1}                       // How often it turns over (0 = flat band, 3 = tight twists)
                strandCount={1900}               // How many fine strands make up the ribbon

                // Light
                brightness={1}                  // Overall brightness of the strands (0.2 to 2)
                sheen={1}                       // Bright sheen gliding along the silk (0 = none, 2 = strong)
                showGlow={true}                 // Soft accent haze behind the ribbon
                showSparkles={true}             // Small twinkling points riding the ribbon
                sparkleCount={420}              // How many sparkles

                // Pointer
                interactive={true}              // Moving the pointer parts the strands, tapping sends a ring through the silk
                interactionStrength={1}         // How strongly the silk reacts (0.2 = gentle, 2 = strong)
                interactionWidth={170}          // Width of the area around the pointer, in px
                interactionHeight={170}         // Height of that area in px (taller opens a bigger gap)

                // Finish
                showGrain={true}                // Fine film grain over everything
                showVeil={true}                 // Soft shade behind the center so text stays readable
                backgroundColor={undefined}     // Page color; leave undefined for #fafafa light / #050506 dark

                // Layout
                minHeight={740}                 // Minimum height; the section grows to fit its content
                height={undefined}              // Fixed height, e.g. 760 or "100dvh"
                quality={1.5}                   // Max pixel ratio the canvas draws at (lower = lighter on the GPU)
                paused={false}                  // Freeze the silk on the current frame
                animateIn={true}                // One-time blur-in entrance
                className=""                    // Extra classes for the section
                contentClassName=""             // Extra classes for the content wrapper
            >
                {/* Your hero content sits on top of the silk */}

            </SilkFlow>
        </div>
    )
}

export default SilkFlowPreview