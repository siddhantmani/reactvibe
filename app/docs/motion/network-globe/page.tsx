import NetworkGlobeItems from '@/components/Docs/Motion/NetworkGlobe/NetworkGlobeItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Animated Network Globe Component for React | React Vibe",
    description:
        "Add a stunning animated network globe to your React projects. Features a rotating dotted Earth, glowing location markers, connecting network routes, and interactive motion.",
}

function NetworkGlobe() {
    return (
        <div>
            <RenderOnRoute path="/docs/motion/network-globe" withTransition>
                <NetworkGlobeItems />
            </RenderOnRoute>
        </div>
    )
}

export default NetworkGlobe