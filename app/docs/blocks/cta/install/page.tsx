import InstallItems from "@/components/Docs/Blocks/CTA/Install/InstallItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "React Installation CTA Block for Developers | React Vibe",
    description:
        "Add a React installation CTA with npm, pnpm, yarn, and bun commands, a copy button, and setup highlights for a quick, simple, no-signup component workflow.",
}

function Install() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/cta/install" withTransition>
                <InstallItems />
            </RenderOnRoute>
        </div>
    )
}

export default Install