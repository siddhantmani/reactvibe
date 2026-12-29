import BackgroundOverviewPage from "@/components/Docs/Backgrounds/BackgroundOverviewPage";
import RenderOnRoute from "@/components/RenderOnRoute";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "15 Free Animated Background Components | React Vibe",
    description:
        "Interactive React background effects for hero sections, including canvas and WebGL animations. Light and dark mode included. Free, just copy the code.",
    alternates: { canonical: "https://reactvibe.com/docs/backgrounds/overview" },
};

function BackgroundOverview() {
    return (
        <div>
            <RenderOnRoute path="/docs/backgrounds/overview" withTransition>
                <BackgroundOverviewPage />
            </RenderOnRoute>
        </div>
    );
}

export default BackgroundOverview;