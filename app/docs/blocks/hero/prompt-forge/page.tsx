import PromptForgeItems from '@/components/Docs/Blocks/Hero/PromptForge/PromptForgeItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
    title: "AI Prompt Hero Section for React | React Vibe",
    description:
        "Build an AI-powered landing page hero with a prompt input, model selector, attachment button, and suggested prompts for generating React components from text.",
}

function PromptForge() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/hero/prompt-forge" withTransition>
                <PromptForgeItems />
            </RenderOnRoute>
        </div>
    )
}

export default PromptForge