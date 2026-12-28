"use client"

import Liquid, { defaultBubbles, defaultLinks } from './Liquid'

function LiquidPreview() {
    return (
        <Liquid
            code="404"                              // The number that fills with water
            eyebrow="ERROR 404"                     // Small label above the title, empty to hide
            title="This page went under"            // Main heading
            description="It sank somewhere between the last update and now. Let’s get you back on dry land."
            accentColor="#10b981"                   // Water colour at the surface (also the label and focus ring)
            deepColor="#10b981"                     // Water colour at the bottom

            // Water
            level={0.45}                            // How full the number is, 0–1
            hoverRise={0.18}                        // How much the water rises when the number is hovered
            waveHeight={14}                         // Height of the waves in px
            waveSpeed={3.4}                         // Seconds per wave cycle (the back wave is slower)
            bubbles={defaultBubbles}                // Bubbles: { x, size, duration, delay }, [] to hide

            // Actions
            primaryAction={{ label: "Back to home", href: "/" }}       // Filled button, null to hide
            secondaryAction={{ label: "Search docs", href: "/docs" }}  // Outline button, null to hide
            links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

            // Page
            showGrid={false}                        // Fading dot grid behind everything
            minHeight="70dvh"                      // Minimum height; the page still grows to fit its content
            height={undefined}                      // Fixed height, e.g. 560 or "70vh"; content scales down to fit
            animate={true}                          // Blur-in entrance, waves and bubbles
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default LiquidPreview