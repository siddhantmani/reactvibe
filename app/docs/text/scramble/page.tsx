import ScrambleItems from '@/components/Docs/Text-Motion/Scramble/ScrambleItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'


export const metadata: Metadata = {
    title: "Decrypted Text Animation Component for React | React Vibe",
    description:
        "Add a decrypted text animation to your React app with scrambled characters that gradually resolve into readable words, creating a terminal-inspired text reveal effect.",
}

function Scramble() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/scramble" withTransition>
                <ScrambleItems />
            </RenderOnRoute>
        </div>
    )
}

export default Scramble