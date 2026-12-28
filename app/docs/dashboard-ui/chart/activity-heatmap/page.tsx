import ActivityHeatmapItems from '@/components/Docs/Dashboard-UI/Chart/ActivityHeatmap/ActivityHeatmapItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "GitHub Contribution Graph & Activity Chart | React Vibe",
    description:
        "Build a React GitHub Contribution Graph with a color-coded Contribution Activity Chart, daily activity levels, contribution totals, and streak tracking.",
}

function ActivityHeatmap() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/chart/activity-heatmap" withTransition>
                <ActivityHeatmapItems/>
            </RenderOnRoute>
        </div>
    )
}

export default ActivityHeatmap