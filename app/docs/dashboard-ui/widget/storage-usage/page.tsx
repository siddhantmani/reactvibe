import StorageUsageItems from '@/components/Docs/Dashboard-UI/Widget/StorageUsage/StorageUsageItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "React Storage Breakdown Component | React Vibe",
    description:
        "Build a Storage Usage Dashboard with SaaS Storage Usage, Storage Usage by File Type, and a Storage Limit Tracker for React applications.",
}

function StorageUsage() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/widget/storage-usage" withTransition>
                <StorageUsageItems />
            </RenderOnRoute>
        </div>
    )
}

export default StorageUsage