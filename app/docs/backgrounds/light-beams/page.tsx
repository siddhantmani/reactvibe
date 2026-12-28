import LightBeamsItems from '@/components/Docs/Backgrounds/LightBeams/LightBeamsItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Animated Light Beams Background for React | React Vibe",
    description:
        "Create atmospheric React backgrounds with animated light beams, soft spotlight rays, and floating dust particles. Customize the lighting effect for landing pages and hero sections.",
}

function LightBeams() {
    return (
        <div>
            <RenderOnRoute path="/docs/backgrounds/light-beams" withTransition>
                <LightBeamsItems />
            </RenderOnRoute>
        </div>
    )
}

export default LightBeams