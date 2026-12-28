"use client"

import LiveRegions, {
    defaultLiveCities,
    defaultLivePrimaryAction,
    defaultLiveRegionCodes,
    defaultLiveRequests,
    defaultLiveSecondaryAction,
    defaultLiveStats,
} from './LiveRegions'

function LiveRegionsPreview() {
    return (
        <div>
            <LiveRegions
                // Copy
                eyebrow="Edge network · 32 regions"             // Small line next to the "Live" pill, empty to hide
                title="One hop from"                            // First line of the headline
                titleMuted="every user."                        // Second, muted line of the headline
                description="Your app runs in every region at once. Each request takes the shortest path home, and you never pick a server again."
                primaryAction={defaultLivePrimaryAction}        // { label, href }, or null to hide
                secondaryAction={defaultLiveSecondaryAction}    // { label, href }, or null to hide

                // Stats row
                stats={defaultLiveStats}                        // [{ value, unit?, label }]; the "ms" one also shows as p50 on the requests card
                counterLabel="Requests today"                   // Live counter that goes up as arcs land, empty to hide
                counterStart={1284302}                          // Where the counter starts

                // Floating cards
                showRequestsCard={true}                         // Top-right card that logs each request as it lands
                requestsTitle="Live requests"
                requests={defaultLiveRequests}                  // [{ method, path }] picked at random for the log
                showRegionsCard={true}                          // Bottom-left card; click a region and the globe flies to it
                regionsTitle="Regions"
                regionCodes={defaultLiveRegionCodes}            // Codes from `cities` to list, e.g. ["FRA", "IAD", "HND", "GRU"]

                // Globe
                cities={defaultLiveCities}                      // { code, name?, lat, lon }; arcs fly between them
                accentColor="#10b981"                           // Arcs, markers, glow, active region and button shadow

                // Layout
                scrollX={false}                                  // true: keeps its width and scrolls sideways on small screens · false: stacks to fit
                width={1280}                                    // Width in px when scrollX is on
                height={760}                                    // Minimum height in px

                // Angle & rotation
                tilt={18}                                       // Degrees the North Pole leans toward you
                startLongitude={20}                             // Longitude facing you on load (20 = Europe and Africa)
                autoRotate={true}                               // Spins on its own
                rotationSpeed={7}                               // Degrees per second
                direction="right"                               // "left" or "right": which way the globe spins
                draggable={true}                                // Drag (or focus it and use the arrow keys) to turn it

                // Arcs
                showArcs={true}                                 // Requests travelling between cities
                arcInterval={900}                               // Average ms between new arcs
                maxArcs={4}                                     // Arcs in flight at once
                arcHeight={1}                                   // How high arcs lift (0 = flat on the globe)

                // Details
                showLabels={true}                               // Latency label where an arc lands, e.g. "FRA  14 ms"
                showMarkers={true}                              // Small ring on every city
                showGrid={true}                                 // Faint latitude and longitude lines
                dotSize={1.25}                                  // Radius of the land dots in px
                glow={1}                                        // Atmosphere strength (0 = none, 2 = strong)

                // Behaviour
                theme="auto"                                    // "auto" follows the .dark class, or force "light" / "dark"
                animateIn={true}                                // One-time blur-in entrance
                paused={false}                                  // Freeze rotation and arcs
                // onArrive={(city, latencyMs) => console.log(city.code, latencyMs)}   // Fires each time an arc lands
                className=""                                    // Extra classes for the outer wrapper
            />
        </div>
    )
}

export default LiveRegionsPreview