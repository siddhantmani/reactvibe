import NotFoundRadarItems from '@/components/Docs/Blocks/404/NotFoundRadar/NotFoundRadarItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Error Page ready to drop block | React Vibe",
    description:
        "A React Not Found Component with a looping radar sweep, dotted background, and navigation links for a modern 404 page.",
}

function NotFoundRadar() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/404/not-found-radar" withTransition>
                <NotFoundRadarItems />
            </RenderOnRoute>
        </div>
    )
}

export default NotFoundRadar 