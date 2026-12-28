
import DotWaveItems from '@/components/Docs/Backgrounds/DotWave/DotWaveItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Animated Dot Wave Background Component | React Vibe",
    description:
        "Add an animated dot grid background to React with flowing particle waves, subtle cyan highlights, and smooth motion effects.",
}

function DotWave() {
    return (
        <div>
            <RenderOnRoute path="/docs/backgrounds/dot-wave" withTransition>
                <DotWaveItems />
            </RenderOnRoute>
        </div>
    )
}

export default DotWave