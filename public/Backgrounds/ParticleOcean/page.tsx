"use client"

import ParticleOcean from './ParticleOcean'

function ParticleOceanPreview() {
    return (
        <div>
            <ParticleOcean
                accentColor="#22d3ee"           // Tint of the water, the horizon line and its glow
                theme="auto"                    // "auto" follows the .dark class, or force "light" / "dark"

                // Sea
                speed={1}                       // 1 = normal, 0.5 = calm, 2 = fast
                waveHeight={1}                  // 0 = flat water, 1 = normal swell, 2 = rough sea
                horizon={0.1}                  // Where the horizon sits, 0.05 to 0.95 of the height from the top
                particleCount={64000}           // How many dots make up the sea
                particleSize={0.1}                // Dot size (0.2 = very fine, 2 = chunky)

                // Ripples
                interactive={true}              // Hover and tap the water to send ripples across it
                rippleStrength={0.2}              // How big the ripples are (0.2 = subtle, 2 = big splash)

                // Moonlight
                showMoonPath={true}             // Bright path of glints on the water
                moonlight={3}                   // Brightness of the glints (0 to 2)
                moonPosition={0}                // -1 = left, 0 = center, 1 = right

                // Horizon
                showHorizonLine={false}          // Thin accent line along the horizon
                showHorizonGlow={false}          // Soft glow rising off the horizon

                // Finish
                showGrain={true}                // Fine film grain over everything
                showVeil={true}                 // Soft shade behind the center so text stays readable
                backgroundColor={undefined}     // Page color; leave undefined for #fafafa light / #050506 dark

                // Layout
                minHeight={740}                 // Minimum height; the section grows to fit its content
                height={undefined}              // Fixed height, e.g. 760 or "100dvh"
                quality={1.5}                   // Max pixel ratio the canvas draws at (lower = lighter on the GPU)
                paused={false}                  // Freeze the sea on the current frame
                animateIn={true}                // One-time blur-in entrance
                className=""                    // Extra classes for the section
                contentClassName=""             // Extra classes for the content wrapper
            >
                {/* Your hero content sits in the sky above the sea */}

            </ParticleOcean>
        </div>
    )
}

export default ParticleOceanPreview