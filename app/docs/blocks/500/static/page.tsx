import StaticItems from '@/components/Docs/Blocks/500/Static/StaticItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Signal Loss 500 Error Page for React | React Vibe",
    description:
        "Add a signal-loss 500 error page to your React app, featuring distorted 500 typography, CRT scan-line effects, server error messaging, and recovery actions.",
}

function Static() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/500/static" withTransition>
                <StaticItems />
            </RenderOnRoute>
        </div>
    )
}

export default Static