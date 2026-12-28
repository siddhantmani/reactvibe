"use client"

import ConversionFunnel, { defaultPeriods, defaultStages } from './ConversionFunnel'

function ConversionFunnelPreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <ConversionFunnel
                title="Signup funnel"               // Card title
                icon={undefined}                    // Optional icon before the title
                stages={defaultStages}              // Stages: { id, label, value, color? }, used when `periods` isn't passed
                periods={defaultPeriods}            // Optional tabs: { id, stages }, leave undefined to show a single period
                defaultPeriod="30d"                 // Tab selected on load
                periodLabel="Last 30 days"          // Badge in the header when there are no tabs
                accentColor="#ea580c"               // Bar color (stages without a color use it at decreasing strength)

                // Bars
                variant="bars"                      // "bars" (left-aligned) or "funnel" (centered, funnel shape)
                barHeight={22}                      // Bar thickness in px
                barRadius={6}                       // Bar corner radius
                minBarWidth={4}                     // Smallest bar width in %, so tiny stages stay visible

                // Numbers
                locale="en-US"                      // Number formatting
                prefix=""                           // Text before values, e.g. "$"
                suffix=""                           // Text after values

                // Content
                showDropOff={true}                  // −74% between stages, and "18,350 dropped off" on hover
                highlightBiggestDrop={true}         // Tags the stage that loses the most people
                biggestDropLabel="Biggest drop"     // Text of that tag
                showFooter={true}                   // Overall conversion at the bottom
                footerLabel="Overall conversion"    // Footer text

                // Card
                width={420}                         // Max width of the card in px (shrinks on small screens)
                animate={true}                      // Entrance, bars growing and count-up
                onStageClick={(stage, index) => console.log(index, stage.label)}
                onPeriodChange={(period) => console.log(period.id)}
            />
        </div>
    )
}

export default ConversionFunnelPreview