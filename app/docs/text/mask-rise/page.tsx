import MaskRiseItems from '@/components/Docs/Text-Motion/MaskRise/MaskRiseItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Text Reveal Component for React with Word Rise | React Vibe",
    description:
        "Add a React text reveal with words rising into place one by one, using a staggered upward motion and a masked entrance for animated headings and hero text.",
}

function MaskRise() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/mask-rise" withTransition>
                <MaskRiseItems />
            </RenderOnRoute>
        </div>
    )
}

export default MaskRise