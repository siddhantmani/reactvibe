import NotFoundPage from "@/components/Docs/Blocks/404/NotFoundPage";
import RenderOnRoute from "@/components/RenderOnRoute";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "9 Free Animated React 404 Page Components | React Vibe",
    description:
        "Nine free 404 error page templates for React and Next.js. Animated not found page designs with dark mode, built with Framer Motion. Just copy the code.",
    alternates: { canonical: "https://reactvibe.com/docs/blocks/404" },
};

function NotFound() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/404" withTransition>
                <NotFoundPage />;
            </RenderOnRoute>
        </div>
    )

}

export default NotFound 