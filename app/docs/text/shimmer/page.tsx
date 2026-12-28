import ShimmerItems from '@/components/Docs/Text-Motion/Shimmer/ShimmerItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Shimmer Text Animation Component for React | React Vibe",
    description:
        "Add a shimmer text animation to React with a soft highlight that sweeps across each letter, creating a subtle shine for headlines, labels, and calls to action.",
}

function Shimmer() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/shimmer" withTransition>
                <ShimmerItems />
            </RenderOnRoute>
        </div>
    )
}

export default Shimmer