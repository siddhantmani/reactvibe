import FAQPage from "@/components/Docs/Blocks/FAQ/FAQPage"
import RenderOnRoute from "@/components/RenderOnRoute";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "4 Free React FAQ Sections and Accordions | React Vibe",
    description:
        "Four animated React FAQ components for landing pages and product pages. Accordion and split FAQ section designs with dark mode. Free, just copy the code.",
    alternates: { canonical: "https://reactvibe.com/docs/blocks/faq" },
};

function FAQ() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/faq" withTransition>
                <FAQPage />
            </RenderOnRoute>
        </div>
    )

}

export default FAQ