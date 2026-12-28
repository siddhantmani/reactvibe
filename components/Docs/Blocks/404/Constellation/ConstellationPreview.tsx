"use client"

import Constellation, { defaultLinks, defaultStars } from './Constellation'

function ConstellationPreview() {
    return (
        <Constellation
            code="404"                              // Any digits 0–9; each is drawn as a constellation
            eyebrow="ERROR 404"                     // Small label above the title, empty to hide
            title="Lost among the stars"            // Main heading
            description="We traced every path we know, but this one doesn’t lead anywhere. Pick a familiar star to head home."
            accentColor="#a5b4fc"                   // Constellation lines, label and focus ring

            // Sky
            stars={defaultStars}                    // Background stars: { x, y, r, duration, delay }, [] to hide
            drawSpeed={8}                           // Seconds for one draw → hold → fade cycle
            loop={true}                             // Keep redrawing, or false to draw once and stay
            lineWidth={1.2}                         // Thickness of the constellation lines
            starSize={2.6}                          // Size of the stars on each digit

            // Actions
            primaryAction={{ label: "Back to home", href: "/" }}       // Filled button, null to hide
            secondaryAction={{ label: "Browse docs", href: "/docs" }}  // Outline button, null to hide
            links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

            // Page
            minHeight="70dvh"                      // Minimum height; the page still grows to fit its content
            height={undefined}                      // Fixed height, e.g. 560 or "70vh"; content scales down to fit
            animate={true}                          // Blur-in entrance, drawing lines and twinkling stars
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default ConstellationPreview