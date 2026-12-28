"use client"

import Marquee, { defaultRows } from './Marquee'

function MarqueePreview() {
    return (
        <Marquee
            title="Everything you need to launch, in one place"   // Main heading
            description={undefined}                 // Optional line under the heading
            accentColor="#f59e0b"                   // Chip dots, chip hover border and focus ring

            // Actions
            primaryAction={{ label: "Browse components", href: "#" }}  // Filled button, null to hide
            secondaryAction={{ label: "View on GitHub", href: "#" }}   // Outline button, null to hide
            showArrow={true}                        // Arrow on the main button (nudges right on hover)

            // Marquee
            rows={defaultRows}                      // Rows of chips: [[{ label, icon? }, …], …]; rows alternate direction
            speed={40}                              // Seconds for one full loop (each lower row is a little slower)
            rowGap={12}                             // Space between rows in px
            chipGap={12}                            // Space between chips in px
            pauseOnHover={true}                     // A row stops while you hover it
            fadeEdges={true}                        // Rows fade out at the left and right edges
            reverse={false}                         // Start the first row moving right instead of left
            repeat={2}                              // Copies of each row per loop; raise it if short rows leave a gap

            // Layout
            maxWidth={1200}                         // Max width of the content in px
            animate={true}                          // Blur-in entrance and scrolling rows
        />
    )
}

export default MarqueePreview