import TeamCapacityItems from "@/components/Docs/Dashboard-UI/List/TeamCapacity/TeamCapacityItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Team Capacity Component & Workload Tracker | React Vibe",
    description:
        "A React Team Capacity Component to track weekly workloads, employee capacity, allocated hours, and over-capacity team members.",
}

function TeamCapacity() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/list/team-capacity" withTransition>
                <TeamCapacityItems />
            </RenderOnRoute>
        </div>
    )
}

export default TeamCapacity