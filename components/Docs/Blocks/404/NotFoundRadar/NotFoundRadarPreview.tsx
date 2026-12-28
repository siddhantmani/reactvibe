"use client"

import NotFoundRadar, { defaultBlips, defaultLinks } from './NotFoundRadar'

function NotFoundRadarPreview() {
    return (
        <NotFoundRadar
            code="404"                              // The number shown
            radarIndex={undefined}                  // Which character the radar replaces, defaults to the middle one
            eyebrow="ERROR 404"                     // Small label above the title, empty to hide
            title="Page not found"                  // Main heading
            description="The page you’re looking for doesn’t exist or has moved. Check the address, or head back home."
            accentColor="#8b5cf6"                   // Beam, blips, label and focus ring

            // Actions
            primaryAction={{ label: "Back to home", href: "/" }}        // Filled button, null to hide
            secondaryAction={{ label: "Search docs", href: "/docs" }}   // Outline button, null to hide
            links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

            // Radar
            sweepSpeed={3}                          // Seconds per full sweep
            blips={defaultBlips}                    // Blips: { angle (0–360 from the top), distance (0–1), size? }
            showRings={true}                        // Dashed inner rings

            // Page
            showGrid={true}                         // Fading dot grid behind everything
            minHeight="70dvh"                      // Height of the page section
            animate={true}                          // Entrance and radar motion
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default NotFoundRadarPreview