"use client"

import EdgeRoutes, { defaultDestinations, defaultOrigin, defaultRequest } from './EdgeRoutes'

function EdgeRoutesPreview() {
    return (
        <div>
            <EdgeRoutes
                origin={defaultOrigin}              // Origin: { id, label, x, y } with x/y as % of the canvas
                destinations={defaultDestinations}  // Cities: { id, label, x, y, latency?, region? }, add one and its route appears
                request={defaultRequest}            // Request card: { method, path, status, note? }
                accentColor="#10b981"               // Origin, packets, pulses and hover color

                // Layout
                width={1200}                        // Canvas width in px (scales down on small screens)
                height={720}                        // Canvas height in px

                // Grid
                showGrid={true}                     // Dotted map grid in the background
                gridSize={14}                       // Space between grid dots in px
                gridDotSize={1}                     // Radius of each grid dot
                gridColor=""                        // Leave empty for adaptive light/dark, or pass a color
                gridFade={true}                     // Grid fades out toward the edges

                // Arcs
                arcHeight={0.28}                    // How high the arcs lift, as a share of their length
                arcStyle="dashed"                   // "solid", "dashed" or "dotted"
                arcColor=""                         // Leave empty for adaptive light/dark, or pass a hex
                arcWidth={1}                        // Arc stroke width
                dashLength={3}                      // Dash length (dashed only)
                dashGap={4}                         // Gap between dashes or dots
                arcFlow={false}                     // Dashes drift along the arcs

                // Packets
                showPackets={true}                  // Packets travelling along the arcs
                packetColor=""                      // Leave empty to use accentColor, or pass a hex
                packetShape="dot"                   // "dot" or "dash" (a dash points along the arc)
                packetSize={3}                      // Packet size in px
                packetSpeed={3.6}                   // Seconds to travel the longest arc
                packetCount={1}                     // Packets on each arc at once
                packetStagger={0.35}                // Delay between arcs, in seconds
                packetDirection="outbound"          // "outbound" (origin → cities) or "inbound" (cities → origin)
                packetGlow={true}                   // Soft glow around packets
                uniformVelocity={true}              // Same speed on every arc, so longer routes take longer

                // Locations
                showLabels={true}                   // City and origin chips
                showLatency={true}                  // Latency next to each city
                showPulse={true}                    // Ring pulse where a packet lands
                originPulse={true}                  // Ping that keeps expanding from the origin
                originLabel="origin"                // Text after the origin code, empty to hide

                // Request card
                showRequestCard={true}              // Card showing the current route
                requestCardPosition="bottom-left"   // "bottom-left", "bottom-right", "top-left" or "top-right"
                cardInterval={2.4}                  // Seconds before the card moves to the next city

                // Behaviour
                highlightOnHover={true}             // Hovering a city draws its route solid and dims the others
                animateIn={true}                    // One-time entrance: origin pops, arcs fade in, cities appear
                responsive={true}                   // Scales the whole map down to fit small screens
                paused={false}                      // Freeze every animation
                onDestinationClick={(dest) => console.log(dest.label)}
            />
        </div>
    )
}

export default EdgeRoutesPreview