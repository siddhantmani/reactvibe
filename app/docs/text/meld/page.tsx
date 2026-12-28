import MeldItems from '@/components/Docs/Text-Motion/Meld/MeldItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Rotating Text Animation Component for React | React Vibe",
    description:
        "Add rotating text to your React app with cycling words, vibrant color changes, and a pixelated glitch transition that swaps each headline phrase in a loop.",
}

function Meld() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/meld" withTransition>
                <MeldItems />
            </RenderOnRoute>
        </div>
    )
}

export default Meld