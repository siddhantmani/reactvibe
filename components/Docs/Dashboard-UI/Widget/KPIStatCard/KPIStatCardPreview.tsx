"use client"

import KpiStatCard, { defaultPeriods } from './KpiStatCard'

function KpiStatCardPreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <KpiStatCard
                title="Active users"                // Card title
                icon={undefined}                    // Optional icon before the title
                periods={defaultPeriods}            // Tabs: { id, value, previous, points, pointLabels?, comparison? }, add one and a tab appears
                defaultPeriod="30d"                 // Tab selected on load
                accentColor="#4f46e5"               // Line, area, dots and focus color

                // Value
                prefix=""                           // Text before the number, e.g. "$"
                suffix=""                           // Text after the number, e.g. "%" or " ms"
                decimals={0}                        // Decimal places
                locale="en-US"                      // Number formatting (thousands separators)
                countUp={true}                      // Number counts up on load and between tabs

                // Change badge
                showDelta={true}                    // Badge comparing to the previous period
                deltaFormat="percent"               // "percent" (12.4%) or "absolute" (5,320)
                invertDelta={false}                 // true when going down is good (churn, errors, latency)

                // Sparkline
                showSparkline={true}                // Chart under the number
                sparklineHeight={96}                // Chart height in px
                curve="linear"                      // "smooth" or "linear"
                lineWidth={2}                       // Line thickness
                showArea={true}                     // Soft fill under the line
                showEndDot={true}                   // Pulsing dot on the latest value
                showTooltip={true}                  // Hover the chart to read any point
                showAxisLabels={true}               // First, middle and last date under the chart

                // Card
                width={360}                         // Max width of the card in px (shrinks on small screens)
                showTabs={true}                     // Period switcher in the header
                animate={true}                      // Entrance, line draw and count-up
                onPeriodChange={(period) => console.log(period.id)}
            />
        </div>
    )
}

export default KpiStatCardPreview