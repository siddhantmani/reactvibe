import MarqueeItems from '@/components/Docs/Blocks/CTA/Marquee/MarqueeItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Landing Page CTA with Feature Badges for React | React Vibe",
    description:
        "Add a React landing page CTA with a launch headline, component and GitHub buttons, plus feature badges for tools, animations, and UI capabilities at a glance.",
}

function Marquee() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/cta/marquee" withTransition>
                <MarqueeItems />
            </RenderOnRoute>
        </div>
    )
}

export default Marquee