"use client"

import GlobeHorizon, {
    defaultHorizonCities,
    defaultHorizonPrimaryAction,
    defaultHorizonSecondaryAction,
    defaultHorizonStatus,
} from './GlobeHorizon'

function GlobeHorizonPreview() {
    return (
        <div>
            <GlobeHorizon
                // Copy
                status={defaultHorizonStatus}                   // Pill on top: { label, actionLabel?, href? }, or null to hide
                title="Fast for every user,"                    // First line of the headline
                titleMuted="everywhere on Earth."               // Second, muted line of the headline
                description="Deploy once. Every request is answered by the region closest to the person who sent it, in milliseconds."
                primaryAction={defaultHorizonPrimaryAction}     // { label, href }, or null to hide
                secondaryAction={defaultHorizonSecondaryAction} // { label, href }, or null to hide
                dragHint="Drag the globe"                       // Small hint at the bottom, empty to hide

                // Globe
                cities={defaultHorizonCities}                   // { code, name?, lat, lon }; arcs fly between the ones on the horizon
                accentColor="#10b981"                           // Arcs, markers, rim light, glow and button shadow

                // Layout
                scrollX={false}                                  // true: keeps its width and scrolls sideways on small screens · false: shrinks to fit
                width={1280}                                    // Width in px when scrollX is on
                height={850}                                    // Minimum height in px

                // Angle & rotation
                tilt={-14}                                      // Degrees; negative leans the North Pole away so more of the north shows on the horizon
                startLongitude={-30}                            // Longitude facing you on load (-30 = the Atlantic, North America and Europe)
                autoRotate={true}                               // Spins on its own
                rotationSpeed={4.5}                             // Degrees per second
                direction="right"                               // "left" or "right": which way the globe spins
                draggable={true}                                // Drag sideways (or focus it and use ← →) to turn it

                // Arcs
                showArcs={true}                                 // Requests travelling between cities
                arcInterval={560}                               // Average ms between new arcs
                maxArcs={5}                                     // Arcs in flight at once
                arcHeight={0.55}                                // How high arcs lift (0 = flat on the globe)

                // Details
                showLabels={true}                               // Latency label where an arc lands, e.g. "FRA  14 ms"
                showMarkers={true}                              // Small ring on every city
                showGrid={true}                                 // Faint latitude and longitude lines
                showStars={true}                                // Twinkling stars in dark mode
                dotSize={1.3}                                   // Radius of the land dots in px
                glow={1}                                        // Atmosphere and horizon glow (0 = none, 2 = strong)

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

export default GlobeHorizonPreview