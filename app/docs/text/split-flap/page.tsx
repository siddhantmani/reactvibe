import SplitFlapItems from '@/components/Docs/Text-Motion/SplitFlap/SplitFlapItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Split-Flap Text Animation Component for React | React Vibe",
    description:
        "Add split-flap text animations to React with individual character tiles that cycle through random letters and symbols before settling into new phrases."
}

function SplitFlap() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/split-flap" withTransition>
                <SplitFlapItems />
            </RenderOnRoute>
        </div>
    )
}

export default SplitFlap