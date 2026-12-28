import FilamentsItems from '@/components/Docs/Backgrounds/Filaments/FilamentsItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Filaments React Animated Background | React Vibe",
    description:
        "Add glowing filament effects to React with flowing white light trails that ripple and twist along the edges, creating an atmospheric animated background.",
}

function Filaments() {
    return (
        <div>
            <RenderOnRoute path="/docs/backgrounds/filaments" withTransition>
                <FilamentsItems />
            </RenderOnRoute>
        </div>
    )
}

export default Filaments