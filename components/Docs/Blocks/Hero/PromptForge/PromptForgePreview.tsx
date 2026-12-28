"use client"

import PromptForge, { defaultForgeExamples, defaultForgeSteps, defaultForgeSuggestions } from './PromptForge'

function PromptForgePreview() {
    return (
        <div>
            <PromptForge
                // Copy
                badge="Vibe 2 now writes motion, too"           // Pill on top, empty to hide
                title="What will you"                           // First line of the headline
                titleAccent="build"                             // Gradient word that starts the second line
                titleEnd="today?"                               // Rest of the second line
                description="Describe it in a sentence. Get a working, animated React component back in seconds."
                placeholder="Describe a component, a page or a whole flow"   // Shown when the box is empty
                tip="Tip: name the colors, the motion and the layout you want." // Status strip text while idle

                // Toolbar
                modelName="Vibe 2"                              // Model picker label, empty to hide
                modelDetail="Fast"                              // Muted text after it
                stackLabel=""          // Chip next to it, empty to hide

                // Demo & data
                examples={defaultForgeExamples}                 // [{ text, file, lines }] the box types by itself, in a loop
                suggestions={defaultForgeSuggestions}           // Chips under the box: [{ label, icon, text, file, lines }]
                steps={defaultForgeSteps}                       // Steps ticked off while "writing"
                previewLabel="Open preview"                     // Link shown when ready, empty to hide
                previewHref="#"
                autoDemo={true}                                 // Type the examples until someone clicks the box
                simulate={true}                                 // Show the writing → ready status after sending
                // onSubmit={(prompt) => console.log(prompt)}   // Your real handler: gets the prompt text

                // Look & layout
                accentColor="#8b5cf6"                           // Border light, gradient word, caret, send button and glow
                scrollX={false}                                  // true: keeps its width and scrolls sideways on small screens · false: shrinks to fit
                width={1280}                                    // Width in px when scrollX is on
                height={760}                                    // Minimum height in px
                animateIn={true}                                // One-time blur-in entrance
                className=""                                    // Extra classes for the outer wrapper
            />
        </div>
    )
}

export default PromptForgePreview