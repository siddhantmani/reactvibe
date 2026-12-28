"use client"

import AgentLoop, { defaultCore, defaultSteps } from './AgentLoop'

function AgentLoopPreview() {
    return (
        <div>
            <AgentLoop
                steps={defaultSteps}                // Steps: { id, label, description?, icon? }, add or remove and they re-space around the loop
                core={defaultCore}                  // Center: { title, icon }
                accentColor="#f59e0b"               // Core, comet, active step and progress color

                // Layout
                radius={230}                        // Radius of the loop in px
                cardWidth={192}                     // Width of each step card
                cardHeight={64}                     // Height of each step card
                cardRadius={14}                     // Corner radius of each step card

                // Track
                trackStyle="dashed"                 // "solid", "dashed" or "dotted"
                trackColor=""                       // Leave empty for adaptive light/dark, or pass a hex
                trackWidth={1}                      // Track stroke width

                // Comet
                showComet={true}                    // The comet lapping the loop (it drives the active step)
                cometColor=""                       // Leave empty to use accentColor, or pass a hex
                loopSpeed={8}                       // Seconds per full loop
                cometLength={70}                    // Length of the comet tail in degrees
                cometWidth={1.5}                    // Thickness of the comet tail
                cometDirection="clockwise"          // "clockwise" or "counterclockwise", steps are visited in order either way
                cometHeadSize={8}                   // Size of the comet head in px
                cometGlow={true}                    // Glow around the comet head

                // Steps
                activeSpan={0.9}                    // How long a step stays lit, as a share of its slice of the loop (0.1–1)
                showProgress={true}                 // Thin bar fills along the bottom of the active step
                markCompleted={true}                // Finished steps in the current loop show a check

                // Core
                coreSize={88}                       // Size of the center circle in px
                coreGlow={true}                     // Soft glow behind the core
                showStatus={true}                   // Title plus "loop 01 · search" status under the core

                // Behaviour
                pauseOnHover={true}                 // Hovering a step pauses the loop and shows that step as active
                animateIn={true}                    // One-time entrance: core pops in, track grows, steps fade in
                responsive={true}                   // Scales the whole loop down to fit small screens
                paused={false}                      // Freeze every animation
                onStepChange={(step, index) => console.log('active', index, step.label)}
                onStepClick={(step, index) => console.log('clicked', index, step.label)}
            />
        </div>
    )
}

export default AgentLoopPreview