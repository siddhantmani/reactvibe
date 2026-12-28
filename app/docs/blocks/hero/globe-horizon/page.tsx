import GlobeHorizonItems from '@/components/Docs/Blocks/Hero/GlobeHorizon/GlobeHorizonItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Animated Globe Hero Section for React | React Vibe",
    description:
        "Build stunning landing pages with an animated globe hero section for React. Features a rotating 3D-style globe, glowing network routes, live location markers, and customizable CTAs.",
}

function GlobeHorizon() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/hero/globe-horizon" withTransition>
                <GlobeHorizonItems />
            </RenderOnRoute>
        </div>
    )
}

export default GlobeHorizon