"use client"

import LiveVisitors, { defaultHistory, defaultPages } from './LiveVisitors'

function LiveVisitorsPreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <LiveVisitors
                title="Live visitors"               // Card title
                icon={undefined}                    // Optional icon before the title
                count={1248}                        // Visitors on the site right now
                history={defaultHistory}            // Visitors per minute, oldest → newest (one bar each)
                pages={defaultPages}                // Pages: { path, count }, sorted and trimmed to maxPages
                accentColor="#16a34a"               // Bar color
                liveColor="#16a34a"                 // Color of the pulsing Live dot

                // Live updates
                simulate={true}                     // Demo mode: numbers, bars and pages move on their own
                updateInterval={3}                  // Seconds between simulated updates

                // Labels
                countLabel="on site now"            // Text after the big number
                startLabel={undefined}              // Left label under the chart, defaults to "30 min ago"
                endLabel="now"                      // Right label under the chart
                pagesTitle="Top pages"              // Heading above the page list
                locale="en-US"                      // Number formatting

                // Chart
                showChart={true}                    // Per-minute bar chart
                chartHeight={56}                    // Chart height in px
                barGap={3}                          // Space between bars in px
                showTooltip={true}                  // Hover a bar to see its count and time

                // Pages
                showPages={true}                    // Top pages list
                maxPages={3}                        // How many pages to show

                // Card
                showLive={true}                     // Pulsing Live badge in the header
                showChange={true}                   // Flashes +12 / −5 next to the number when it changes
                width={380}                         // Max width of the card in px (shrinks on small screens)
                animate={true}                      // Entrance, count-up and live movement
                onPageClick={(page) => console.log(page.path)}
            />
        </div>
    )
}

export default LiveVisitorsPreview