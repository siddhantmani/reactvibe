import OutlineFillItems from '@/components/Docs/Text-Motion/OutlineFill/OutlineFillItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Animated Text Fill Component for React | React Vibe",
    description:
        "Add an animated text fill effect to your React app, featuring outlined typography, smooth color-fill transitions, and looping animations for expressive headlines.",
}

function OutlineFill() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/outline-fill" withTransition>
                <OutlineFillItems />
            </RenderOnRoute>
        </div>
    )
}

export default OutlineFill