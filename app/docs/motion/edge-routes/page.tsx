import EdgeRoutesItems from '@/components/Docs/Motion/EdgeRoutes/EdgeRoutesItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'


export const metadata: Metadata = {
    title: "Network Path Animation | React Vibe",
    description:
        "Build a React Network Path Animation with interactive routes, edge locations, and latency details for modern network visualizations.",
}

function EdgeRoutes() {
    return (
        <div>
            <RenderOnRoute path="/docs/motion/edge-routes" withTransition>
                <EdgeRoutesItems />
            </RenderOnRoute>
        </div>
    )
}

export default EdgeRoutes