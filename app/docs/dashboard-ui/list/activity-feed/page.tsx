import ActivityFeedItems from '@/components/Docs/Dashboard-UI/List/ActivityFeed/ActivityFeedItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Rotating Activity Feed Component | React Vibe",
    description:
        "Build a React Activity Feed Component with continuously rotating updates, user avatars, timestamps, and animated activity items for SaaS dashboards.",
}

function ActivityFeed() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/list/activity-feed" withTransition>
                <ActivityFeedItems />
            </RenderOnRoute>
        </div>
    )
}

export default ActivityFeed