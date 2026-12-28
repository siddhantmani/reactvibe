import SynapseItems from '@/components/Docs/Blocks/CTA/Synapse/SynapseItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "SaaS Integration CTA Section for React | React Vibe",
    description:
        "Showcase a SaaS integration CTA section in React, with a central app hub, connected tool icons, animated paths, and actions to connect tools or browse integrations.",
}

function Synapse() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/cta/synapse" withTransition>
                <SynapseItems />
            </RenderOnRoute>
        </div>
    )
}

export default Synapse