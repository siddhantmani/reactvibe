import KPIStatCardItems from '@/components/Docs/Dashboard-UI/Widget/KPIStatCard/KPIStatCardItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Active Users Growth Chart | React Analytics Widget",
    description:
        "Build an Active Users Dashboard with user analytics, growth tracking, and an interactive chart with 7, 30, and 90-day filters for React applications.",
}

function KPIStatCard() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/widget/kpi-stat-card" withTransition>
                <KPIStatCardItems />
            </RenderOnRoute>
        </div>
    )
}

export default KPIStatCard