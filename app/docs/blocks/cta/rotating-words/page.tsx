import RotatingWordsItems from '@/components/Docs/Blocks/CTA/RotatingWords/RotatingWordsItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Minimal React CTA Section with Bold Typography | React Vibe",
    description:
        "Add a minimal React CTA section with oversized two-tone typography, concise supporting text, and a prominent get-started button for a clean landing page design.",
}

function RotatingWords() {
    return (
        <RenderOnRoute path="/docs/blocks/cta/rotating-words" withTransition>
            <RotatingWordsItems />
        </RenderOnRoute>
    )
}

export default RotatingWords