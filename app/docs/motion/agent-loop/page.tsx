import AgentLoopItems from "@/components/Docs/Motion/AgentLoop/AgentLoopItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "AI Tool Calling Animation | React Vibe",
    description:
        "Build an AI Tool Calling Animation with a looping agent workflow, interactive steps, and hover-paused motion for modern AI product interfaces.",
}

function AgentLoop() {
    return (
        <div>
            <RenderOnRoute path="/docs/motion/agent-loop" withTransition>
                <AgentLoopItems />
            </RenderOnRoute>
        </div>
    )
}

export default AgentLoop