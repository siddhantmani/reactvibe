"use client"

import Terminal, { defaultLinks, defaultResponse } from './Terminal'

function TerminalPreview() {
    return (
        <Terminal
            code="404"                              // Used for screen readers ("Error 404: …")
            eyebrow="ERROR 404"                     // Small label above the title, empty to hide
            title="Nothing at this address"         // Main heading
            description="The server answered, but there’s no page here. The closest match is just one click away."
            accentColor="#4ade80"                   // Prompt, arrow, label and focus ring

            // Terminal
            windowTitle="zsh — 80×24"               // Text in the title bar
            command={undefined}                     // Leave undefined for "curl -I <the broken URL>", or pass your own
            useRealPath={false}                     // false on the docs page; true on your real 404 to show the broken URL
            host={undefined}                        // Site address in the command, defaults to the real one
            path={undefined}                        // Broken path in the command, defaults to the real one
            response={defaultResponse}              // Lines after the command: { label?, text, tone? }, tone is "default", "error" or "muted"
            suggestion={{ label: "pricing", href: "/pricing" }}   // Clickable closest match on the last line, null to hide
            typeSpeed={38}                          // Milliseconds per character while typing the command
            lineDelay={320}                         // Milliseconds between response lines
            loop={false}                            // Replay the whole thing automatically
            loopDelay={4}                           // Seconds to wait before replaying (when loop is on)
            showReplay={true}                       // Replay button in the title bar
            colorfulDots={false}                    // Red, yellow and green window buttons instead of grey

            // Actions
            primaryAction={undefined}               // Leave undefined for "Go to <suggestion>", null to hide
            secondaryAction={{ label: "Back to home", href: "/" }}   // Outline button, null to hide
            links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

            // Page
            showGrid={true}                         // Fading dot grid behind everything
            minHeight="70dvh"                      // Minimum height; the page still grows to fit its content
            height={undefined}                      // Fixed height, e.g. 560 or "70vh"; content scales down to fit
            animate={true}                          // Blur-in entrance, typing and line-by-line reveal
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default TerminalPreview