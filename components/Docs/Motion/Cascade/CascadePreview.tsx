"use client"

import Cascade, { defaultCards, defaultRoot } from './Cascade'

function CascadePreview() {
    return (
        <div>
            <Cascade
                root={defaultRoot}              // Top node: { title, icon }
                cards={defaultCards}            // Add or remove cards, connectors are generated automatically
                accentColor="#15a374"           // Root tile, headers, endpoints, hover route (cards can override with `accent`)

                // Layout
                cardWidth={248}                 // Width of each card in px
                cardGap={24}                    // Space between cards in px
                connectorHeight={96}            // Vertical space between the top node and the cards

                // Curves
                curveType="elbow"               // "elbow" (rail with rounded corners) or "smooth" (bezier S-curve)
                curve={0.6}                     // Curveness, 0 = sharp corners, 1 = fully rounded
                branchPoint={0.5}               // Where the horizontal rail sits, 0 = top, 1 = bottom (elbow only)
                curveWidth={1.25}               // Stroke width of the curves
                curveColor=""                   // Leave empty for adaptive light/dark, or pass a hex (e.g. "#d4d4d8")
                curveStyle="dashed"             // "solid", "dashed" or "dotted"
                dashLength={5}                  // Dash length (dashed only)
                dashGap={5}                     // Gap between dashes or dots
                curveFlow={true}                // Dashes/dots drift along the curve

                // Particles
                showParticles={true}            // Toggle the travelling particles
                particleColor="#10b981"                // Leave empty to use the card/accent color, or pass a hex
                particleSpeed={3.4}             // Seconds for a particle to travel the longest curve
                particleLength={14}             // Length of the particle
                particleWeight={2.5}            // Thickness of the particle
                particleRadius={1.25}           // Corner radius of the particle
                particleCount={1}               // Particles travelling on each curve at once
                particleStagger={0.3}           // Delay between curves, in seconds
                particleDirection="down"        // "down" (root → cards) or "up" (cards → root)
                particleGlow={true}             // Soft glow around particles
                particleTrail={true}            // Fading tail behind the particle
                uniformVelocity={true}          // Same speed on every curve, so longer curves take longer

                // Behaviour
                showEndpoints={true}            // Dots on each card that pulse when a particle lands
                highlightOnHover={true}         // Hovering a card lights up its route and dims the others
                animateIn={true}                // One-time entrance: root, connectors draw down, cards rise
                paused={false}                  // Freeze every animation
                onItemClick={(card, item) => console.log(card.title, item.label)}
            />
        </div>
    )
}

export default CascadePreview