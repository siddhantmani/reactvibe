import GlitchItems from '@/components/Docs/Blocks/404/Glitch/GlitchItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Error Page Template | React Vibe",
    description:
        "A 404 Page Design with glitching typography, a copyable broken URL, and a report broken link action for a helpful Not Found Page.",
}

function Glitch() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/404/glitch" withTransition>
                <GlitchItems />
            </RenderOnRoute>
        </div>
    )
}

export default Glitch