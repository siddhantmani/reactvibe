import Prime from "@/public/Blocks/Pricing/Prime/Prime";
import Page from "@/public/Blocks/Pricing/Aurora-Pricing/Page";
import zenithPage from "@/public/Blocks/Pricing/Zenith/Page";
import RadiantFramePreview from "@/public/Blocks/Footer/Radiant-Frame/Page";
import AuraBasePreview from "@/public/Blocks/Footer/AuraBase/page";

import ResolvePreview from "@/public/Blocks/FAQ/Resolve/page";
import GlideAccordion from "@/public/Blocks/FAQ/Glide-Accordion/Page";
import SplitFAQPreview from "@/public/Blocks/FAQ/Split-FAQ/Preview";
import Spotlight from "@/public/Blocks/Testimonials/Spotlight/Page";
import LaunchPreview from "@/public/Blocks/Hero/Launch/Page";


export interface builtWithOrbitBorderBlock {
    name: string;
    slug: string;
    description: string,
    preview: React.ComponentType<{ preview?: boolean }>;
    badge?: string,
}

export const builtWithOrbitBorder: builtWithOrbitBorderBlock[] = [
    {
        name: "Prime",
        slug: "/docs/blocks/pricing/prime",
        description: "A responsive SaaS pricing component with monthly/yearly billing, subscription plans, and built-in dark mode support.",
        preview: Prime,
        badge: "",
    },
    {
        name: "Aurora Pricing",
        slug: "/docs/blocks/pricing/aurora-pricing",
        description: "A clean SaaS pricing section with three pricing tiers, monthly/yearly billing, a featured plan, and built-in dark mode support.",
        preview: Page,
        badge: "",
    },
    {
        name: "Zenith",
        slug: "/docs/blocks/pricing/zenith",
        description: "Build a responsive React pricing section with monthly yearly toggle, plan comparison, and modern SaaS pricing UI for better convers",
        preview: zenithPage,
        badge: "",
    },
    {
        name: "Radiant Frame",
        slug: "/docs/blocks/footer/radiant-frame",
        description: "An animated React footer with a color-shifting frame, responsive layout, and built-in dark mode for modern landing pages and SaaS websites.",
        preview: RadiantFramePreview,
        badge: "",
    },
    {
        name: "Aura Base",
        slug: "/docs/blocks/footer/aura-base",
        description: "A responsive React footer with App Store and Google Play download buttons, social links, navigation, and built-in dark mode.",
        preview: AuraBasePreview,
        badge: "",
    },
    {
        name: "Resolve",
        slug: "/docs/blocks/faq/resolve",
        description: "A clean React FAQ accordion for landing pages that keeps answers organized with expandable questions and built-in dark mode.",
        preview: ResolvePreview,
        badge: "",
    },
    {
        name: "Glide Accordion",
        slug: "/docs/blocks/faq/glide-accordion",
        description: "A compact React FAQ card layout with expandable questions, ideal for product pages, SaaS sites, and clean landing-page designs.",
        preview: GlideAccordion,
        badge: "",
    },
    {
        name: "Split FAQ",
        slug: "/docs/blocks/faq/split-faq",
        description: "A responsive split FAQ section that pairs a strong headline and supporting copy with a structured question-and-answer layout.",
        preview: SplitFAQPreview,
        badge: "",
    },
    {
        name: "Spotlight",
        slug: "/docs/blocks/testimonials/spotlight",
        description: "An interactive React customer stories section that showcases testimonials through a focused carousel with smooth navigation and built-in dark mode.",
        preview: Spotlight,
        badge: "",
    },
    {
        name: "Launch",
        slug: "/docs/blocks/hero/flux-hero",
        description: "A copy-paste Hero Section Component combining a complete navbar, responsive hero, and built-in dark mode for SaaS and landing pages.",
        preview: LaunchPreview,
        badge: "",
    },
]