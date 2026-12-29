import ServerErrorPage from "@/components/Docs/Blocks/500/ServerErrorPage";
import RenderOnRoute from "@/components/RenderOnRoute";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "5 Free Animated React 500 Error Page Components | React Vibe",
    description:
        "Five free custom 500 error page designs for React and Next.js. Animated internal server error UI with dark mode, built with Framer Motion. Copy the code.",
    alternates: { canonical: "https://reactvibe.com/docs/blocks/500" },
};

function ServerError() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/500" withTransition>
                <ServerErrorPage />
            </RenderOnRoute>
        </div>
    )
}

export default ServerError