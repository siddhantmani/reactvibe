import LogoCascadeItems from '@/components/Docs/Blocks/Hero/LogoCascade/LogoCascadeItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Animated Logo Carousel Hero Section for React | React Vibe",
    description:
        "Build a SaaS landing page with a logo carousel hero, star rating badge, clear calls to action, and a rotating customer logo strip that adds social proof.",
}

function LogoCascade() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/hero/logo-cascade" withTransition>
                <LogoCascadeItems />
            </RenderOnRoute>
        </div>
    )
}

export default LogoCascade