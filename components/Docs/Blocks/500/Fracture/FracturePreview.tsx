"use client"

import Fracture, { defaultLinks, defaultSlices } from './Fracture'

function FracturePreview() {
    return (
        <Fracture
            code="500"                              // The number that splits apart
            eyebrow="ERROR 500"                     // Small label above the title, empty to hide
            title="Something came apart on our side"   // Main heading
            description="An unexpected error split this request in two. We’ve been alerted and are putting it back together."
            accentColor="#f43f5e"                   // Seam glow, label and focus ring

            // Fracture
            slices={defaultSlices}                  // Slices: { from, to, offset, delay }, from/to as % of the number's height
            splitSpeed={5}                          // Seconds for one split → hold → rejoin cycle
            showSeams={true}                        // Glowing lines in the gaps while it's split
            splitOnHover={true}                     // Hovering the number holds it apart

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
            animate={true}                          // Blur-in entrance and the split animation
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default FracturePreview