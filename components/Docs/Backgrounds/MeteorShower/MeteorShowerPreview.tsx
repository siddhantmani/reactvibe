"use client"

import MeteorShower from './MeteorShower'

function MeteorShowerPreview() {
    return (
        <div>
            <MeteorShower
                accentColor="#da32e3"           // Color of the meteor tails and their glow
                theme="auto"                    // "auto" follows the .dark class, or force "light" / "dark"

                // Meteors
                speed={1}                       // 1 = normal, 0.5 = slow drift, 2 = fast
                meteorCount={370}               // How many meteors are in the sky at once
                direction="left"                // "left" or "right": which way the meteors travel sideways
                flow="down"                     // "down" falls from the top, "up" rises from the bottom
                angle={80}                      // How steep the path is, in degrees (5 to 175; 90 = straight up or down)
                curve={0}                       // How much their paths bend (0 = straight lines, 2 = strong arc)
                tailLength={0.3}                // Length of the tails (0.05 = specks, 3 = long streaks)
                meteorSize={1}                  // Thickness of the tails and size of the heads (0.5 to 2)
                brightness={1}                  // Overall brightness of the meteors (0.2 to 2)
                showHeads={true}                // Glowing heads at the front of each meteor
                showTrailGlow={true}            // Soft wide glow around each tail

                // Stars
                showStars={true}                // Still stars in the background
                starCount={650}                 // How many stars
                twinkle={true}                  // Stars gently brighten and dim

                // Finish
                showCornerGlow={true}           // Soft accent glow in the corner the meteors come from
                showGrain={true}                // Fine film grain over everything
                showVeil={false}                // Dark shade behind the center so text stays readable
                backgroundColor={undefined}     // Page color; leave undefined for #fafafa light / #050506 dark

                // Layout
                minHeight={740}                 // Minimum height; the section grows to fit its content
                height={undefined}              // Fixed height, e.g. 760 or "100dvh"
                quality={1.5}                   // Max pixel ratio the canvas draws at (lower = lighter on the GPU)
                paused={false}                  // Freeze the sky on the current frame
                animateIn={true}                // One-time blur-in entrance
                className=""                    // Extra classes for the section
                contentClassName=""             // Extra classes for the content wrapper
            >
                {/* Your hero content sits on top of the meteor shower */}

            </MeteorShower>
        </div>
    )
}

export default MeteorShowerPreview