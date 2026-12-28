import FaultLineItems from '@/components/Docs/Blocks/500/FaultLine/FaultLineItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Heartbeat 500 Error Page Design for React | React Vibe",
    description:
        "Add a heartbeat-inspired 500 error page to your React app, featuring an animated ECG line, server error messaging, retry and home actions, and an incident ID.",
}

function FaultLine() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/500/fault-line" withTransition>
                <FaultLineItems />
            </RenderOnRoute>
        </div>
    )
}

export default FaultLine