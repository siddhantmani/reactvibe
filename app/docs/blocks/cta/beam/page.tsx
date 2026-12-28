import BeamItems from '@/components/Docs/Blocks/CTA/Beam/BeamItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Website CTA Block Component for React | React Vibe",
    description:
        "Use this React marketing CTA section with a launch-focused headline, version badge, glowing border, start-building and docs buttons, and dark and light themes.",
}

function Beam() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/cta/beam" withTransition>
                <BeamItems />
            </RenderOnRoute>
        </div>
    )
}

export default Beam