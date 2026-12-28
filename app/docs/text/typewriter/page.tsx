import TypewriterItems from "@/components/Docs/Text-Motion/Typewriter/TypewriterItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Typewriter Text Animation Component for React | React Vibe",
    description:
        "Add a typewriter text animation to React with words typed and erased character by character, a blinking cursor, and a colored accent for dynamic headlines.",
}

function Typewriter() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/typewriter" withTransition>
                <TypewriterItems />
            </RenderOnRoute>
        </div>
    )
}

export default Typewriter