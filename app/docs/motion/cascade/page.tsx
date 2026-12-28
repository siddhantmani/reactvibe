import CascadeItems from '@/components/Docs/Motion/Cascade/CascadeItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "AI Model Organization Chart | React Vibe",
    description:
        "Build an AI Model Organization Chart to visualize AI labs, their models, and provider relationships with interactive connection highlighting in React.",
}

function Cascade() {
    return (
        <div>
            <RenderOnRoute path="/docs/motion/cascade" withTransition>
                <CascadeItems />
            </RenderOnRoute>
        </div>
    )
}

export default Cascade