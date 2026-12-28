import HighlighterItems from "@/components/Docs/Text-Motion/Highlighter/HighlighterItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Animated Text Highlight Component for React | React Vibe",
    description:
        "Add animated text highlights to React headings with colored background emphasis, hand-drawn underline effects, and smooth transitions to make key phrases stand out.",
}

function Highlighter() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/highlighter" withTransition>
                <HighlighterItems />
            </RenderOnRoute>
        </div>
    )
}

export default Highlighter