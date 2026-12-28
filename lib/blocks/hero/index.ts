
import EclipseSignupPreview from "@/public/Blocks/Hero/EclipseSignup/Preview";
import LogoCascadePreview from "@/public/Blocks/Hero/LogoCascade/Preview";
import CodeToLifePreview from "@/public/Blocks/Hero/CodeToLife/Preview";
import PromptForgePreview from "@/public/Blocks/Hero/PromptForge/Preview";
import LiveRegionsPreview from "@/public/Blocks/Hero/LiveRegions/Preview";
import GlobeHorizonPreview from "@/public/Blocks/Hero/GlobeHorizon/Preview";
import LaunchPreview from "@/public/Blocks/Hero/Launch/Page";
import FluxHeroPreview from "@/public/Blocks/Hero/FluxHero/Page";

export interface HeroBlock {
    name: string;
    slug: string;
    description: string,
    preview: React.ComponentType<{ preview?: boolean }>;
    badge?: string,
}

export const heroBlocks: HeroBlock[] = [
    {
        name: "Globe Horizon",
        slug: "globe-horizon",
        description: "An animated global network hero section featuring a rotating dotted globe, glowing connection routes, and location markers to showcase worldwide infrastructure, cloud platforms, and SaaS products.",
        preview: GlobeHorizonPreview,
        badge: "NEW",
    },
    {
        name: "Live Regions",
        slug: "live-regions",
        description: "A split-layout infrastructure hero featuring an animated dotted globe, global network connections, live request monitoring, regional latency data, and performance statistics.",
        preview: LiveRegionsPreview,
        badge: "NEW",
    },
    {
        name: "Eclipse Signup",
        slug: "eclipse-signup",
        description: "A centered waitlist signup hero featuring a glowing eclipse background, launch countdown timer, email registration form, and social proof with user avatars.",
        preview: EclipseSignupPreview,
        badge: "NEW",
    },
    {
        name: "Logo Cascade",
        slug: "logo-cascade",
        description: "A centered SaaS hero section featuring a review rating badge, bold headline, dual CTA buttons, and an animated customer logo strip that cycles through brand names.",
        preview: LogoCascadePreview,
        badge: "NEW",
    },
    {
        name: "Code To Life",
        slug: "code-to-life",
        description: "A split-layout developer hero featuring an interactive code editor, live component preview, install command, dual CTA buttons, and technology highlights.",
        preview: CodeToLifePreview,
        badge: "NEW",
    },
    {
        name: "Prompt Forge",
        slug: "prompt-forge",
        description: "An AI-powered hero section featuring a large prompt input, model selector, attachment control, send button, and suggested prompts for generating React components.",
        preview: PromptForgePreview,
        badge: "NEW",
    },
    {
        name: "Launch",
        slug: "launch",
        description: "A copy-paste Hero Section Component combining a complete navbar, responsive hero, and built-in dark mode for SaaS and landing pages.",
        preview: LaunchPreview,
        badge: "",
    },
    {
        name: "Flux Hero",
        slug: "flux-hero",
        description: "A complete SaaS Hero Section with a responsive navbar, animated background, CTA, and built-in dark mode for modern SaaS landing pages.",
        preview: FluxHeroPreview,
        badge: "",
    },
]