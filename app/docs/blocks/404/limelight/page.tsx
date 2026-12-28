import LimelightItems from "@/components/Docs/Blocks/404/Limelight/LimelightItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Not Found Page | React Vibe",
    description:
        "A React 404 page with a Moving Light Text Effect, oversized error typography, and clear navigation links for a polished error page.",
}

function Limelight() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/404/limelight" withTransition>
                <LimelightItems />
            </RenderOnRoute>
        </div>
    )
}

export default Limelight