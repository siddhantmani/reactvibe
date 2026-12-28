import PlanStatusItems from '@/components/Docs/Dashboard-UI/Widget/PlanStatus/PlanStatusItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "React Plan Usage Widget | React Vibe",
    description:
        "Build a React Plan Usage Widget with subscription usage, usage limits, API tracking, trial status, and upgrade prompts for SaaS dashboards.",
}

function PlanStatus() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/widget/plan-status" withTransition>
                <PlanStatusItems />
            </RenderOnRoute>
        </div>
    )
}

export default PlanStatus