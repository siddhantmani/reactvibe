"use client"

import Glitch, { defaultLinks } from "@/components/Glitch";
import Link from "next/link";

export default function NotFound() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center">
            <Glitch
                code="404"                              // The number shown
                eyebrow="ERROR 404"                     // Small label above the title, empty to hide
                title="This page broke off"             // Main heading
                description="The link you followed is out of date or was typed wrong. Everything else is still where you left it."
                accentColor="#ec4899"                   // Strike line, label and focus ring
                glitchColors={["#ec4899", "#22d3ee"]}   // The two colors the number splits into

                // Address bar
                showAddressBar={true}                   // Shows the broken link under the number
                host={undefined}                        // Leave undefined to show the real site address
                path={undefined}                        // Leave undefined to show the real broken path
                showCopy={true}                         // "Copy link" button, handy for reporting

                // Actions
                primaryAction={{ label: "Back to home", href: "/docs" }}                                     // Filled button, null to hide
                secondaryAction={{ label: "Report broken link", onClick: () => console.log('report') }}   // Outline button, null to hide
                links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

                // Glitch
                glitchEvery={3.4}                       // Seconds between glitches
                glitchOnHover={true}                    // Glitches constantly while the number is hovered

                // Page
                showGrid={true}                         // Fading dot grid behind everything
                minHeight="100dvh"                      // Height of the page section
                animate={true}                          // Entrance, glitch and strike animations
                preview={false}                         // Compact version for cards and previews
            />
        </main>
    );
}