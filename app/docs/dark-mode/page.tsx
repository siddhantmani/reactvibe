import DarkModePage from "@/components/Docs/DarkMode/DarkModePage";
import RenderOnRoute from "@/components/RenderOnRoute";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "React Dark Mode Toggle Component for Next.js | React Vibe",
    description:
        "Add dark mode to your React or Next.js website with a free, custom toggle component. Works with Tailwind CSS and every React Vibe component. Copy the code.",
    alternates: { canonical: "https://reactvibe.com/docs/dark-mode" },
};

function DarkMode() {
    return (
        <div>
            <RenderOnRoute path="/docs/dark-mode" withTransition>
                <DarkModePage />
            </RenderOnRoute>
        </div>
    );
}

export default DarkMode;