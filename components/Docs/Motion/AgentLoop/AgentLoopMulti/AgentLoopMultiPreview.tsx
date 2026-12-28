"use client"

import AgentLoop, { defaultCore, defaultLoops } from '../AgentLoop'

function AgentLoopMultiPreview() {
    return (
        <div>
            <AgentLoop
                loops={defaultLoops}                // Rings inner → outer: { id, steps, radius?, speed?, direction?, compact? }, add a ring and it's placed automatically
                core={defaultCore}                  // Center: { title, icon }
                accentColor="#f59e0b"               // Core, comets, active steps and progress color

                // Layout
                innerRadius={120}                   // Radius of the innermost loop in px
                ringGap={60}                        // Space between loops in px
                cardWidth={192}                     // Width of each card on the outer loop
                cardHeight={64}                     // Height of each card on the outer loop
                cardRadius={14}                     // Corner radius of each card
                tileSize={40}                       // Size of the icon tiles on the inner loops

                // Track
                trackStyle="dashed"                 // "solid", "dashed" or "dotted"
                trackColor=""                       // Leave empty for adaptive light/dark, or pass a hex
                trackWidth={1}                      // Track stroke width

                // Comet
                showComet={true}                    // One comet per loop (each drives its own active step)
                cometColor=""                       // Leave empty to use accentColor, or pass a hex
                loopSpeed={15}                       // Seconds per lap on the outer loop
                innerSpeedStep={0.6}                // Each loop inward is this much faster (0.6 = 8s, 4.8s, 2.9s)
                cometLength={70}                    // Length of the comet tail in degrees
                cometWidth={1.5}                    // Thickness of the comet tail
                cometDirection="clockwise"          // "clockwise" or "counterclockwise" (a loop can override with `direction`)
                cometHeadSize={8}                   // Size of the comet head in px
                cometGlow={true}                    // Glow around the comet head

                // Steps
                activeSpan={0.9}                    // How long a step stays lit, as a share of its slice of the loop (0.1–1)
                showProgress={true}                 // Thin bar fills along the bottom of the active card
                markCompleted={true}                // Finished steps in the current lap show a check

                // Core
                coreSize={88}                       // Size of the center circle in px
                coreGlow={true}                     // Soft glow behind the core
                showStatus={true}                   // Title plus "loop 01 · search" status (follows the outer loop)

                // Behaviour
                pauseOnHover={true}                 // Hovering any step pauses every loop and shows that step as active
                animateIn={true}                    // One-time entrance: core pops in, loops grow inner to outer, steps fade in
                responsive={true}                   // Scales the whole thing down to fit small screens
                paused={false}                      // Freeze every animation
                onStepChange={(step, index, loopId) => console.log('active', loopId, index, step.label)}
                onStepClick={(step, index, loopId) => console.log('clicked', loopId, index, step.label)}
            />
        </div>
    )
}

export default AgentLoopMultiPreview