"use client"

import FlowField from './FlowField'

function FlowFieldPreview() {
    return (
        <div>
            <FlowField
                accentColor="#10b981"           // Color of the highlighted streams; the rest are white (dark) or near-black (light)
                theme="auto"                    // "auto" follows your Tailwind dark mode, or force "light" / "dark"

                // Flow
                speed={1}                       // How fast the particles travel (0 to 3)
                flowSpeed={1}                   // How fast the field itself slowly turns (0 = frozen paths)
                flowScale={1}                   // Size of the swirls (0.5 = many small, 2 = a few large)
                particleCount={700}             // Number of particles drawing lines (100 to 3000)
                trailLength={1}                 // How long the trails linger (0.3 = short, 3 = long)
                lineWidth={1}                   // Thickness of the lines (0.3 to 3)
                accentShare={0.28}              // Share of streams in the accent color (0 to 1)
                brightness={1}                  // Overall brightness of the lines (0.2 to 2)

                // Pointer
                interactive={true}              // The pointer stirs the flow, and a tap pushes the lines outward
                interactionRadius={160}         // Size of the area around the pointer that stirs the flow, in px
                interactionStrength={1}         // How strongly the pointer bends the flow (0.2 to 3)

                // Finish
                showGrain={false}               // Fine film grain over everything
                showVeil={true}                 // Soft shade behind the center so text stays readable
                backgroundColor={undefined}     // Page color; leave undefined for #fafafa light / #050506 dark

                // Layout
                minHeight={740}                 // Minimum height; the section grows to fit its content
                height={undefined}              // Fixed height, e.g. 760 or "100dvh"
                quality={2}                     // Max pixel ratio the canvas draws at (lower = lighter on slower devices)
                paused={false}                  // Freeze the flow on the current frame
                animateIn={true}                // One-time blur-in entrance
                className=""            // Extra classes for the section
                contentClassName=""             // Extra classes for the content wrapper
            >
                {/* Your hero content sits on top of the lines */}

            </FlowField>
        </div>
    )
}

export default FlowFieldPreview