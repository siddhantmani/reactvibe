import UptimeMonitorItems from '@/components/Docs/Dashboard-UI/Widget/UptimeMonitor/UptimeMonitorItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "System Uptime Dashboard | React Vibe",
    description:
        "Build an API Health Status Component with individual service health, service availability, uptime history, and operational status indicators for React apps.",
}

function UptimeMonitor() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/widget/uptime-monitor" withTransition>
                <UptimeMonitorItems />
            </RenderOnRoute>
        </div>
    )
}

export default UptimeMonitor