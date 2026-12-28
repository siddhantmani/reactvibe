import HorizonItems from '@/components/Docs/Blocks/CTA/Horizon/HorizonItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Gradient Background CTA Section for React | React Vibe",
    description:
        "Add a React landing page CTA with a bold launch headline, dual action buttons, subtle star details, and a glowing gradient arch background for a polished design.",
}

function Horizon() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/cta/horizon" withTransition>
                <HorizonItems />
            </RenderOnRoute>
        </div>
    )
}

export default Horizon