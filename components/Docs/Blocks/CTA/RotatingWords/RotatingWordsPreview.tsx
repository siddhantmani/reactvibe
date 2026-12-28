"use client"

import RotatingWords, { defaultWords } from './RotatingWords'

function RotatingWordsPreview() {
    return (
        <RotatingWords
            words={defaultWords}                    // Words that take turns, e.g. ["Build", "Ship", "Scale"]
            before={undefined}                      // Optional text before the rotating word
            after="faster."                         // Text after the rotating word
            description="Beautiful, animated React components you can copy in seconds. Free, forever."
            accentColor="#4f46e5"                   // Rotating word, button circle and focus ring

            // Rotation
            interval={2.5}                          // Seconds each word stays
            blurWords={true}                        // Words blur slightly as they slide in and out
            fitWidth={true}                         // The space resizes to each word, so short words leave no gap

            // Actions
            primaryAction={{ label: "Get started", href: "#" }}   // Pill button with a round arrow, null to hide
            secondaryAction={null}                  // Optional outline button

            // Layout
            maxWidth={1100}                         // Max width of the content in px
            animate={true}                          // Blur-in entrance and rotating words
        />
    )
}

export default RotatingWordsPreview