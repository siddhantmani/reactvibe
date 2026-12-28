"use client"

import NetworkGlobe, { defaultCities } from './NetworkGlobe'

function NetworkGlobePreview() {
    return (
        <div>
            <NetworkGlobe
                cities={defaultCities}              // Cities: { code, name?, lat, lon }, add one and arcs start landing there
                accentColor="#10b981"               // Arcs, markers, pings, rim light and atmosphere

                // Size & angle
                size={680}                          // Width and height of the globe area in px
                scrollX={true}                      // true: keeps its size and scrolls sideways on small screens · false: shrinks to fit
                tilt={18}                           // Degrees the North Pole leans toward you
                startLongitude={10}                 // Longitude facing you on load (10 = Europe and Africa, -90 = the Americas, 120 = Asia)

                // Rotation
                autoRotate={true}                   // Spins on its own
                rotationSpeed={7}                   // Degrees per second
                direction="right"                   // "left" or "right": which way the globe spins
                draggable={true}                    // Drag (or focus it and use the arrow keys) to turn it, with a little inertia

                // Arcs
                showArcs={true}                     // Requests travelling between cities
                arcInterval={900}                   // Average ms between new arcs
                maxArcs={4}                         // Arcs in flight at once
                arcHeight={1}                       // How high arcs lift off the surface (0 = flat on the globe)

                // Details
                showLabels={true}                   // Latency label where an arc lands, e.g. "FRA  14 ms"
                showMarkers={true}                  // Small ring on every city
                showGrid={true}                     // Faint latitude and longitude lines
                dotSize={1.25}                      // Radius of the land dots in px
                glow={1}                            // Atmosphere strength (0 = none, 2 = strong)

                // Behaviour
                theme="auto"                        // "auto" follows the .dark class, or force "light" / "dark"
                focusCity=""                        // City code to fly to, e.g. "HND"; empty just spins
                animateIn={true}                    // One-time blur-in entrance
                paused={false}                      // Freeze rotation and arcs
                // onArrive={(city, latencyMs) => console.log(city.code, latencyMs)}   // Fires each time an arc lands
                className=""                        // Extra classes for the outer wrapper
            />
        </div>
    )
}

export default NetworkGlobePreview