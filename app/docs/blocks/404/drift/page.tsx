import DriftItems from '@/components/Docs/Blocks/404/drift/DriftItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Animated 404 Page Design | React Vibe",
    description:
        "A React 404 Page with a glowing animated orbit, floating particles, and navigation links. A responsive Not Found Page for light and dark themes.",
}

function Drift() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/404/drift" withTransition>
                <DriftItems />
            </RenderOnRoute>
        </div>
    )
}

export default Drift