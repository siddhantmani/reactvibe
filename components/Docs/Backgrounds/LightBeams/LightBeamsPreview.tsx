"use client"

import LightBeams from './LightBeams'

function LightBeamsPreview() {
    return (
        <div>
            <LightBeams
                accentColor="#ffffff"           // Color of the beams and the dust they light up
                theme="dark"                    // "auto" follows the .dark class, or force "light" / "dark"

                // Beams
                speed={1}                       // 1 = normal, 0.5 = half speed, 2 = double
                intensity={1}                   // Brightness of the beams (0.2 = faint, 2 = strong)
                spread={1}                      // How wide the beams fan out (0.4 = narrow spotlight, 1.6 = wide)
                softness={0.6}                  // 0 = crisp rays, 1 = wide misty rays
                wind={0}                        // How much the rays sway and bend (0 = still, 2 = gusty)

                // Source (the bright bar the light comes from)
                showSource={true}               // Show the bar along the top edge
                sourceWidth={0.1}               // How far the bar reaches (0.05 = small lamp, 0.5 = full width)
                sourceIntensity={0.1}           // Brightness of the bar (0 to 2)
                sourceThickness={5}             // Thickness of its glow (0.5 = thin line, 2 = thick)

                // Dust
                showDust={true}                 // Specks floating through the light
                dustCount={5400}                // How many specks

                // Pointer
                interactive={true}              // Moving the cursor pushes the dust; a tap also ripples the rays
                interactionRadius={180}         // Size of the area around the cursor that it disturbs, in px
                interactionStrength={1}         // How strongly the cursor and taps push the dust and rays (0.2 to 3)

                // Finish
                showGrain={true}                // Fine film grain over everything
                showVeil={true}                 // Soft shade behind the center so text stays readable
                backgroundColor={undefined}     // Page color; leave undefined for #fafafa light / #050506 dark

                // Layout
                minHeight={740}                 // Minimum height; the section grows to fit its content
                height={undefined}              // Fixed height, e.g. 760 or "100dvh"
                quality={1.5}                   // Max pixel ratio the canvas draws at (lower = lighter on the GPU)
                paused={false}                  // Freeze the beams on the current frame
                animateIn={true}                // One-time blur-in entrance
                className=""                    // Extra classes for the section
                contentClassName=""             // Extra classes for the content wrapper
            >
                {/* Your hero content sits on top of the beams */}

            </LightBeams>
        </div>
    )
}

export default LightBeamsPreview