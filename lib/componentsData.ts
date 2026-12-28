// Backgrounds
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

// Hero
import EclipseSignupPreview from "@/public/Blocks/Hero/EclipseSignup/Preview";
import LogoCascadePreview from "@/public/Blocks/Hero/LogoCascade/Preview";
import CodeToLifePreview from "@/public/Blocks/Hero/CodeToLife/Preview";
import PromptForgePreview from "@/public/Blocks/Hero/PromptForge/Preview";
import LiveRegionsPreview from "@/public/Blocks/Hero/LiveRegions/Preview";
import GlobeHorizonPreview from "@/public/Blocks/Hero/GlobeHorizon/Preview";

// Motion
import NetworkGlobePreview from "@/public/Motion/NetworkGlobe/Preview";
import CipherPreview from "@/public/Motion/Cipher/Preview";
import MergeGraphPreview from "@/public/Motion/MergeGraph/Preview";
import EdgeRoutesPreview from "@/public/Motion/EdgeRoutes/Preview";
import AgentLoopPreview from "@/public/Motion/AgentLoop/Preview";
import AgentLoopPreview2 from "@/public/Motion/AgentLoop/PreviewMulti";
import OrbitPreview from "@/public/Motion/Orbit/Preview";
import CascadePreview from "@/public/Motion/Cascade/Preview";
import RelayPreview from "@/public/Motion/Relay/Preview";

// Widgets
import PlanStatusPreview from "@/public/Dashboard-UI/Widget/PlanStatus/Preview";
import SatisfactionScorePreview from "@/public/Dashboard-UI/Widget/SatisfactionScore/Preview";
import ServerHealthPreview from "@/public/Dashboard-UI/Widget/ServerHealth/Preview";
import OnboardingChecklistPreview from "@/public/Dashboard-UI/Widget/OnboardingChecklist/Preview";
import LiveVisitorsPreview from "@/public/Dashboard-UI/Widget/LiveVisitors/Preview";
import StorageUsagePreview from "@/public/Dashboard-UI/Widget/StorageUsage/Preview";
import TodaysSchedulePreview from "@/public/Dashboard-UI/Widget/TodaySchedule/Preview";
import UptimeMonitorPreview from "@/public/Dashboard-UI/Widget/UptimeMonitor/Preview";
import GoalRingPreview from "@/public/Dashboard-UI/Widget/GoalRing/Preview";
import KPIStatCardPreview from "@/public/Dashboard-UI/Widget/KPIStatCard/Preview";

// List Blocks
import TeamCapacityPreview from "@/public/Dashboard-UI/List/TeamCapacity/Preview";
import ActivityFeedPreview from "@/public/Dashboard-UI/List/ActivityFeed/Preview";

// Chart Blocks
import ActivityHeatmapPreview from "@/public/Dashboard-UI/Chart/ActivityHeatmap/Preview";
import ConversionFunnelPreview from "@/public/Dashboard-UI/Chart/ConversionFunnel/Preview";

// 404
import LimelightPreview from "@/public/Blocks/404/Limelight/Preview";
import NotFoundRadarPreview from "@/public/Blocks/404/NotFoundRadar/Preview";
import GlitchPreview from "@/public/Blocks/404/Glitch/Preview";
import DriftPreview from "@/public/Blocks/404/Drift/Preview";
import BrokenPathPreview from "@/public/Blocks/404/BrokenPath/Preview";
import SearchPreview from "@/public/Blocks/404/Search/Preview";
import TerminalPreview from "@/public/Blocks/404/Terminal/Preview";
import LiquidPreview from "@/public/Blocks/404/Liquid/Preview";
import ConstellationPreview from "@/public/Blocks/404/Constellation/Preview";

// 500
import CircuitPreview from "@/public/Blocks/500/Circuit/Preview";
import FaultLinePreview from "@/public/Blocks/500/FaultLine/Preview";
import FracturePreview from "@/public/Blocks/500/Fracture/Preview";
import MeshPreview from "@/public/Blocks/500/Mesh/Preview";
import StaticPreview from "@/public/Blocks/500/Static/Preview";

