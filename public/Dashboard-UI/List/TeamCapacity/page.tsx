"use client"

import TeamCapacity, { defaultMembers } from './TeamCapacity'

function TeamCapacityPreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <TeamCapacity
                title="Team capacity"               // Card title
                icon={undefined}                    // Optional icon before the title
                periodLabel="This week"             // Badge in the header, empty to hide
                members={defaultMembers}            // Members: { id, name, role?, booked, capacity, color?, avatar? }
                accentColor="#4f46e5"               // Bar color while someone has room

                // Load colors
                warnAt={0.85}                       // Share booked that turns the bar amber (0.85 = 85%)
                warnColor="#f59e0b"                 // Bar color when nearly full
                overColor="#dc2626"                 // Bar color when over capacity (striped)
                overLabel="Over"                    // Tag shown on over-booked members

                // Layout
                unit="h"                            // Unit after numbers ("h", " pts", " tasks")
                sortBy="none"                       // "none" (as given), "load" (busiest first) or "name"
                avatarSize={32}                     // Avatar size in px
                barHeight={6}                       // Bar thickness in px

                // Content
                showRole={true}                     // Role next to the name
                showSummary={true}                  // Team total and how many are over capacity

                // Card
                width={400}                         // Max width of the card in px (shrinks on small screens)
                animate={true}                      // Entrance and bars filling
                onMemberClick={(member) => console.log(member.name)}
            />
        </div>
    )
}

export default TeamCapacityPreview