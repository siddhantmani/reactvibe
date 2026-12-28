"use client"

import Mesh, { defaultCore, defaultLinks, defaultServices } from './Mesh'

function MeshPreview() {
    return (
        <Mesh
            code="500"                              // Used for screen readers ("Error 500: …")
            eyebrow="ERROR 500"                     // Small label above the title, empty to hide
            title="A link in our system broke"      // Main heading
            description="Everything around it is still running, but the part that handles this request isn’t answering. We’re rerouting now."
            accentColor="#ef4444"                   // Broken node, its links, label and focus ring
            healthyColor="#22c55e"                  // Light on healthy services
            degradedColor="#f59e0b"                 // Light on slow services

            // Map
            services={defaultServices}              // Services: { id, label, x, y, status?, latency? }, in a 520 × 250 map
            core={defaultCore}                      // Broken node: { label, status }
            packetSpeed={2.2}                       // Seconds for a packet to try and bounce back
            showPackets={true}                      // Packets travelling toward the broken node
            showPulse={true}                        // Red pulse rippling from the broken node

            // Error details
            errorId={undefined}                     // Optional ID with a copy button; pass error.digest in Next.js
            errorLabel="Error ID"                   // Text before the ID
            showCopy={true}                         // Copy button next to the ID

            // Actions
            onRetry={undefined}                     // Pass Next.js `reset` here; defaults to reloading the page
            retryLabel="Try again"                  // Main button text
            secondaryAction={{ label: "Check status", href: "#" }}   // Outline button, null to hide
            links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

            // Page
            minHeight="70dvh"                      // Minimum height; the page still grows to fit its content
            height={undefined}                      // Fixed height, e.g. 560 or "70vh"; content scales down to fit
            animate={true}                          // Blur-in entrance, packets, flicker and pulse
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default MeshPreview