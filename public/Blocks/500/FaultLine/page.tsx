"use client"

import FaultLine, { defaultLinks, defaultSpike } from './FaultLine'

function FaultLinePreview() {
    return (
        <FaultLine
            code="500"                              // The big outlined number
            eyebrow="ERROR 500"                     // Small label above the title, empty to hide
            title="Something broke on our end"      // Main heading
            description="Our servers hit an unexpected error. We’ve been alerted and are already looking into it."
            accentColor="#f87171"                   // Monitoring line, label and focus ring

            // Line
            spike={defaultSpike}                    // Shape of the burst: [x, y] steps, y up is negative
            lineSpeed={4.5}                         // Seconds for the burst to cross once
            lineWidth={2}                           // Thickness of the line

            // Glitch
            showGlitch={true}                       // The number glitches every few seconds
            glitchEvery={3.4}                       // Seconds between glitches
            glitchColors={["#f43f5e", "#22d3ee"]}   // The two colours the number splits into

            // Error details
            errorId="7f3a-92c1"                     // Shown with a copy button; pass error.digest in Next.js, "" to hide
            errorLabel="Incident ID"                // Text before the ID
            showCopy={true}                         // Copy button next to the ID

            // Actions
            onRetry={undefined}                     // Pass Next.js `reset` here; defaults to reloading the page
            retryLabel="Try again"                  // Main button text
            secondaryAction={{ label: "Go home", href: "/" }}   // Outline button, null to hide
            links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

            // Page
            minHeight="100dvh"                      // Minimum height; the page still grows to fit its content
            height={undefined}                      // Fixed height, e.g. 560 or "70vh"; content scales down to fit
            animate={true}                          // Blur-in entrance, moving line and glitch
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default FaultLinePreview