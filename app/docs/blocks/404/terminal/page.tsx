import TerminalItems from '@/components/Docs/Blocks/404/Terminal/TerminalItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Terminal 404 Page React Component | React Vibe",
    description:
        "Add a terminal-style 404 page to your React app, with HTTP error details, a suggested destination, and clear navigation links to guide visitors back.",
}

function Terminal() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/404/terminal" withTransition>
                <TerminalItems />
            </RenderOnRoute>
        </div>
    )
}

export default Terminal