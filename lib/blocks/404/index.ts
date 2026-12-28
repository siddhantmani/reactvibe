import LimelightPreview from "@/public/Blocks/404/Limelight/Preview";
import NotFoundRadarPreview from "@/public/Blocks/404/NotFoundRadar/Preview";
import GlitchPreview from "@/public/Blocks/404/Glitch/Preview";
import DriftPreview from "@/public/Blocks/404/Drift/Preview";
import BrokenPathPreview from "@/public/Blocks/404/BrokenPath/Preview";
import SearchPreview from "@/public/Blocks/404/Search/Preview";
import TerminalPreview from "@/public/Blocks/404/Terminal/Preview";
import LiquidPreview from "@/public/Blocks/404/Liquid/Preview";
import ConstellationPreview from "@/public/Blocks/404/Constellation/Preview";

export interface NotFoundBlock {
    name: string;
    slug: string;
    description: string,
    preview: React.ComponentType<{ preview?: boolean }>;
    badge?: string,
    createdAt: string
}

export const notFoundBlocks: NotFoundBlock[] = [
    {
        name: "Limelight",
        slug: "limelight",
        description: "A React 404 page featuring oversized error typography illuminated by a continuously moving spotlight, with navigation links to guide visitors back to the website.",
        preview: LimelightPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Not Found Radar",
        slug: "not-found-radar",
        description: "A React 404 page featuring a continuously rotating radar sweep inside the zero, concentric radar rings, and navigation links to help visitors recover from a missing page.",
        preview: NotFoundRadarPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Glitch",
        slug: "glitch",
        description: "A React 404 error page with animated glitch typography, a copyable broken URL, and a report broken link action to help visitors and website owners handle missing pages.",
        preview: GlitchPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Drift",
        slug: "drift",
        description: "A space-inspired React 404 page featuring a glowing animated orbital ring, floating particles, and recovery links, with support for both light and dark themes.",
        preview: DriftPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Broken Path",
        slug: "broken-path",
        description: "A React 404 page featuring an animated breadcrumb navigation trail with a glowing endpoint that highlights the missing route, plus quick navigation back to the parent page or homepage.",
        preview: BrokenPathPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Search",
        slug: "search",
        description: "A React 404 page featuring a command-palette-style site search with popular page suggestions, URL previews, and a keyboard shortcut hint for faster navigation.",
        preview: SearchPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Terminal",
        slug: "terminal",
        description: "A developer-inspired 404 error page featuring a terminal window, HTTP status details, suggested destinations, and navigation buttons.",
        preview: TerminalPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Liquid",
        slug: "liquid",
        description: "An animated 404 error page featuring a large wave-filled error number, underwater-inspired messaging, and navigation buttons with dark and light mode support.",
        preview: LiquidPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Constellation",
        slug: "constellation",
        description: "A space-inspired 404 error page featuring a constellation-style 404 illustration, scattered stars, and navigation buttons with dark and light mode support.",
        preview: ConstellationPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
]