import MeshItems from "@/components/Docs/Blocks/500/Mesh/MeshItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Service Dependency 500 Error Page for React | React Vibe",
    description:
        "Add a service-dependency 500 error page to your React app, featuring a connected system diagram, highlighted API failure, service status indicators, and recovery actions.",
}

function Mesh() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/500/mesh" withTransition>
                <MeshItems />
            </RenderOnRoute>
        </div>
    )
}

export default Mesh