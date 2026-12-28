"use client"

import StorageUsage, { defaultCategories } from './StorageUsage'

function StorageUsagePreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <StorageUsage
                title="Storage"                     // Card title
                icon={undefined}                    // Optional icon before the title
                planLabel="Pro plan"                // Badge in the header (replaced by a warning when nearly full)
                capacity={100}                      // Total space, in `unit`
                categories={defaultCategories}      // Segments: { id, label, size, color? }, their total is the used space
                accentColor="#0891b2"               // Segment color (categories without a color use it at decreasing strength)

                // Numbers
                unit="GB"                           // Unit after every size
                decimals={1}                        // Max decimal places
                locale="en-US"                      // Number formatting

                // Warnings
                warnAt={0.8}                        // Share used that shows the warning badge (0.8 = 80%)
                criticalAt={0.95}                   // Share used that shows the critical badge
                warnLabel="Almost full"             // Warning badge text
                criticalLabel="Storage full"        // Critical badge text

                // Bar
                barHeight={12}                      // Bar thickness in px
                barGap={3}                          // Space between segments in px

                // Content
                showFree={true}                     // "31.6 GB free" next to the total
                showLegend={true}                   // Category list under the bar
                legendColumns={2}                   // Columns in the legend
                showTooltip={true}                  // Hover a segment or legend row to see its size and share
                primaryAction={{ label: "Upgrade plan", onClick: () => console.log('upgrade') }}   // Filled button, null to hide
                secondaryAction={{ label: "Manage files", onClick: () => console.log('manage') }}  // Outline button, null to hide

                // Card
                width={400}                         // Max width of the card in px (shrinks on small screens)
                animate={true}                      // Entrance, segments growing and count-up
                onCategoryClick={(category) => console.log(category.label)}
            />
        </div>
    )
}

export default StorageUsagePreview