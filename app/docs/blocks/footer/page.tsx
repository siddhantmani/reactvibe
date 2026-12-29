import FooterPage from "@/components/Docs/Blocks/Footer/FooterPage"
import RenderOnRoute from "@/components/RenderOnRoute";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "3 Free Animated React Footer Components | React Vibe",
  description:
    "Three animated React footer components for landing pages and SaaS websites, with social links and dark mode. Built with Framer Motion. Just copy the code.",
  alternates: { canonical: "https://reactvibe.com/docs/blocks/footer" },
};

function Footer() {
  return (
    <div>
      <RenderOnRoute path="/docs/blocks/footer" withTransition>
        <FooterPage />
      </RenderOnRoute>
    </div>
  )

}

export default Footer