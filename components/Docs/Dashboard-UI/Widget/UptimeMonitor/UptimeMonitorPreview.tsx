"use client"

import UptimeMonitor, { defaultDays, defaultServices } from './UptimeMonitor'

function UptimeMonitorPreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <UptimeMonitor
                title="System status"               // Card title
                icon={undefined}                    // Optional icon before the title
                days={defaultDays}                  // Daily bars: { date?, status, uptime?, note? }, status is "up", "degraded", "down" or "none"
                services={defaultServices}          // Services: { id, name, status, latency? }, the worst one sets the header status
                uptime={undefined}                  // Leave undefined to calculate from the days, or pass a number like 99.98

                // Colors
                upColor="#16a34a"                   // Healthy days and operational services
                degradedColor="#f59e0b"             // Degraded days and services
                downColor="#dc2626"                 // Outage days and services

                // Bars
                barHeight={32}                      // Height of the daily bars in px
                barGap={3}                          // Space between bars in px
                barRadius={2}                       // Corner radius of each bar
                startLabel={undefined}              // Left label under the bars, defaults to "60 days ago"
                endLabel="Today"                    // Right label under the bars

                // Content
                showLive={true}                     // Pulsing overall status in the header
                showServices={true}                 // Services list at the bottom
                showLatency={true}                  // Response time next to each service
                showTooltip={true}                  // Hover a bar to see its date, uptime and incident
                periodLabel={undefined}             // Text after the uptime, defaults to "uptime · last 60 days"

                // Card
                width={420}                         // Max width of the card in px (shrinks on small screens)
                animate={true}                      // Entrance and bars growing in
                onDayClick={(day, index) => console.log(index, day.note)}
                onServiceClick={(service) => console.log(service.name)}
            />
        </div>
    )
}

export default UptimeMonitorPreview