import LiveRegionsItems from '@/components/Docs/Blocks/Hero/LiveRegions/LiveRegionsItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Edge Network Hero Section for React | React Vibe",
    description:
        "Showcase global infrastructure with an edge network hero featuring an animated globe, live request panel, regional latency metrics, and deployment calls to action.",
}

function LiveRegions() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/hero/live-regions" withTransition>
                <LiveRegionsItems />
            </RenderOnRoute>
        </div>
    )
}

export default LiveRegions