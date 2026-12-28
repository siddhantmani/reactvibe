import MeteorShowerItems from '@/components/Docs/Backgrounds/MeteorShower/MeteorShowerItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Meteor Shower React Animated Background | React Vibe",
    description:
        "Add a meteor shower background to React projects with glowing purple streaks and fading trails for a striking animated hero section.",
}

function MeteorShower() {
    return (
        <div>
            <RenderOnRoute path="/docs/backgrounds/meteor-shower" withTransition>
                <MeteorShowerItems />
            </RenderOnRoute>
        </div>
    )
}

export default MeteorShower