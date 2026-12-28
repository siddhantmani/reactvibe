"use client"

import WarpBurst from './WarpBurst'

function WarpBurstPreview() {
    return (
        <div>
            <WarpBurst
                accentColor="#c084fc"           // Color of the streaks and the glow they fan out of
                theme="auto"                    // "auto" follows the .dark class, or force "light" / "dark"

                // Burst
                speed={1}                       // 1 = normal, 0.5 = slow drift, 2 = fast
                origin="bottom"                 // "bottom", "center" or "top": where the streaks shoot out from
                flow="out"                      // "out" bursts out of the origin, "in" pulls everything into it
                spread={1}                      // How wide the fan opens (0.2 = narrow jet, 1 = full fan)
                streakCount={3200}              // How many streaks fly at once
                streakLength={1}                // Length of the streaks (0.3 = short dashes, 3 = long trails)
                streakWidth={1}                 // Thickness of the streaks (0.5 to 3)
                brightness={1}                  // Overall brightness of the streaks (0.2 to 2)

                // Glow
                showGlow={true}                 // The glowing fan of light at the origin
                glowIntensity={1}               // Brightness of that glow (0 to 2)

                // Pointer
                interactive={true}              // Leans toward the pointer; tap or hold for warp speed
                steer={0}                       // How far the burst leans toward the pointer (0 to 2)
                boostStrength={1}               // How hard a tap or hold speeds it up (0 to 2)
                pointerWind={false}              // Moving the pointer blows through the streaks like wind over water
                windStrength={1}                // How far the streaks get pushed (0 = none, 2 = a gust)
                windRadius={200}                // Size of the area the pointer disturbs, in px

                // Finish
                showGrain={true}                // Fine film grain over everything
                showVeil={true}                 // Soft shade behind the center so text stays readable
                backgroundColor={undefined}     // Page color; leave undefined for #fafafa light / #050506 dark

                // Layout
                minHeight={740}                 // Minimum height; the section grows to fit its content
                height={undefined}              // Fixed height, e.g. 760 or "100dvh"
                quality={1.5}                   // Max pixel ratio the canvas draws at (lower = lighter on the GPU)
                paused={false}                  // Freeze the burst on the current frame
                animateIn={true}                // One-time blur-in entrance
                className=""                    // Extra classes for the section
                contentClassName=""             // Extra classes for the content wrapper
            >
                {/* Your hero content sits on top of the burst */}

            </WarpBurst>
        </div>
    )
}

export default WarpBurstPreview