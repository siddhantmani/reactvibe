import GoalRingItems from '@/components/Docs/Dashboard-UI/Widget/GoalRing/GoalRingItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Goal Tracking Component & Pace Calculator | React Vibe",
    description:
        "Build a React Goal Tracking Component with a circular progress ring, channel breakdown, remaining time, and a Goal Pace Calculator for daily targets.",
}

function GoalRing() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/widget/goal-ring" withTransition>
                <GoalRingItems />
            </RenderOnRoute>
        </div>
    )
}

export default GoalRing