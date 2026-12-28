
import FlowFieldItems from '@/components/Docs/Backgrounds/FlowField/FlowFieldItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Flow Field Animated Background Component | React Vibe",
    description:
        "Create an interactive React background with flowing particle trails, organic motion, and subtle teal highlights for modern web designs.",
}

function FlowField() {
    return (
        <div>
            <RenderOnRoute path="/docs/backgrounds/flow-field" withTransition>
                <FlowFieldItems />
            </RenderOnRoute>
        </div>
    )
}

export default FlowField