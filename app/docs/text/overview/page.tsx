import TextOverviewPage from "@/components/Docs/Text-Motion/TextOverviewPage";
import RenderOnRoute from "@/components/RenderOnRoute";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "14 Free React Text Animation Components | React Vibe",
    description:
        "Animated React text effects: typewriter, scramble, shimmer, split flap, text reveal and more. Built with Framer Motion. Free, just copy the code.",
    alternates: { canonical: "https://reactvibe.com/docs/text/overview" },
};

function TextOverview() {
    return (
        <div>
            <RenderOnRoute path="/docs/text/overview" withTransition>
                <TextOverviewPage />
            </RenderOnRoute>
        </div>
    );
}

export default TextOverview;