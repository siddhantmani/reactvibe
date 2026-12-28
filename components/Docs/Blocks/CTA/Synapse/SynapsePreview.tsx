"use client"

import Synapse, { defaultNodes } from './Synapse'

function SynapsePreview() {
    return (
        <Synapse
            eyebrow="Integrations"                  // Small label above the heading, "" to hide
            title="Fits right into your stack"      // Main heading
            description="Connect the tools you already use and keep every workflow in sync."
            accentColor="#c026d3"                   // Centre tile and focus ring
            centerIcon={undefined}                  // SVG path for the centre tile icon, defaults to a stack

            // Actions
            primaryAction={{ label: "Connect your tools", href: "#" }}     // Filled button, null to hide
            secondaryAction={{ label: "See all integrations", href: "#" }} // Outline button, null to hide
            showArrow={true}                        // Arrow on the main button (nudges right on hover)

            // Map
            nodes={defaultNodes}                    // Tools: { id, label, icon (SVG path), x, y, pulse?, ring? } in a 1280 × 600 map
            pulseSpeed={2.6}                        // Seconds for a pulse to reach the centre
            showLabels={true}                       // Tool name appears on hover
            titleFont={undefined}                   // Heading font, defaults to an elegant serif

            // Layout
            minHeight={850}                         // Minimum height of the section in px
            animate={true}                          // Blur-in entrance and travelling pulses
        />
    )
}

export default SynapsePreview