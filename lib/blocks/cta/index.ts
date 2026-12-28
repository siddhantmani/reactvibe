import FluxCTAPreview from "@/public/Blocks/CTA/Flux-CTA/Preview";
import BeamPreview from "@/public/Blocks/CTA/Beam/Preview";
import MarqueePreview from "@/public/Blocks/CTA/Marquee/Preview";
import HorizonPreview from "@/public/Blocks/CTA/Horizon/Preview";
import InstallPreview from "@/public/Blocks/CTA/Install/Preview";
import RotatingWordsPreview from "@/public/Blocks/CTA/RotatingWords/Preview";
import SynapsePreview from "@/public/Blocks/CTA/Synapse/Preview";

export interface CTABlock {
    name: string;
    slug: string;
    description: string,
    preview: React.ComponentType<{ preview?: boolean }>;
    badge?: string,
    createdAt: string
}

export const ctaBlocks: CTABlock[] = [
    {
        name: "Synapse",
        slug: "synapse",
        description: "A SaaS integration CTA section featuring a central application hub, colorful connected tool icons, animated connection paths, and buttons to connect tools or explore integrations.",
        preview: SynapsePreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Beam",
        slug: "beam",
        description: "A modern marketing CTA section featuring a bold launch-focused headline, version badge, subtle glowing border animation, and two action buttons with dark and light mode support.",
        preview: BeamPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Marquee",
        slug: "marquee",
        description: "A feature-focused landing page CTA featuring a bold headline, dual action buttons, and horizontally arranged feature badges highlighting the component library's capabilities.",
        preview: MarqueePreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Horizon",
        slug: "horizon",
        description: "A modern landing page CTA featuring a centered launch headline, dual action buttons, subtle star details, and a large glowing gradient arch background.",
        preview: HorizonPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Install",
        slug: "install",
        description: "A developer-focused installation CTA featuring package manager tabs, a copyable Framer Motion installation command, and setup highlights for TypeScript, open-source access, and theme support.",
        preview: InstallPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Rotating Words",
        slug: "rotating-words",
        description: "A minimalist CTA section featuring oversized two-tone headline typography, supporting text, and a single prominent action button with a clean, distraction-free layout.",
        preview: RotatingWordsPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Flux CTA",
        slug: "flux-cta",
        description: "An animated React CTA section with a continuously changing gradient background, built for SaaS landing pages and free trial conversions.",
        preview: FluxCTAPreview,
        badge: "",
        createdAt: "2026-9-24",
    },
]