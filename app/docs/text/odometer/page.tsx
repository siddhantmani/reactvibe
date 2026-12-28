import OdometerItems from "@/components/Docs/Text-Motion/Odometer/OdometerItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Animated Number Counter for React | React Vibe",
    description:
        "Add an animated number counter to your React app with smooth counting transitions, rolling digit movement, blur effects, and supporting labels for statistics and metrics.",
}

function Odometer() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/odometer" withTransition>
                <OdometerItems />
            </RenderOnRoute>
        </div>
    )
}

export default Odometer