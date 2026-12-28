import FractureItems from '@/components/Docs/Blocks/500/Fracture/FractureItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Glitch Effect 500 Error Page for React | React Vibe",
    description:
        "Add a glitch-style 500 error page to your React app, with sliced 500 typography, scan-line details, server-error messaging, and retry and home actions.",
}

function Fracture() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/500/fracture" withTransition>
                <FractureItems />
            </RenderOnRoute>
        </div>
    )
}

export default Fracture