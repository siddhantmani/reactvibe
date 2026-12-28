import FlipItems from '@/components/Docs/Text-Motion/Flip/FlipItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Staggered Text Reveal Component for React | React Vibe",
    description:
        "Add a React text reveal component with staggered letter entrances, a subtle flip motion, and a blur-to-focus transition for animated headings and hero text.",
}

function Flip() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/flip" withTransition>
                <FlipItems />
            </RenderOnRoute>
        </div>
    )
}

export default Flip