import LiquidItems from '@/components/Docs/Blocks/404/Liquid/LiquidItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Animated Wave 404 Page React Component | React Vibe",
    description:
        "Add an animated wave-style 404 page to your React app, featuring a bold 404 graphic, playful underwater message, navigation links, and dark and light themes.",
}

function Liquid() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/404/liquid" withTransition>
                <LiquidItems />
            </RenderOnRoute>
        </div>
    )
}

export default Liquid