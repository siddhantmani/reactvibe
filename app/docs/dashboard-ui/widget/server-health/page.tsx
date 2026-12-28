import ServerHealthItems from '@/components/Docs/Dashboard-UI/Widget/ServerHealth/ServerHealthItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "React Server Health Widget | React Vibe",
    description:
        "Build a React Server Health Widget with CPU, memory, and disk usage gauges, server uptime, load average, and resource monitoring metrics.",
}

function ServerHealth() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/widget/server-health" withTransition>
                <ServerHealthItems />
            </RenderOnRoute>
        </div>
    )
}

export default ServerHealth