// Call to action
import SynapsePreview from "@/public/Blocks/CTA/Synapse/Preview";
import BeamPreview from "@/public/Blocks/CTA/Beam/Preview";
import MarqueePreview from "@/public/Blocks/CTA/Marquee/Preview";
import HorizonPreview from "@/public/Blocks/CTA/Horizon/Preview";
import InstallPreview from "@/public/Blocks/CTA/Install/Preview";
import RotatingWordsPreview from "@/public/Blocks/CTA/RotatingWords/Preview";

// Text
import FlipPreview from "@/public/Text-Motion/Flip/Preview";
import OutlineFillPreview from "@/public/Text-Motion/OutlineFill/Preview";
import LanternPreview from "@/public/Text-Motion/Lantern/Preview";
import MeldPreview from "@/public/Text-Motion/Meld/Preview";
import MaskRisePreview from "@/public/Text-Motion/MaskRise/Preview";
import OdometerPreview from "@/public/Text-Motion/Odometer/Preview";
import HighlighterPreview from "@/public/Text-Motion/Highlighter/Preview";
import GradientFlowPreview from "@/public/Text-Motion/GradientFlow/Preview";
import WavePreview from "@/public/Text-Motion/Wave/Preview";
import ScramblePreview from "@/public/Text-Motion/Scramble/Preview";
import ShimmerPreview from "@/public/Text-Motion/Shimmer/Preview";
import TypewriterPreview from "@/public/Text-Motion/Typewriter/Preview";
import SplitFlapPreview from "@/public/Text-Motion/SplitFlap/Preview";

export interface ComponentsBlock {
    name: string;
    slug: string;
    description: string,
    // preview: React.ComponentType<{ preview?: boolean }>;
    preview: React.ComponentType<{ preview?: boolean }>;

    // preview: PreviewName;
    badge?: string,
}

