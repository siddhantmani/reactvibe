import ConversionFunnelItems from '@/components/Docs/Dashboard-UI/Chart/ConversionFunnel/ConversionFunnelItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Conversion Funnel Chart | React Vibe",
    description:
        "A React Conversion Funnel Chart for a Funnel Analytics Dashboard, showing Conversion Rate by Funnel Stage, user drop-offs, and 7-, 30-, or 90-day trends.",
}

function ConversionFunnel() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/chart/conversion-funnel" withTransition>
                <ConversionFunnelItems />
            </RenderOnRoute>
        </div>
    )
}

export default ConversionFunnel