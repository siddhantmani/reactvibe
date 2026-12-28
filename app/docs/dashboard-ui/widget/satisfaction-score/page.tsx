import SatisfactionScoreItems from '@/components/Docs/Dashboard-UI/Widget/SatisfactionScore/SatisfactionScoreItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Customer Satisfaction Gauge | React Vibe",
    description:
        "Build a React Customer Satisfaction Gauge with an animated score indicator, NPS rating, customer response breakdown, and satisfaction metrics.",
}

function SatisfactionScore() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/widget/satisfaction-score" withTransition>
                <SatisfactionScoreItems />
            </RenderOnRoute>
        </div>
    )
}

export default SatisfactionScore