"use client"

import Relay, { defaultHub, defaultInputs, defaultOutputs, defaultStatusMessages } from './Relay'

function RelayPreview() {
    return (
        <div>
            <Relay
                inputs={defaultInputs}              // Left pills: { id, label, icon }, add or remove and curves follow
                outputs={defaultOutputs}            // Right cards: { id, value, label }, add or remove and curves follow
                hub={defaultHub}                    // Center node: { icon, badge, badgeIcon }
                statusMessages={defaultStatusMessages} // Lines that cycle under the hub, pass [] to hide
                statusInterval={2.4}                // Seconds each status line stays on screen
                accentColor="#ef4444"               // Hub, ring, glow and the default particle/hover color

                // Layout
                // leftCurveLength={220}               // Horizontal length of the left curves, from the pill column to the hub (split equally between bend and straight)
                leftCurveBend={150}                 // Left: width of the bend where curves change height (overrides the split)
                leftCurveStraight={50}             // Left: length of the shared straight line into the hub (overrides the split)
                // leftCurveLength={220}               // Horizontal length of the left curves, from the pill column to the hub (split equally between bend and straight)
                rightCurveLength={220}              // Horizontal length of the right curves, from the hub to the cards (split equally between bend and straight)
                rightCurveBend={200}                // Right: width of the bend where curves change height (overrides the split)
                rightCurveStraight={10}            // Right: length of the shared straight line out of the hub (overrides the split)
                inputWidth={240}                    // Max width of the left pill column
                inputHeight={44}                    // Height of each left pill
                inputGap={12}                       // Space between left pills
                outputWidth={220}                   // Width of each right card
                outputHeight={112}                  // Height of each right card
                outputGap={16}                      // Space between right cards
                hubSize={112}                       // Size of the center node
                hubGap={10}                         // Gap between the curves and the hub ring

                // Curves
                curveType="elbow"                   // "elbow" (rail with rounded corners) or "smooth" (bezier S-curve)
                curve={0.7}                         // Curveness, 0 = sharp corners, 1 = fully rounded
                curveWidth={1.25}                   // Stroke width of the curves
                curveColor=""                       // Leave empty for adaptive light/dark, or pass a hex (e.g. "#d4d4d8")
                curveStyle="dashed"                 // "solid", "dashed" or "dotted"
                dashLength={5}                      // Dash length (dashed only)
                dashGap={5}                         // Gap between dashes or dots
                curveFlow={true}                    // Dashes/dots drift along the curve

                // Particles
                showParticles={true}                // Toggle the travelling particles
                inputParticleColor="#ef4444"               // Left side particles and dots, empty = accentColor
                outputParticleColor="#10b981"              // Right side particles and dots, empty = accentColor
                particleSpeed={2.6}                 // Seconds for a particle to travel the longest curve
                particleLength={14}                 // Length of the particle
                particleWeight={2.5}                // Thickness of the particle
                particleRadius={1.25}               // Corner radius of the particle
                particleCount={1}                   // Particles travelling on each curve at once
                particleStagger={0.25}              // Delay between curves, in seconds
                particleDirection="forward"         // "forward" (inputs → hub → outputs) or "reverse"
                particleGlow={true}                 // Soft glow around particles
                particleTrail={true}                // Fading tail behind the particle
                uniformVelocity={true}              // Same speed on every curve, so longer curves take longer

                // Behaviour
                showEndpoints={true}                // Dots where curves meet the items and the hub
                highlightOnHover={true}             // Hovering an item draws its curve solid, hovering the hub draws them all
                hubPulse={true}                     // Ripple that keeps expanding from the hub
                countUp={true}                      // Numbers on the right count up on load
                animateIn={true}                    // One-time entrance: hub, curves spread outward, items slide in
                paused={false}                      // Freeze every animation
                onInputClick={(input) => console.log(input.label)}
                onOutputClick={(output) => console.log(output.label)}
            />
        </div>
    )
}

export default RelayPreview