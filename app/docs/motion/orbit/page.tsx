import OrbitItems from '@/components/Docs/Motion/Orbit/OrbitItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'


export const metadata: Metadata = {
    title: "React Orbit Animation Component | React Vibe",
    description:
        "Create animated orbiting icon layouts with multiple circular rings, glowing particles, and interactive hover highlights for SaaS and product websites.",
}

function Orbit() {
    return (
        <div>
            <RenderOnRoute path="/docs/motion/orbit" withTransition>
                <OrbitItems />
            </RenderOnRoute>
        </div>
    )
}

export default Orbit