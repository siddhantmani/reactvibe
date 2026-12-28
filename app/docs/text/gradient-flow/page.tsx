import GradientFlowItems from "@/components/Docs/Text-Motion/GradientFlow/GradientFlowItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Animated Gradient Text Component for React | React Vibe",
    description:
        "Add animated gradient text to your React app with a flowing multicolor fill that shifts smoothly across each letter, creating vibrant, color-changing headlines.",
}

function GradientFlow() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/gradient-flow" withTransition>
                <GradientFlowItems />
            </RenderOnRoute>
        </div>
    )
}

export default GradientFlow