"use client"

import Install, { defaultChecks, defaultCommands } from './Install'

function InstallPreview() {
    return (
        <Install
            title="Add it in under a minute"        // Main heading
            description="Install the one dependency, then copy any component straight into your project. No signup, no config."
            accentColor="#4ade80"                   // Prompt, glow, checks and focus ring

            // Command
            commands={defaultCommands}              // Tabs: { id, command }, keep one to hide the tabs
            defaultCommand="npm"                    // Tab selected first
            prompt="$"                              // Character before the command
            typeSpeed={45}                          // Milliseconds per character while typing
            copyLabel="Copy"                        // Copy button text
            copiedLabel="Copied"                    // Shown after copying
            onCopy={(command) => console.log('copied', command)}

            // Extras
            checks={defaultChecks}                  // Points under the command, [] to hide

            // Layout
            maxWidth={720}                          // Max width of the content in px
            animate={true}                          // Blur-in entrance and typing
        />
    )
}

export default InstallPreview