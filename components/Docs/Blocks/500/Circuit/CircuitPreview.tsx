"use client"

import Circuit, { defaultLinks } from './Circuit'

function CircuitPreview() {
    return (
        <Circuit
            code="500"                              // Used for screen readers ("Error 500: …")
            eyebrow="ERROR 500"                     // Small label above the title, empty to hide
            title="Something went wrong"            // Main heading
            description="We hit an unexpected error on our side. Our team has been notified, and trying again usually works."
            accentColor="#ef4444"                   // Pulse, sparks, label and focus ring
            sparkColor="#fca5a5"                    // Lighter colour mixed into the sparks

            // Circuit
            breakLabel="connection lost"            // Text under the break, "" to hide
            pulseSpeed={2.2}                        // Seconds for the pulse to reach the break
            showSparks={true}                       // Sparks flicker when the pulse hits the gap

            // Error details
            errorId="7f3a-92c1"                     // Shown with a copy button; pass error.digest in Next.js, "" to hide
            showCopy={true}                         // Copy button next to the error ID

            // Actions
            onRetry={undefined}                     // Pass Next.js `reset` here; defaults to reloading the page
            retryLabel="Try again"                  // Main button text
            secondaryAction={{ label: "Go home", href: "/" }}   // Outline button, null to hide
            links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

            // Page
            showGrid={true}                         // Fading dot grid behind everything
            minHeight="70dvh"                      // Minimum height; the page still grows to fit its content
            height={undefined}                      // Fixed height, e.g. 560 or "70vh"; content scales down to fit
            animate={true}                          // Blur-in entrance, pulse and sparks
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default CircuitPreview