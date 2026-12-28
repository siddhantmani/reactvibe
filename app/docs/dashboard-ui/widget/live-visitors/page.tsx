import React from 'react'
import { Metadata } from 'next'
import RenderOnRoute from '@/components/RenderOnRoute'
import LiveVisitorsItems from '@/components/Docs/Dashboard-UI/Widget/LiveVisitors/LiveVisitorsItems'

export const metadata: Metadata = {
    title: "React Live Visitors Dashboard | React Vibe",
    description:
        "Track website live visitors with a React Live Visitors Dashboard featuring recent traffic activity, top pages, and a compact live website analytics view.",
}

function LiveVisitors() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/widget/live-visitors" withTransition>
                <LiveVisitorsItems />
            </RenderOnRoute>
        </div>
    )
}

export default LiveVisitors