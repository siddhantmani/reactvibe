"use client"

import Drift, { defaultDust, defaultLinks } from './Drift'

function DriftPreview() {
    return (
        <Drift
            code="404"                              // The number inside the eclipse
            eyebrow="ERROR 404"                     // Small label above the title, empty to hide
            title="This page drifted out of orbit"  // Main heading
            description="It may have moved, been renamed, or never existed. Let’s get you back on course."
            accentColor="#f4b860"                   // Rim light, glow, dust and horizon

            // Actions
            primaryAction={{ label: "Back to home", href: "/" }}       // Filled button, null to hide
            secondaryAction={{ label: "Browse docs", href: "/docs" }}  // Outline button, null to hide
            links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

            // Eclipse
            eclipseSize={244}                       // Diameter of the eclipse in px (shrinks on small screens)
            rimSpeed={14}                           // Seconds for the rim light to travel once around
            showGlow={true}                         // Soft breathing glow behind the eclipse
            showHorizon={true}                      // Glowing line underneath
            dust={defaultDust}                      // Specks: { x, bottom, size, duration, delay }, [] to hide

            // Page
            showGrid={false}                        // Fading dot grid behind everything
            minHeight="60dvh"                      // Minimum height; the page still grows to fit its content
            height={undefined}                      // Fixed height, e.g. 520 or "70vh" (overrides minHeight)
            animate={true}                          // Blur-in entrance, rim, glow and dust
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default DriftPreview