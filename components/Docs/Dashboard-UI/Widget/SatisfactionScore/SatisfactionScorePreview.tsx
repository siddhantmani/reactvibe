"use client"

import SatisfactionScore, { defaultGroups, defaultRatings } from './SatisfactionScore'

function SatisfactionScorePreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <SatisfactionScore
                title="Customer satisfaction"       // Card title
                icon={undefined}                    // Optional icon before the title
                groups={defaultGroups}              // Promoters, passives, detractors: { id, label, count, range, color }
                ratings={defaultRatings}            // Score words: { min, label, color }, e.g. 30+ = "Great"
                previousScore={42}                  // Last period's score, shows "▲ 6 pts" (undefined to hide)
                scoreLabel="NPS"                    // Text under the score
                responsesLabel="responses"          // Word after the response count
                locale="en-US"                      // Number formatting

                // Gauge
                gaugeWidth={200}                    // Gauge width in px
                gaugeThickness={14}                 // Gauge stroke width
                showMarker={true}                   // Dot that travels to the score
                showRating={true}                   // "Great" / "Excellent" next to the score

                // Breakdown
                showBreakdown={true}                // Split bar and percentages
                barHeight={10}                      // Split bar thickness in px

                // Card
                width={380}                         // Max width of the card in px (shrinks on small screens)
                animate={true}                      // Entrance, gauge filling and count-up
                onGroupClick={(group) => console.log(group.label)}
            />
        </div>
    )
}

export default SatisfactionScorePreview