export const componentBlocks: ComponentsBlock[] = [
    // Backgrounds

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
        name: "Globe Horizon",
        slug: "/docs/blocks/hero/globe-horizon",
        description: "An animated global network hero section featuring a rotating dotted globe, glowing connection routes, and location markers to showcase worldwide infrastructure, cloud platforms, and SaaS products.",
        preview: GlobeHorizonPreview,
        badge: "NEW",
    },
    {
        name: "Live Regions",
        slug: "/docs/blocks/hero/live-regions",
        description: "A split-layout infrastructure hero featuring an animated dotted globe, global network connections, live request monitoring, regional latency data, and performance statistics.",
        preview: LiveRegionsPreview,
        badge: "NEW",
    },
    {
        name: "Network Globe",
        slug: "/docs/motion/network-globe",
        description: "An animated 3D dotted globe featuring rotating continents, glowing geographic markers, and dynamic network connections to visualize global infrastructure, data traffic, and worldwide connectivity.",
        preview: NetworkGlobePreview,
        badge: "NEW",
    },
    {
        name: "Prompt Forge",
        slug: "/docs/blocks/hero/prompt-forge",
        description: "An AI-powered hero section featuring a large prompt input, model selector, attachment control, send button, and suggested prompts for generating React components.",
        preview: PromptForgePreview,
        badge: "NEW",
    },
    {
        name: "Eclipse Signup",
        slug: "/docs/blocks/hero/eclipse-signup",
        description: "A centered waitlist signup hero featuring a glowing eclipse background, launch countdown timer, email registration form, and social proof with user avatars.",
        preview: EclipseSignupPreview,
        badge: "NEW",
    },
    {
        name: "Logo Cascade",
        slug: "/docs/blocks/hero/logo-cascade",
        description: "A centered SaaS hero section featuring a review rating badge, bold headline, dual CTA buttons, and an animated customer logo strip that cycles through brand names.",
        preview: LogoCascadePreview,
        badge: "NEW",
    },
    {
        name: "Code To Life",
        slug: "/docs/blocks/hero/code-to-life",
        description: "A split-layout developer hero featuring an interactive code editor, live component preview, install command, dual CTA buttons, and technology highlights.",
        preview: CodeToLifePreview,
        badge: "NEW",
    },
    {
        name: "Cipher",
        slug: "/docs/motion/cipher",
        description: "A customizable Workflow Flow Animation with particles traveling along branching paths to visualize processes, pipelines, data flows, and connected systems.",
        preview: CipherPreview,
        badge: "New",
    },
    {
        name: "Merge Graph",
        slug: "/docs/motion/merge-graph",
        description: "An animated React Git graph that visualizes commits, feature branches, merges, and deployment through a continuously looping timeline.",
        preview: MergeGraphPreview,
        badge: "New",
    },
    {
        name: "Edge Routes",
        slug: "/docs/motion/edge-routes",
        description: "An interactive React network path animation that highlights routes between global edge locations with latency metrics and request details.",
        preview: EdgeRoutesPreview,
        badge: "New",
    },
    {
        name: "Agent Loop",
        slug: "/docs/motion/agent-loop",
        description: "A customizable React AI agent workflow animation that visualizes planning, searching, writing, and verification in a continuous loop, pausing on hover.",
        preview: AgentLoopPreview,
        badge: "New",
    },
    {
        name: "Agent Loop 2",
        slug: "/docs/motion/agent-loop",
        description: "A customizable React AI agent workflow animation that visualizes planning, searching, writing, and verification in a continuous loop, pausing on hover.",
        preview: AgentLoopPreview2,
        badge: "New",
    },
    {
        name: "Orbit",
        slug: "/docs/motion/orbit",
        description: "A customizable React orbit animation with multiple concentric rings, continuously orbiting icons, glowing particles, and interactive hover highlights for visualizing integrations, technology stacks, and product ecosystems.",
        preview: OrbitPreview,
        badge: "New",
    },
    {
        name: "Cascade",
        slug: "/docs/motion/cascade",
        description: "A customizable React AI Labs Visualization component that organizes AI companies and their models into an interactive hierarchy, highlighting connections on hover.",
        preview: CascadePreview,
        badge: "New",
    },
    {
        name: "Relay",
        slug: "/docs/motion/relay",
        description: "An animated weather-data visualization where multiple sources connect to a central forecast engine, highlighting data flows and live weather metrics.",
        preview: RelayPreview,
        badge: "New",
    },

    // Widgets
    {
        name: "Plan Status",
        slug: "/docs/dashboard-ui/widget/plan-status",
        description: "A React Plan Usage Widget for SaaS dashboards that tracks subscription usage, project limits, team seats, API calls, and trial status, helping users monitor their plan and know when to upgrade.",
        preview: PlanStatusPreview,
        badge: "New",
    },
    {
        name: "Satisfaction Score",
        slug: "/docs/dashboard-ui/widget/satisfaction-score",
        description: "A React Customer Satisfaction Gauge that visualizes customer satisfaction through an NPS score, score changes, and a breakdown of promoters, passives, and detractors.",
        preview: SatisfactionScorePreview,
        badge: "New",
    },
    {
        name: "Server Health",
        slug: "/docs/dashboard-ui/widget/server-health",
        description: "A React Server Health Widget that displays CPU, memory, and disk utilization alongside server status, region, uptime, and load average for infrastructure dashboards.",
        preview: ServerHealthPreview,
        badge: "New",
    },
    {
        name: "Onboarding Checklist",
        slug: "/docs/dashboard-ui/widget/onboarding-checklist",
        description: "A React User Onboarding Progress Widget that guides new users through product setup with a dashboard onboarding checklist, completion tracking, expandable task details, and clear actions to drive product activation.",
        preview: OnboardingChecklistPreview,
        badge: "New",
    },
    {
        name: "Live Visitors",
        slug: "/docs/dashboard-ui/widget/live-visitors",
        description: "A React Live Visitors Dashboard that displays the current website visitor count, recent traffic activity, and top-performing pages in a compact real-time analytics widget.",
        preview: LiveVisitorsPreview,
        badge: "New",
    },
    {
        name: "Storage Usage",
        slug: "/docs/dashboard-ui/widget/storage-usage",
        description: "A React Storage Breakdown Component that visualizes total storage usage, remaining capacity, and file-type consumption across videos, images, documents, and other files, with plan upgrade and file management actions.",
        preview: StorageUsagePreview,
        badge: "New",
    },
    {
        name: "Today's Schedule",
        slug: "/docs/dashboard-ui/widget/today-schedule",
        description: "A responsive React daily schedule widget that displays today's events, highlights the current time with a live indicator, and shows the next upcoming event.",
        preview: TodaysSchedulePreview,
        badge: "New",
    },
    {
        name: "Uptime Monitor",
        slug: "/docs/dashboard-ui/widget/uptime-monitor",
        description: "A React system uptime dashboard that displays overall availability, historical uptime, individual service health, response times, and degraded service alerts.",
        preview: UptimeMonitorPreview,
        badge: "New",
    },
    {
        name: "Goal Ring",
        slug: "/docs/dashboard-ui/widget/goal-ring",
        description: "A React goal tracking widget that visualizes target completion, breaks down progress by channel, and calculates the daily pace needed to reach a goal before its deadline.",
        preview: GoalRingPreview,
        badge: "New",
    },
    {
        name: "KPI Stat Card",
        slug: "/docs/dashboard-ui/widget/kpi-stat-card",
        description: "A React active users analytics widget that tracks user growth, compares performance with the previous period, and visualizes activity across 7, 30, and 90-day ranges.",
        preview: KPIStatCardPreview,
        badge: "New",
    },

    // List
    {
        name: "Team Capacity",
        slug: "/docs/dashboard-ui/list/team-capacity",
        description: "A React team capacity tracker that displays each member's weekly workload, allocated hours, utilization progress, and over-capacity status.",
        preview: TeamCapacityPreview,
        badge: "New",
    },
    {
        name: "Activity Feed",
        slug: "/docs/dashboard-ui/list/activity-feed",
        description: "A continuously rotating React activity feed that showcases recent team updates, user actions, project events, and timestamps in an animated list.",
        preview: ActivityFeedPreview,
        badge: "New",
    },

    // Chart
    {
        name: "Activity Heatmap",
        slug: "/docs/dashboard-ui/chart/activity-heatmap",
        description: "A GitHub-style React contribution heatmap that visualizes daily activity through color-coded blocks, with contribution totals, activity intensity, and current and longest streaks.",
        preview: ActivityHeatmapPreview,
        badge: "New",
    },
    {
        name: "Conversion Funnel",
        slug: "/docs/dashboard-ui/chart/conversion-funnel",
        description: "An interactive React conversion funnel that tracks users from visits to upgrades, highlighting conversion rates, stage-by-stage drop-offs, and overall performance across selectable 7-day, 30-day, and 90-day periods.",
        preview: ConversionFunnelPreview,
        badge: "New",
    },

    // 404
    {
        name: "Limelight",
        slug: "/docs/blocks/404/limelight",
        description: "A React 404 page featuring oversized error typography illuminated by a continuously moving spotlight, with navigation links to guide visitors back to the website.",
        preview: LimelightPreview,
        badge: "New",
    },
    {
        name: "Not Found Radar",
        slug: "/docs/blocks/404/not-found-radar",
        description: "A React 404 page featuring a continuously rotating radar sweep inside the zero, concentric radar rings, and navigation links to help visitors recover from a missing page.",
        preview: NotFoundRadarPreview,
        badge: "New",
    },
    {
        name: "Glitch",
        slug: "/docs/blocks/404/glitch",
        description: "A React 404 error page with animated glitch typography, a copyable broken URL, and a report broken link action to help visitors and website owners handle missing pages.",
        preview: GlitchPreview,
        badge: "New",
    },
    {
        name: "Drift",
        slug: "/docs/blocks/404/drift",
        description: "A space-inspired React 404 page featuring a glowing animated orbital ring, floating particles, and recovery links, with support for both light and dark themes.",
        preview: DriftPreview,
        badge: "New",
    },
    {
        name: "Broken Path",
        slug: "/docs/blocks/404/broken-path",
        description: "A React 404 page featuring an animated breadcrumb navigation trail with a glowing endpoint that highlights the missing route, plus quick navigation back to the parent page or homepage.",
        preview: BrokenPathPreview,
        badge: "New",
    },
    {
        name: "Search",
        slug: "/docs/blocks/404/search",
        description: "A React 404 page featuring a command-palette-style site search with popular page suggestions, URL previews, and a keyboard shortcut hint for faster navigation.",
        preview: SearchPreview,
        badge: "New",
    },
    {
        name: "Terminal",
        slug: "/docs/blocks/404/terminal",
        description: "A developer-inspired 404 error page featuring a terminal window, HTTP status details, suggested destinations, and navigation buttons.",
        preview: TerminalPreview,
        badge: "New",
    },
    {
        name: "Liquid",
        slug: "/docs/blocks/404/liquid",
        description: "An animated 404 error page featuring a large wave-filled error number, underwater-inspired messaging, and navigation buttons with dark and light mode support.",
        preview: LiquidPreview,
        badge: "New",
    },
    {
        name: "Constellation",
        slug: "/docs/blocks/404/constellation",
        description: "A space-inspired 404 error page featuring a constellation-style 404 illustration, scattered stars, and navigation buttons with dark and light mode support.",
        preview: ConstellationPreview,
        badge: "New",
    },

    // 500
    {
        name: "Circuit",
        slug: "/docs/blocks/500/circuit",
        description: "A network-inspired 500 server error page featuring a broken connection diagram, error identification, retry functionality, and helpful navigation links with dark and light mode support.",
        preview: CircuitPreview,
        badge: "New",
    },
    {
        name: "Fault Line",
        slug: "/docs/blocks/500/fault-line",
        description: "A medical-inspired 500 server error page featuring an animated heartbeat line crossing a large 500 graphic, incident ID display, and recovery actions with dark and light mode support.",
        preview: FaultLinePreview,
        badge: "New",
    },
    {
        name: "Fracture",
        slug: "/docs/blocks/500/fracture",
        description: "A glitch-inspired 500 server error page featuring sliced typography, horizontal distortion effects, and recovery actions with dark and light mode support.",
        preview: FracturePreview,
        badge: "New",
    },
    {
        name: "Mesh",
        slug: "/docs/blocks/500/mesh",
        description: "A system-topology 500 error page featuring interconnected service nodes, a highlighted API failure, individual service status indicators, and recovery actions with dark and light mode support.",
        preview: MeshPreview,
        badge: "New",
    },
    {
        name: "Static",
        slug: "/docs/blocks/500/static",
        description: "A retro CRT-inspired 500 server error page featuring distorted typography, animated scan-line effects, and recovery actions with dark and light mode support.",
        preview: StaticPreview,
        badge: "New",
    },

    // Call to action
    {
        name: "Synapse",
        slug: "/docs/blocks/cta/synapse",
        description: "A SaaS integration CTA section featuring a central application hub, colorful connected tool icons, animated connection paths, and buttons to connect tools or explore integrations.",
        preview: SynapsePreview,
        badge: "New",
    },
    {
        name: "Beam",
        slug: "/docs/blocks/cta/beam",
        description: "A modern marketing CTA section featuring a bold launch-focused headline, version badge, subtle glowing border animation, and two action buttons with dark and light mode support.",
        preview: BeamPreview,
        badge: "New",
    },
    {
        name: "Marquee",
        slug: "/docs/blocks/cta/marquee",
        description: "A feature-focused landing page CTA featuring a bold headline, dual action buttons, and horizontally arranged feature badges highlighting the component library's capabilities.",
        preview: MarqueePreview,
        badge: "New",
    },
    {
        name: "Horizon",
        slug: "/docs/blocks/cta/horizon",
        description: "A modern landing page CTA featuring a centered launch headline, dual action buttons, subtle star details, and a large glowing gradient arch background.",
        preview: HorizonPreview,
        badge: "New",
    },
    {
        name: "Install",
        slug: "/docs/blocks/cta/install",
        description: "A developer-focused installation CTA featuring package manager tabs, a copyable Framer Motion installation command, and setup highlights for TypeScript, open-source access, and theme support.",
        preview: InstallPreview,
        badge: "New",
    },
    {
        name: "Rotating Words",
        slug: "/docs/blocks/cta/rotating-words",
        description: "A minimalist CTA section featuring oversized two-tone headline typography, supporting text, and a single prominent action button with a clean, distraction-free layout.",
        preview: RotatingWordsPreview,
        badge: "New",
    },

    // Text
    {
        name: "Flip",
        slug: "/docs/text/flip",
        description: "A staggered text reveal animation featuring character-by-character entrances, subtle flip motion, and blur-to-focus transitions for smooth headline reveals.",
        preview: FlipPreview,
        badge: "New",
    },
    {
        name: "Outline Fill",
        slug: "/docs/text/outline-fill",
        description: "An animated typography component featuring outlined text that progressively fills with vibrant color through smooth, looping fill transitions.",
        preview: OutlineFillPreview,
        badge: "New",
    },
    {
        name: "Lantern",
        slug: "/docs/text/lantern",
        description: "A looping shimmer text animation featuring a moving white highlight that sweeps across muted typography, illuminating individual letters with a smooth shine effect.",
        preview: LanternPreview,
        badge: "New",
    },
    {
        name: "Meld",
        slug: "/docs/text/meld",
        description: "A rotating text animation featuring continuously cycling words, vibrant color variations, and pixelated glitch transitions for dynamic headlines.",
        preview: MeldPreview,
        badge: "New",
    },
    {
        name: "Mask Rise",
        slug: "/docs/text/mask-rise",
        description: "A word-by-word text reveal animation featuring staggered upward entrances, with each word rising from below and settling into place to form a complete headline.",
        preview: MaskRisePreview,
        badge: "New",
    },
    {
        name: "Odometer",
        slug: "/docs/text/odometer",
        description: "An animated number counter featuring rolling digit transitions, temporary blur effects, a highlighted suffix, and supporting text for displaying statistics and metrics.",
        preview: OdometerPreview,
        badge: "New",
    },
    {
        name: "Highlighter",
        slug: "/docs/text/highlighter",
        description: "An animated text emphasis component featuring colored background highlights, hand-drawn underline accents, and smooth transitions to emphasize important words and phrases.",
        preview: HighlighterPreview,
        badge: "New",
    },
    {
        name: "Gradient Flow",
        slug: "/docs/text/gradient-flow",
        description: "An animated gradient text component featuring continuously flowing multicolor fills that transition between vibrant shades across typography.",
        preview: GradientFlowPreview,
        badge: "New",
    },
    {
        name: "Wave",
        slug: "/docs/text/wave",
        description: "A continuous wavy text animation featuring staggered character movements that gently rise and fall to create a smooth, flowing ripple effect.",
        preview: WavePreview,
        badge: "New",
    },
    {
        name: "Scramble",
        slug: "/docs/text/scramble",
        description: "A terminal-inspired text decryption animation that scrambles individual characters before progressively resolving them into readable text.",
        preview: ScramblePreview,
        badge: "New",
    },
    {
        name: "Shimmer",
        slug: "/docs/text/shimmer",
        description: "A looping shimmer text animation featuring a moving white highlight that sweeps horizontally across letters, creating a subtle shining effect.",
        preview: ShimmerPreview,
        badge: "New",
    },
    {
        name: "Typewriter",
        slug: "/docs/text/typewriter",
        description: "A looping typewriter text animation featuring character-by-character typing and deletion, a blinking cursor, and customizable accent colors for dynamic headlines.",
        preview: TypewriterPreview,
        badge: "New",
    },
    {
        name: "Split Flap",
        slug: "/docs/text/split-flap",
        description: "A split-flap text animation featuring individual character tiles that cycle through random letters and symbols before settling into new words and phrases.",
        preview: SplitFlapPreview,
        badge: "New",
    },
]