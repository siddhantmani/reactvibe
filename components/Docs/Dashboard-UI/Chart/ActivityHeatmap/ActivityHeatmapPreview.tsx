"use client"

import ActivityHeatmap, { defaultData, defaultScale } from './ActivityHeatmap'

function ActivityHeatmapPreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <ActivityHeatmap
                title="Contributions"               // Card title
                icon={undefined}                    // Optional icon before the title
                data={defaultData}                  // Days: { date: "YYYY-MM-DD", count }, written out in ActivityHeatmap.tsx, missing days count as 0
                endDate={undefined}                 // Last day shown, defaults to the latest date in `data`
                weeks={24}                          // Number of week columns
                weekStart="sunday"                  // "sunday" or "monday" as the first row
                accentColor="#16a34a"               // Outline color of the hovered cell
                scale={defaultScale}                // Colors: { min, color, darkColor?, label? }, a day with count ≥ min gets that color

                // Labels
                unit="contributions"                // Plural word in the tooltip
                unitSingular="contribution"         // Singular word in the tooltip
                rangeLabel={undefined}              // Text after the total, defaults to "in the last 6 months"
                locale="en-US"                      // Month names and number formatting

                // Cells
                cellSize={12}                       // Cell size in px
                cellGap={3}                         // Space between cells in px
                cellRadius={3}                      // Cell corner radius

                // Content
                showMonthLabels={true}              // Month names above the grid
                showDayLabels={false}               // Mon / Wed / Fri on the left
                showLegend={true}                   // Less → More squares from `scale` (hover one to show only those days)
                showStreak={true}                   // Longest and current streak
                showTooltip={true}                  // Hover a cell to see its count and date in the header

                // Card
                width={440}                         // Max width of the card in px (the grid scrolls sideways if it doesn't fit)
                animate={true}                      // Entrance and cells popping in as a wave
                onDayClick={(day) => console.log(day.date, day.count)}
            />
        </div>
    )
}

export default ActivityHeatmapPreview