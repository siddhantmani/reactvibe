import PathFlowPreview from "@/public/Backgrounds/Path-Flow/Preview";
import SpotlightGridPreview from "@/public/Backgrounds/SpotlightGrid/Preview";
import StreamPreview from "@/public/Backgrounds/Stream/Preview";
import RisingLinesPreview from "@/public/Backgrounds/RisingLines/Preview";
import LightBeamsPreview from "@/public/Backgrounds/LightBeams/Preview";
import ParticleOceanPreview from "@/public/Backgrounds/ParticleOcean/Preview";
import MeteorShowerPreview from "@/public/Backgrounds/MeteorShower/Preview";
import SilkFlowPreview from "@/public/Backgrounds/SilkFlow/Preview";
import GravityWellPreview from "@/public/Backgrounds/GravityWell/Preview";
import WarpBrustPreview from "@/public/Backgrounds/WarpBurst/Preview";
import ParticleDrapePreview from "@/public/Backgrounds/ParticleDrape/Preview";
import FilamentsPreview from "@/public/Backgrounds/Filaments/Preview";
import SatinPreview from "@/public/Backgrounds/Satin/Preview";
import DotWavePreview from "@/public/Backgrounds/DotWave/Preview";
import FlowFieldPreview from "@/public/Backgrounds/FlowField/Preview";

export interface backgroundBlock {
    name: string;
    slug: string;
    description: string,
    preview: React.ComponentType<{ preview?: boolean }>;
    badge?: string,
    // createdAt: string
}

export const backgroundOverview: backgroundBlock[] = [
    {
        name: "Light Beams",
        slug: "/docs/backgrounds/light-beams",
        description: "An animated light beam background featuring soft volumetric rays shining down from above with subtle floating particles, creating a cinematic spotlight effect for hero sections and landing pages.",
        preview: LightBeamsPreview,
        badge: "NEW",
    },
    {
        name: "Particle Ocean",
        slug: "/docs/backgrounds/particle-ocean",
        description: "An animated particle background featuring thousands of tiny glowing dots flowing across layered wave patterns to create a mesmerizing ocean-like effect.",
        preview: ParticleOceanPreview,
        badge: "NEW",
    },
    {
        name: "Meteor Shower",
        slug: "/docs/backgrounds/meteor-shower",
        description: "A customizable animated background featuring glowing purple meteors streaking diagonally across a dark sky with luminous fading trails.",
        preview: MeteorShowerPreview,
        badge: "NEW",
    },
    {
        name: "Silk Flow",
        slug: "/docs/backgrounds/silk-flow",
        description: "A customizable animated background featuring hundreds of glowing purple threads flowing in smooth, silk-like waves across a dark canvas.",
        preview: SilkFlowPreview,
        badge: "NEW",
    },
    {
        name: "Gravity Well",
        slug: "/docs/backgrounds/gravity-well",
        description: "A customizable animated background featuring thousands of glowing particles forming concentric orbital rings that spiral inward toward a bright gravitational center.",
        preview: GravityWellPreview,
        badge: "NEW",
    },
    {
        name: "Warp Burst",
        slug: "/docs/backgrounds/warp-burst",
        description: "A customizable animated background featuring luminous purple streaks bursting outward from a central light source, creating a dramatic warp-speed effect.",
        preview: WarpBrustPreview,
        badge: "NEW",
    },
    {
        name: "Particle Drape",
        slug: "/docs/backgrounds/particle-drape",
        description: "A customizable animated background featuring thousands of tiny particles forming a twisting, flowing fabric-like mesh with elegant folds and smooth movement.",
        preview: ParticleDrapePreview,
        badge: "NEW",
    },
    {
        name: "Filaments",
        slug: "/docs/backgrounds/filaments",
        description: "A customizable animated background featuring thin, luminous white filaments that flow, twist, and ripple along curved paths against a dark canvas.",
        preview: FilamentsPreview,
        badge: "NEW",
    },
    {
        name: "Satin",
        slug: "/docs/backgrounds/satin",
        description: "A fluid animated background featuring flowing satin-like curves, soft pink gradients, and smooth transitions for elegant, modern web designs.",
        preview: SatinPreview,
        badge: "NEW",
    },
    {
        name: "Dot Wave",
        slug: "/docs/backgrounds/dot-wave",
        description: "A dynamic dot grid background featuring flowing horizontal waves, subtle cyan highlights, and continuously shifting particles for modern interfaces.",
        preview: DotWavePreview,
        badge: "NEW",
    },
    {
        name: "Flow Field",
        slug: "/docs/backgrounds/flow-field",
        description: "An animated particle background featuring organic swirling currents, flowing teal streaks, and noise-driven motion that creates a dynamic, wind-like visual effect.",
        preview: FlowFieldPreview,
        badge: "NEW",
    },
    {
        name: "Rising Lines",
        slug: "/docs/backgrounds/rising-lines",
        description: "A lightweight React background animation with continuously moving lines that can flow upward or downward using a configurable direction prop.",
        preview: RisingLinesPreview,
        badge: "",
    },
    {
        name: "Stream",
        slug: "/docs/backgrounds/stream",
        description: "A customizable React background animation with flowing paths and moving elements, built to add subtle motion to hero sections, landing pages, and SaaS websites.",
        preview: StreamPreview,
        badge: "",
    },
    {
        name: "Spotlight Grid",
        slug: "/docs/backgrounds/spotlight-grid",
        description: "Spotlight Grid is an interactive React background animation where a cursor-following spotlight highlights a customizable field of dots.",
        preview: SpotlightGridPreview,
        badge: "",
    },
    {
        name: "Path Flow",
        slug: "/docs/backgrounds/path-flow",
        description: "A React background animation that continuously moves brand logos along curved paths, ideal for SaaS, technology, integrations, and trusted-by sections.",
        preview: PathFlowPreview,
        badge: "",
    },
]