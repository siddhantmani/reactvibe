import ParticleOceanItems from '@/components/Docs/Backgrounds/ParticleOcean/ParticleOceanItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Particle Ocean Background Animation | React Vibe",
    description:
        "Create a flowing particle ocean background with animated dots and wave patterns for immersive React landing pages and hero sections.",
}

function ParticleOcean() {
    return (
        <div>
            <RenderOnRoute path="/docs/backgrounds/particle-ocean" withTransition>
                <ParticleOceanItems />
            </RenderOnRoute>
        </div>
    )
}

export default ParticleOcean