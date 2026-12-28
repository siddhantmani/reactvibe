"use client"

import GoalRing, { defaultSources, defaultStatusLabels } from './GoalRing'

function GoalRingPreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <GoalRing
                title="Q4 signup goal"              // Card title
                icon={undefined}                    // Optional icon before the title
                target={10000}                      // The goal
                sources={defaultSources}            // Breakdown: { id, label, value, color? }, their total is the progress
                accentColor="#4f46e5"               // Ring color (sources without a color use it at decreasing strength)

                // Timeline
                daysLeft={28}                       // Days remaining in the period
                daysTotal={92}                      // Length of the whole period in days
                status="auto"                       // "auto" (from pace), "onTrack", "atRisk", "behind" or "done"
                statusLabels={defaultStatusLabels}  // Text for each status badge

                // Number format
                prefix=""                           // Text before numbers, e.g. "$"
                suffix=""                           // Text after numbers, e.g. "k"
                locale="en-US"                      // Number formatting (thousands separators)
                unitPerDay="/ day"                  // Text after the daily pace in the footer

                // Ring
                ringSize={140}                      // Diameter of the ring in px
                ringThickness={12}                  // Ring stroke width
                segmented={true}                    // One segment per source instead of a single arc
                segmentGap={3}                      // Space between segments in px
                roundedCaps={true}                  // Round ends on the segments
                showPaceMarker={true}               // Tick showing where you should be by today

                // Content
                showLegend={true}                   // Breakdown list next to the ring
                showFooter={true}                   // Days left and the daily pace needed

                // Card
                width={400}                         // Max width of the card in px (shrinks on small screens)
                animate={true}                      // Entrance, ring draw and count-up
                onSourceClick={(source) => console.log(source.label)}
            />
        </div>
    )
}

export default GoalRingPreview