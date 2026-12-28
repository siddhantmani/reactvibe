"use client"

import Orbit, { defaultHubIcon, defaultRings } from './Orbit'

function OrbitPreview() {
    return (
        <div>
            <Orbit
                rings={defaultRings}                // Rings: { id, items, radius?, speed?, direction?, startAngle?, cometSpeed?, showComet? }, add a ring or an item and it's placed automatically
                hubIcon={defaultHubIcon}            // Icon inside the center hub
                accentColor="#8b5cf6"               // Hub, comets, glow and hover color

                // Rings
                innerRadius={150}                   // Radius of the first ring in px
                ringGap={82}                        // Space between rings in px
                ringStyle="dashed"                  // "solid", "dashed" or "dotted"
                ringColor=""                        // Leave empty for adaptive light/dark, or pass a hex
                ringWidth={1}                       // Ring stroke width
                rotate={true}                       // Rings rotate (items stay upright)
                ringSpeed={40}                      // Seconds per rotation for the first ring
                ringSpeedStep={0.6}                 // Each outer ring is this much slower (0.6 = 40s, 64s, 88s)
                alternateDirection={true}           // Neighbouring rings turn in opposite directions

                // Items
                tileSize={44}                       // Size of each icon tile in px
                tileRadius={12}                     // Corner radius of each tile

                // Comets
                showComets={true}                   // Glowing comet lapping each ring
                cometColor=""                       // Leave empty to use accentColor, or pass a hex
                cometSpeed={6}                      // Seconds per lap on the first ring
                cometSpeedStep={0.5}                // Each outer comet is this much slower (0.5 = 6s, 9s, 12s)
                cometLength={50}                    // Length of the comet tail in degrees
                cometWidth={1.5}                    // Thickness of the comet tail
                cometDirection="clockwise"          // "clockwise" or "counterclockwise"
                cometHead={true}                    // Bright dot at the front of the comet
                cometHeadSize={7}                   // Size of that dot in px
                cometGlow={true}                    // Glow around the comet head
                cometLightsItems={true}            // Icons take the comet color while the comet head passes over them
                cometLayer="behind"                  // "above" draws comets over the icons, "behind" slides them under the icons

                // Hub
                hubSize={128}                       // Size of the hub including its corner brackets
                hubRadius={26}                      // Corner radius of the hub tile
                hubGlow={true}                      // Soft glow behind the hub
                showBrackets={true}                 // Corner brackets around the hub

                // Behaviour
                showLabels={true}                   // Item label appears on hover
                pauseOnHover={true}                 // Rings stop while an item is hovered, so it's easy to click
                animateIn={true}                    // One-time entrance: hub pops in, rings expand one by one
                responsive={true}                   // Scales the whole orbit down to fit small screens
                paused={false}                      // Freeze every animation
                onItemClick={(item, ring) => console.log(ring.id, item.label)}
            />
        </div>
    )
}

export default OrbitPreview