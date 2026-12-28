import SilkFlowItems from '@/components/Docs/Backgrounds/SilkFlow/SilkFlowItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Silk Flow React Animated Background | React Vibe",
    description:
        "Create flowing purple silk wave effects with this animated React background, featuring luminous particle lines and smooth motion for modern websites.",
}

function SilkFlow() {
    return (
        <div>
            <RenderOnRoute path="/docs/backgrounds/silk-flow" withTransition>
                <SilkFlowItems />
            </RenderOnRoute>
        </div>
    )
}

export default SilkFlow