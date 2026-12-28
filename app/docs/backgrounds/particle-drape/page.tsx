
import ParticleDrapeItems from '@/components/Docs/Backgrounds/ParticleDrape/ParticleDrapeItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Particle Drape React Animated Background | React Vibe",
    description:
        "Create a flowing particle drape for React with a twisting mesh of fine dots, fabric-like folds, and soft highlights for atmospheric website backgrounds.",
}

function ParticleDrape() {
    return (
        <div>
            <RenderOnRoute path="/docs/backgrounds/particle-drape" withTransition>
                <ParticleDrapeItems />
            </RenderOnRoute>
        </div>
    )
}

export default ParticleDrape