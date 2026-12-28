"use client"

import LogoCascade, {
    defaultCascadeFaces,
    defaultCascadeLogos,
    defaultCascadePrimaryAction,
    defaultCascadeRating,
    defaultCascadeSecondaryAction,
} from './LogoCascade'

function LogoCascadePreview() {
    return (
        <div>
            <LogoCascade
                // Copy
                rating={defaultCascadeRating}                   // Pill on top: { score, text, stars? }, or null to hide
                faces={defaultCascadeFaces}                     // Avatar gradients in the pill: [from, to][]
                title="The toolkit trusted by teams who"        // Headline, blurs in word by word
                titleHighlight="ship"                           // Last word, gets the hand-drawn underline
                description="Join the product teams building faster, better-looking interfaces with React Vibe."
                primaryAction={defaultCascadePrimaryAction}     // { label, href }, or null to hide
                secondaryAction={defaultCascadeSecondaryAction} // { label, href }, or null to hide

                // Logos
                caption="Powering 1,200+ product teams"         // Line above the logos, empty to hide
                logos={defaultCascadeLogos}                     // [{ name, mark?, image?, className? }]; needs more logos than columns to swap
                columns={6}                                     // Cells in the row
                swapInterval={1500}                             // ms between swaps; one cell changes each time
                pauseOnHover={true}                             // Stop swapping while the cursor is on the row

                // Look & layout
                showFrame={true}                                // Faint guide lines down the sides
                accentColor="#4f46e5"                           // Underline, top glow and focus rings
                scrollX={false}                                  // true: keeps its width and scrolls sideways on small screens · false: shrinks to fit
                width={1280}                                    // Width in px when scrollX is on
                height={760}                                    // Minimum height in px
                animateIn={true}                                // One-time blur-in entrance
                className=""                                    // Extra classes for the outer wrapper
            />
        </div>
    )
}

export default LogoCascadePreview