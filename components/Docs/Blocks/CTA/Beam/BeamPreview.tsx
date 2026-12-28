"use client"

import Beam from './Beam'

function BeamPreview() {
    return (
        <Beam
            badge="New in v2.0"                     // Small pill above the title, "" to hide
            title="Ship your next idea this weekend"   // Main heading
            description="Copy a component, paste it in, and it already moves. Spend your time on the product, not the animations."
            accentColor="#ffffff"                   // Beam, badge dot, glow and focus ring

            // Actions
            primaryAction={{ label: "Start building", href: "#" }}   // Filled button, null to hide
            secondaryAction={{ label: "Read the docs", href: "#" }}  // Outline button, null to hide
            showArrow={true}                        // Arrow on the main button (nudges right on hover)

            // Beam
            beamSpeed={5}                           // Seconds per lap around the border
            beamLength={18}                         // How much of the border the beam covers, in % (5–50)
            beamColors={[]}                         // Colours from tail to tip, any number, e.g. ["#22d3ee", "#8b5cf6", "#f472b6"]; [] = accent with a bright tip
            borderWidth={1}                         // Thickness of the border the beam runs along, in px
            speedUpOnHover={true}                   // The beam speeds up while the card is hovered
            showGlow={true}                         // Soft accent glow at the top of the card

            // Layout
            maxWidth={880}                          // Max width of the card in px
            radius={24}                             // Corner radius of the card in px
            animate={true}                          // Blur-in entrance and the moving beam
        />
    )
}

export default BeamPreview