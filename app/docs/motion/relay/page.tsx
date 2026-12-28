import RelayItems from '@/components/Docs/Motion/Relay/RelayItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Forecast Engine Visualization | React Vibe",
    description:
        "A React forecast engine visualization showing data flow animation, data integration visualization, and data pipeline animation from multiple weather sources.",
}

function Relay() {
    return (
        <div>
            <RenderOnRoute path="/docs/motion/relay" withTransition>
                <RelayItems />
            </RenderOnRoute>
        </div>
    )
}

export default Relay