import HeroPage from "@/components/Docs/Blocks/Hero/HeroPage"
import RenderOnRoute from "@/components/RenderOnRoute";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "8 Free React Hero Section Components for SaaS | React Vibe",
    description:
        "Eight animated hero section templates for SaaS landing pages. Built with React and Framer Motion, with dark mode. Free, just copy and paste the code.",
    alternates: { canonical: "https://reactvibe.com/docs/blocks/hero" },
};

function Hero() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/hero" withTransition>
                <HeroPage />
            </RenderOnRoute>
        </div>
    )

}

export default Hero