
import SatinItems from '@/components/Docs/Backgrounds/Satin/SatinItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Satin Animated Background Component for React | React Vibe",
    description:
        "Create elegant React backgrounds with flowing satin shapes, soft pink gradients, and smooth animated fabric-like effects.",
}

function Satin() {
    return (
        <div>
            <RenderOnRoute path="/docs/backgrounds/satin" withTransition>
                <SatinItems />
            </RenderOnRoute>
        </div>
    )
}

export default Satin