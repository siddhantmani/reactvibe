import BrokenPathItems from '@/components/Docs/Blocks/404/BrokenPath/BrokenPathItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "404 Page React with Breadcrumb Trail | React Vibe",
    description:
        "A Not Found Page with an animated breadcrumb trail, glowing endpoint, and navigation links to recover from broken routes. Supports light and dark themes.",
}

function BrokenPath() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/404/broken-path" withTransition>
                <BrokenPathItems />
            </RenderOnRoute>
        </div>
    )
}

export default BrokenPath