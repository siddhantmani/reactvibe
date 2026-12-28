import TodayScheduleItems from '@/components/Docs/Dashboard-UI/Widget/TodaySchedule/TodayScheduleItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Today Schedule Widget with Live Time Indicator",
    description:
        "Build a Today Schedule Widget with a live current time indicator, daily events, upcoming meetings, and a clear timeline for React dashboards.",
}

function TodaySchedule() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/widget/today-schedule" withTransition>
                <TodayScheduleItems />
            </RenderOnRoute>
        </div>
    )
}

export default TodaySchedule