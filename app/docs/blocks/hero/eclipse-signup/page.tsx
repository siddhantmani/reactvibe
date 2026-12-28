import EclipseSignupItems from "@/components/Docs/Blocks/Hero/EclipseSignup/EclipseSignupItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Waitlist Signup Hero Section for React | React Vibe",
    description:
        "Create a SaaS landing page with a waitlist hero, launch countdown, email signup form, glowing background, and social proof for early access product launches.",
}

function EclipseSignup() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/hero/eclipse-signup" withTransition>
                <EclipseSignupItems />
            </RenderOnRoute>
        </div>
    )
}

export default EclipseSignup