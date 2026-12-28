"use client"

import BrokenPath, { defaultLinks } from './BrokenPath'

function BrokenPathPreview() {
    return (
        <BrokenPath
            code="404"                              // The number shown (hover a digit for a dashed outline)
            eyebrow="ERROR 404"                     // Small label above the title, empty to hide
            title="The trail ends here"             // Main heading
            description="The last step of this link doesn’t exist anymore. Try a page one level up, or start again from home."
            accentColor="#f97316"                   // Walker, missing step, label and focus ring

            // Trail
            crumbs={undefined}                      // Leave undefined to build it from the real URL, or pass [{ label, href?, missing? }]
            useRealPath={false}                     // false on the docs page; set true on your real 404 to read the broken URL
            walkSpeed={3.6}                         // Seconds for the walker to reach the gap and fall
            showWalker={true}                       // The glowing dot walking the trail

            // Digits
            dashWeight={0.9}   // Thickness of the dashed outline when a digit is hovered
            dashLength={3}   // Length of each dash when a digit is hovered

            // Actions
            primaryAction={undefined}               // Leave undefined for "Go up one level" (links to the last real step), null to hide
            secondaryAction={{ label: "Back to home", href: "/" }}   // Outline button, null to hide
            links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

            // Page
            showGrid={true}                         // Fading dot grid behind everything
            minHeight={100}                      // Minimum height; the page still grows to fit its content
            height={700}                   // Fixed height, e.g. 560 or "70vh" (overrides minHeight)

            animate={true}                          // Blur-in entrance and the walker
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default BrokenPathPreview