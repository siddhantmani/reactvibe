import LanternItems from '@/components/Docs/Text-Motion/Lantern/LanternItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Shimmer Text Component for React | React Vibe",
    description:
        "Add a React shimmer text component with a moving light highlight that sweeps across letters, creating a smooth shine effect for headlines, labels, and UI elements.",
}

function Lantern() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/lantern" withTransition>
                <LanternItems />
            </RenderOnRoute>
        </div>
    )
}

export default Lantern