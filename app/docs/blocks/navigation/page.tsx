import NavigationPage from "@/components/Docs/Blocks/Navigation/NavigationPage"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "4 React Navbar & Navigation Menu Components | React Vibe",
    description:
        "Four animated, responsive navbar components for React and Next.js, with mobile menus and dark mode. Built with Framer Motion. Free, just copy the code.",
    alternates: { canonical: "https://reactvibe.com/docs/blocks/navigation" },
};

function Navigation() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/navigation" withTransition>
                <NavigationPage />
            </RenderOnRoute>
        </div>
    )
}

export default Navigation