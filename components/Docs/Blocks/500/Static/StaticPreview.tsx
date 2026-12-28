"use client"

import Static, { defaultLinks } from './Static'

function StaticPreview() {
    return (
        <Static
            code="500"                              // The number on the screen
            eyebrow="ERROR 500"                     // Small label above the title, empty to hide
            title="We lost the signal on our end"   // Main heading
            description="Something went wrong while loading this page. It’s not you, it’s us. Give it another try in a moment."
            accentColor="#f43f5e"                   // Label and focus ring
            glitchColors={["#f43f5e", "#22d3ee"]}   // The two colours the number splits into (6-digit hex)

            // Screen
            noiseOpacity={0.32}                     // How strong the static is, 0–1
            noiseSpeed={0.5}                        // Seconds for one loop of static frames (lower = faster)
            showScanlines={true}                    // Fine horizontal lines across the screen
            showRollingBand={true}                  // Bright band rolling down the screen
            glitchEvery={3.2}                       // Seconds between glitches on the number

            // Error details
            errorId={undefined}                     // Optional ID with a copy button; pass error.digest in Next.js
            errorLabel="Error ID"                   // Text before the ID
            showCopy={true}                         // Copy button next to the ID

            // Actions
            onRetry={undefined}                     // Pass Next.js `reset` here; defaults to reloading the page
            retryLabel="Try again"                  // Main button text
            secondaryAction={{ label: "Go home", href: "/" }}   // Outline button, null to hide
            links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

            // Page
            minHeight="70dvh"                      // Minimum height; the page still grows to fit its content
            height={undefined}                      // Fixed height, e.g. 560 or "70vh"; content scales down to fit
            animate={true}                          // Blur-in entrance, static, band and glitch
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default StaticPreview