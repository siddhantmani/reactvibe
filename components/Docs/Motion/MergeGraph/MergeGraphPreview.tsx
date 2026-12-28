"use client"

import MergeGraph, { defaultBranches, defaultDeploy, defaultMain } from './MergeGraph'

function MergeGraphPreview() {
    return (
        <div>
            <MergeGraph
                main={defaultMain}                  // Main line: { name, commits: [{ id, message, hash?, at }] }, at = 0–100 along the line
                branches={defaultBranches}          // Branches: { id, name, from, to?, side?, color?, commits?, mergeMessage?, mergeHash? }
                deploy={defaultDeploy}              // End card: { title, subtitle? }, pass null to hide
                accentColor="#10b981"               // Main line particles, merge commits and deploy card color

                // Layout
                width={1200}                        // Canvas width in px (height grows with the number of lanes)
                laneGap={160}                       // Vertical space between main and each branch lane
                curveWidth={110}                    // Horizontal length of the fork and merge curves

                // Lines
                lineWidth={1.5}                     // Stroke width of every line
                lineStyle="solid"                   // "solid", "dashed" or "dotted"
                mainLineColor=""                    // Leave empty for adaptive light/dark, or pass a hex
                branchLineOpacity={0.4}             // Opacity of branch lines (they use the branch color)

                // Commits
                nodeSize={12}                       // Size of a commit dot
                mergeNodeSize={16}                  // Size of a merge commit dot
                lightCommits={true}                 // Commits fill with color while a particle passes them

                // Particles
                showParticles={true}                // Particles travelling along every line
                particleSpeed={4.2}                 // Seconds to travel the longest line
                particleCount={2}                   // Particles on the main line at once
                branchParticleCount={1}             // Particles on each branch at once
                particleStagger={0.6}               // Delay between branches, in seconds
                particleLength={16}                 // Length of each particle
                particleWeight={3}                  // Thickness of each particle
                particleGlow={true}                 // Soft glow around particles
                uniformVelocity={true}              // Same speed on every line, so longer lines take longer

                // Labels
                showLabels={true}                   // Commit messages
                showHashes={true}                   // Commit hashes under the messages
                showBranchTags={true}               // Branch name pills

                // Behaviour
                highlightOnHover={true}             // Hovering a branch tag or commit dims the other branches
                animateIn={true}                    // One-time entrance: lines draw in, commits pop, deploy slides in
                responsive={true}                   // Scales the whole graph down to fit small screens
                paused={false}                      // Freeze every animation
                onCommitClick={(commit, branchId) => console.log(branchId, commit.message)}
            />
        </div>
    )
}

export default MergeGraphPreview