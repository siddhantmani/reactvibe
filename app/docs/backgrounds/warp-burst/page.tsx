import WarpBurstItems from '@/components/Docs/Backgrounds/WarpBurst/WarpBurstItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Warp Burst React Animated Background | React Vibe",
    description: "Add a warp burst background to React with glowing purple light streaks radiating outward from a bright center, creating a dynamic speed effect.",
}

function WarpBurst() {
    return (
        <div>
            <RenderOnRoute path="/docs/backgrounds/warp-burst" withTransition>
                <WarpBurstItems />
            </RenderOnRoute>
        </div>
    )
}

export default WarpBurst