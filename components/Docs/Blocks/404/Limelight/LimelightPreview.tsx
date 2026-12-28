"use client"

import Limelight, { defaultLinks } from './Limelight'

function LimelightPreview() {
    return (
        <Limelight
            code="404"                              // The number on stage
            eyebrow="ERROR 404"                     // Small label above the title, empty to hide
            title="Nothing on this stage"           // Main heading
            description="We looked everywhere the light could reach. The page you wanted has left the building."
            accentColor="#fde68a"                   // Label and focus ring
            lightColor="255, 247, 230"              // Beam and lit-number colour in dark mode as "r, g, b" (warm white)
            lightModeColor="28, 25, 23"             // Beam and lit-number colour in light mode as "r, g, b" (near black)

            // Light
            swaySpeed={7}                           // Seconds for the beam to swing there and back
            swayAngle={9}                           // Degrees the beam swings each way
            beamWidth={60}                          // Width of the beam in degrees
            showFog={true}                          // Drifting mist inside the beam
            showFloor={true}                        // Pool of light and floor line under the number

            // Actions
            primaryAction={{ label: "Back to home", href: "#" }}                  // Filled button, null to hide
            secondaryAction={{ label: "See what’s new", href: "#" }}     // Outline button, null to hide
            links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

            // Page
            minHeight="70dvh"                      // Minimum height; the page still grows to fit its content
            height={undefined}                      // Fixed height, e.g. 560 or "70vh"; content scales down to fit
            animate={true}                          // Blur-in entrance, swinging beam and fog
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default LimelightPreview