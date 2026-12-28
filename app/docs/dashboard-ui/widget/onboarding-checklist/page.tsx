import OnboardingChecklistItems from "@/components/Docs/Dashboard-UI/Widget/OnboardingChecklist/OnboardingChecklistItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "User Onboarding Progress Widget | React Vibe",
    description:
        "Build a React User Onboarding Progress Widget with a dashboard onboarding checklist, completed setup steps, progress tracking, and product activation actions.",
}

function OnboardingChecklist() {
    return (
        <div>
            <RenderOnRoute path="/docs/dashboard-ui/widget/onboarding-checklist" withTransition>
                <OnboardingChecklistItems />
            </RenderOnRoute>
        </div>
    )
}

export default OnboardingChecklist