"use client"

import PlanStatus, { defaultUsage } from './PlanStatus'

function PlanStatusPreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <PlanStatus
                title="Plan"                        // Card title
                icon={undefined}                    // Optional icon before the title
                planName="Pro"                      // Used in the badge, banner and default button text
                trialEndsAt={null}                  // ISO date to count down to live, or null for a paid plan
                trialDaysLeft={4}                   // Fixed days left (used here so the docs preview never goes stale)
                usage={defaultUsage}                // Usage rows: { id, label, used, limit, compact? }
                accentColor="#4f46e5"               // Bars with room and the countdown number

                // Thresholds
                warnAt={0.8}                        // Share used that turns a bar amber
                warnColor="#f59e0b"                 // Nearly-full and urgent-countdown color
                fullColor="#dc2626"                 // Limit-reached and expired color
                urgentDays={3}                      // Days left at which the countdown turns amber and pulses

                // Text
                trialText="Keep your projects and seats by upgrading."
                expiredTitle="Your trial has ended"
                expiredText="Upgrade to keep using everything in your workspace."
                locale="en-US"                      // Date and number formatting

                // Actions
                primaryAction={{ label: "Upgrade to Pro", onClick: () => console.log('upgrade') }}  // Filled button, null to hide
                secondaryAction={{ label: "Compare plans", href: "#pricing" }}                    // Outline button, null to hide

                // Content
                showUsage={true}                    // Usage bars
                barHeight={6}                       // Bar thickness in px

                // Card
                width={400}                         // Max width of the card in px (shrinks on small screens)
                animate={true}                      // Entrance and bars filling
            />
        </div>
    )
}

export default PlanStatusPreview