import PricingPage from "@/components/Docs/Blocks/Pricing/PricingPage";
import RenderOnRoute from "@/components/RenderOnRoute";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "4 Free React Pricing Section Components | React Vibe",
    description:
        "Four animated SaaS pricing components for React and Next.js, with a monthly and yearly toggle and dark mode. Built with Framer Motion. Just copy the code.",
    alternates: { canonical: "https://reactvibe.com/docs/blocks/pricing" },
};

export default function Pricing() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/pricing" withTransition>
                <PricingPage />
            </RenderOnRoute>
        </div>
    );
}