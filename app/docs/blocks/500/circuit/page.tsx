import CircuitItems from '@/components/Docs/Blocks/500/Circuit/CircuitItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Connection Lost 500 Error Page for React | React Vibe",
    description:
        "Show a connection-lost 500 error page in your React app, featuring a broken network path, retry and home actions, a copyable error ID, and support links.",
}

function Circuit() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/500/circuit" withTransition>
                <CircuitItems />
            </RenderOnRoute>
        </div>
    )
}

export default Circuit