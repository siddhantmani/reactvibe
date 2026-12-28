import WaveItems from "@/components/Docs/Text-Motion/Wave/WaveItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"


export const metadata: Metadata = {
    title: "Wavy Text Animation Component for React | React Vibe",
    description:
        "Add a wavy text animation to your React app with flowing, character-by-character vertical movement, creating a subtle ripple effect for headings and UI text.",
}

function Wave() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/wave" withTransition>
                <WaveItems />
            </RenderOnRoute>
        </div>
    )
}

export default Wave