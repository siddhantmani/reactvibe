import TestimonialsPage from "@/components/Docs/Blocks/Testimonials/TestimonialsPage"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "3 Free React Testimonial Components | React Vibe",
    description:
        "Three animated landing page testimonial sections for React and Next.js. Show customer reviews and social proof, with dark mode. Free, just copy the code.",
    alternates: { canonical: "https://reactvibe.com/docs/blocks/testimonials" },
};

function Testimonials() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/testimonials" withTransition>
                <TestimonialsPage />
            </RenderOnRoute>
        </div>
    )
}

export default Testimonials