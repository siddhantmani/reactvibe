import MotionOverviewPage from "@/components/Docs/Motion/MotionOverviewPage";
import RenderOnRoute from "@/components/RenderOnRoute";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "20+ Free Framer Motion Components for React | React Vibe",
    description:
        "Animated flow diagrams, AI agent loops, data pipelines and network globes for React and Next.js. Built with Framer Motion. Free, just copy the code.",
    alternates: { canonical: "https://reactvibe.com/docs/motion/overview" },
};

function Overview() {
    return (
        <div>
            <RenderOnRoute path="/docs/motion/overview" withTransition>
                <MotionOverviewPage />
            </RenderOnRoute>
        </div>
    );
}

export default Overview;