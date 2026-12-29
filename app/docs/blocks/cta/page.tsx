import CTAPage from "@/components/Docs/Blocks/CTA/CTAPage";
import RenderOnRoute from "@/components/RenderOnRoute";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "7 Free React Call to Action (CTA) Sections | React Vibe",
    description:
        "Seven animated CTA sections for SaaS landing pages and marketing websites. Built with React and Framer Motion, with dark mode. Free, just copy the code.",
    alternates: { canonical: "https://reactvibe.com/docs/blocks/cta" },
};

function CTA() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/cta" withTransition>
                <CTAPage />
            </RenderOnRoute>
        </div>
    )
}

export default CTA