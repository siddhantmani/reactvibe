"use client"

import CodeToLife, { defaultCodeEdits, defaultCodeFeatures, defaultCodePrimaryAction, defaultCodeSecondaryAction } from './CodeToLife'

function CodeToLifePreview() {
    return (
        <div>
            <CodeToLife
                // Copy
                command="npm i framer-motion"                   // Command chip with a copy button, empty to hide
                title="Paste the code."                         // First line of the headline
                titleMuted="Watch it come alive."               // Second, muted line
                description="Every component is one file you own. No package to update, no lock-in, nothing hidden. Change a prop and see it move."
                primaryAction={defaultCodePrimaryAction}        // { label, href, external? }, or null to hide
                secondaryAction={defaultCodeSecondaryAction}    // external: true opens in a new tab; a github.com link gets the GitHub icon
                features={defaultCodeFeatures}                  // Check list under the buttons, [] to hide

                // Editor
                fileName="Hero.tsx"                             // Active tab
                secondFileName="Beam.tsx"                       // Second tab, empty to hide
                filePath="app/page.tsx"                         // Path at the top right
                componentName="Beam"                            // Component used in the code and named on the preview badge
                importPath="@/components/beam"                  // Import path in line 1
                startTitle="Ship it"                            // title prop before the first edit
                edits={defaultCodeEdits}                        // [{ prop: "title" | "accent", value }] typed in a loop
                editDelay={2300}                                // ms to wait after each save before the next edit

                // Preview window
                subtitle="Your first component, live."          // Text under the title (also in the code)
                previewButton="Get started"                     // Button label in the preview
                previewUrl="localhost:3000"                     // Address bar text

                // Look & layout
                accentColor="#8b5cf6"                           // Command $, tab underline, checks, button shadow, and the first accent in the code
                scrollX={false}                                  // true: keeps its width and scrolls sideways on small screens · false: stacks to fit
                width={1280}                                    // Width in px when scrollX is on
                height={760}                                    // Minimum height in px
                animateIn={true}                                // One-time blur-in entrance
                className=""                                    // Extra classes for the outer wrapper
            />
        </div>
    )
}

export default CodeToLifePreview