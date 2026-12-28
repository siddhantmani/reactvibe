"use client"

import ServerHealth, { defaultMeta, defaultMetrics } from './ServerHealth'

function ServerHealthPreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <ServerHealth
                name="prod-api-01"                  // Server name in the header
                icon={undefined}                    // Optional icon before the name
                metrics={defaultMetrics}            // Gauges: { id, label, value (0–100), detail?, warnAt?, criticalAt? }
                meta={defaultMeta}                  // Rows under the gauges: { label, value }
                accentColor="#0891b2"               // Gauge color while healthy

                // Thresholds
                warnAt={80}                         // % that turns a gauge amber
                criticalAt={95}                     // % that turns a gauge red
                warnColor="#f59e0b"                 // Warning color
                criticalColor="#dc2626"             // Critical color
                statusText={undefined}              // Leave undefined for automatic ("Healthy", "Disk at 88%"), or pass your own

                // Gauges
                gaugeSize={76}                      // Gauge diameter in px
                gaugeThickness={7}                  // Gauge stroke width
                gaugeSweep={270}                    // How much of the circle the gauge covers, in degrees

                // Live
                simulate={true}                     // Demo mode: values move a little every few seconds
                simulateInterval={2}                // Seconds between simulated updates

                // Content
                showStatus={true}                   // Pulsing status in the header
                showMeta={true}                     // Region, uptime and other rows

                // Card
                width={400}                         // Max width of the card in px (shrinks on small screens)
                animate={true}                      // Entrance, gauges filling and numbers counting
                onMetricClick={(metric) => console.log(metric.label)}
            />
        </div>
    )
}

export default ServerHealthPreview