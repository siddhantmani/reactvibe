import MergeGraphItems from '@/components/Docs/Motion/MergeGraph/MergeGraphItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'


export const metadata: Metadata = {
    title: "Git Graph Animation | React Vibe",
    description:
        "Build a Git Graph Animation and Git Branch Animation in React to visualize commits, branching, merging, and deployment workflows.",
}

function MergeGraph() {
    return (
        <div>
            <RenderOnRoute path="/docs/motion/merge-graph" withTransition>
                <MergeGraphItems />
            </RenderOnRoute>
        </div>
    )
}

export default MergeGraph