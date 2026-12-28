import GravityWellItems from "@/components/Docs/Backgrounds/GravityWell/GravityWellItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Gravity Well React Animated Background | React Vibe",
    description:
        "Create a glowing gravity well background for React with swirling particle rings that curve inward, forming a luminous vortex for modern website hero sections.",
}

function GravityWell() {
    return (
        <div>
            <RenderOnRoute path="/docs/backgrounds/gravity-well" withTransition>
                <GravityWellItems />
            </RenderOnRoute>
        </div>
    )
}

export default GravityWell