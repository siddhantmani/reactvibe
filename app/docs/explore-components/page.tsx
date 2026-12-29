import ExploreComponentsPage from "@/components/Docs/ExploreComponents/ExploreComponentsPage";
import RenderOnRoute from "@/components/RenderOnRoute";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "73 New Free Animated React Components | React Vibe",
    description:
        "See what's new in React Vibe: 73 animated React components, including hero sections, backgrounds, text effects and dashboard widgets. Free to copy and paste.",
    alternates: { canonical: "https://reactvibe.com/docs/explore-components" },
};

export default function ExploreComponents() {
    return (
        <div>
            <RenderOnRoute path="/docs/explore-components" withTransition>
                <ExploreComponentsPage />
            </RenderOnRoute>
        </div>
    );
}