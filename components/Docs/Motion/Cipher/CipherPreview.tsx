"use client"

import Cipher, { defaultCharset, defaultPlaintext, defaultTags } from './Cipher'

function CipherPreview() {
    return (
        <div>
            <Cipher
                plaintext={defaultPlaintext}        // The message shown in plain text (and revealed on hover)
                mode="encrypt"                      // "encrypt" (plain → sealed) or "decrypt" (sealed → plain)
                accentColor="#10b981"               // Core, ring, tokens and ciphertext color

                // Cards
                plainTitle="PLAIN TEXT"             // Label on the plain text card
                plainStatus="draft"                 // Badge on the plain text card
                cipherTitle="ENCRYPTED"             // Label on the encrypted card
                cipherStatus="sealed"               // Badge on the encrypted card
                cardWidth={330}                     // Width of each card in px
                cardHeight={248}                    // Height of each card in px
                cardRadius={16}                     // Corner radius of each card

                // Ciphertext
                cipherLength={96}                   // Number of scrambled characters
                groupSize={8}                       // Adds a space every N characters, 0 for none
                charset={defaultCharset}            // Characters the scramble picks from
                scrambleSpeed={110}                 // Milliseconds between scrambles
                revealOnHover={true}                // Hovering the encrypted card decodes it left to right
                revealSpeed={18}                    // Milliseconds per character while decoding

                // Beams
                beamLength={80}                     // Length of each beam between a card and the core
                beamStyle="solid"                   // "solid", "dashed" or "dotted"
                beamColor=""                        // Leave empty for adaptive light/dark, or pass a hex
                beamWidth={1}                       // Beam thickness
                showTokens={true}                   // Bit tokens travelling along the beams
                tokens={["01", "10", "11"]}         // Text of each token
                tokenSpeed={1.8}                    // Seconds for a token to cross a beam
                tokenStagger={0.6}                  // Delay between tokens, in seconds

                // Core
                coreSize={160}                      // Size of the lock core including its ring
                ringSpeed={14}                      // Seconds per rotation of the dashed ring
                ringStyle="dashed"                  // "solid", "dashed" or "dotted"
                coreGlow={true}                     // Soft glow behind the core
                corePulse={false}                   // Ripple that keeps expanding from the core

                // Tags
                tags={defaultTags}                  // Pills under the cards
                showTags={true}                     // Show or hide the pills

                // Behaviour
                animateIn={true}                    // One-time entrance: core pops in, cards slide in, tags rise
                paused={false}                      // Freeze every animation (and the scramble)
            />
        </div>
    )
}

export default CipherPreview