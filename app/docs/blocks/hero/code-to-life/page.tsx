import CodeToLifeItems from '@/components/Docs/Blocks/Hero/CodeToLife/CodeToLifeItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Developer Tool Hero Section for React | React Vibe",
    description:
        "Build a developer tool hero section with a code editor preview, live component demo, install command, and calls to action for a copy-ready React library.",
}

function CodeToLife() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/hero/code-to-life" withTransition>
                <CodeToLifeItems />
            </RenderOnRoute>
        </div>
    )
}

export default CodeToLife