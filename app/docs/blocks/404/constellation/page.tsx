import ConstellationItems from '@/components/Docs/Blocks/404/Constellation/ConstellationItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Animated Constellation 404 Page for React | React Vibe",
    description:
        "Create a constellation-style 404 page in React, featuring a star-connected 404 illustration, subtle space details, and helpful navigation links to guide visitors home.",
}

function Constellation() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/404/constellation" withTransition>
                <ConstellationItems />
            </RenderOnRoute>
        </div>
    )
}

export default Constellation