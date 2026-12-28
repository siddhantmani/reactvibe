"use client"

import Horizon, { defaultFlames, defaultStars } from './Horizon'

function HorizonPreview() {
    return (
        <Horizon
            title="Your next launch starts here"    // Main heading
            description="Motion-first components that make a landing page feel finished on day one."
            accentColor="#a855f7"                   // Glow under the rim and focus ring

            // Actions
            primaryAction={{ label: "Get started", href: "#" }}     // Filled button, null to hide
            secondaryAction={{ label: "See examples", href: "#" }}  // Outline button, null to hide
            showArrow={true}                        // Arrow on the main button (nudges right on hover)

            // Planet & fire
            planetWidth={1400}                      // Width of the planet in px
            rimVisible={140}                        // How much of the planet shows above the bottom edge, in px
            flames={defaultFlames}                  // Fog flames: { color, x, width, style (1–3), duration, delay }
            flameBlur={28}                          // Softness of the fog in px
            stars={defaultStars}                    // Stars: { x, y, duration, delay }, [] to hide
            riseDuration={1.8}                      // Seconds for the planet to rise into place

            // Layout
            minHeight={700}                         // Minimum height of the section in px
            animate={true}                          // Rise, flickering fire, twinkling stars and blur-in text
        />
    )
}

export default HorizonPreview