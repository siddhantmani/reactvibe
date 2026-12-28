import NetworkGlobePreview from "@/public/Motion/NetworkGlobe/Preview";
import CipherPreview from "@/public/Motion/Cipher/Preview";
import MergeGraphPreview from "@/public/Motion/MergeGraph/Preview";
import EdgeRoutesPreview from "@/public/Motion/EdgeRoutes/Preview";
import AgentLoopPreview from "@/public/Motion/AgentLoop/Preview";
import OrbitPreview from "@/public/Motion/Orbit/Preview";
import CascadePreview from "@/public/Motion/Cascade/Preview";
import RelayPreview from "@/public/Motion/Relay/Preview";

import BranchFlowPreview from "@/public/Motion/BranchFlow/Preview";
import HubFlowPreview from "@/public/Motion/HubFlow/Preview";
import ConvergePreview from "@/public/Motion/Converge/Preview";
import NetworkPulsePreview from "@/public/Motion/NetworkPulse/Preview";
import PipelinePreview from "@/public/Motion/Pipeline/Preview";
import SignalPreview from "@/public/Motion/Signal/Preview";
import DataFlowPreview from "@/public/Motion/DataFlow/Preview";
import ConnectionFlowPreview from "@/public/Motion/ConnectionFlow/Preview";
import NodeFlowPreview from "@/public/Motion/NodeFlow/Preview";
import WaveCTAPreview from "@/public/Motion/Wave-CTA/Preview";
import WaveformPreview from "@/public/Motion/Waveform/Preview";
import OriginPreview from "@/public/Motion/Origin/Preview";
import NexusPreview from "@/public/Motion/Nexus/Preview";

export interface motionsBlock {
    name: string;
    slug: string;
    description: string,
    preview: React.ComponentType<{ preview?: boolean }>;
    badge?: string,
    createdAt: string
}

export const motionBlocks: motionsBlock[] = [
    {
        name: "Network Globe",
        slug: "network-globe",
        description: "An animated 3D dotted globe featuring rotating continents, glowing geographic markers, and dynamic network connections to visualize global infrastructure, data traffic, and worldwide connectivity.",
        preview: NetworkGlobePreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Cipher",
        slug: "cipher",
        description: "A customizable React encrypted text animation that reveals readable messages on hover, with continuously moving data streams and a terminal-inspired interface.",
        preview: CipherPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Merge Graph",
        slug: "merge-graph",
        description: "An animated React Git graph that visualizes commits, feature branches, merges, and deployment through a continuously looping timeline.",
        preview: MergeGraphPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Edge Routes",
        slug: "edge-routes",
        description: "An interactive React network path animation that highlights routes between global edge locations with latency metrics and request details.",
        preview: EdgeRoutesPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Agent Loop",
        slug: "agent-loop",
        description: "A customizable React AI agent workflow animation that visualizes planning, searching, writing, and verification in a continuous loop, pausing on hover.",
        preview: AgentLoopPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Orbit",
        slug: "orbit",
        description: "A customizable React orbit animation with multiple concentric rings, continuously orbiting icons, glowing particles, and interactive hover highlights for visualizing integrations, technology stacks, and product ecosystems.",
        preview: OrbitPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Cascade",
        slug: "cascade",
        description: "A customizable React AI Labs Visualization component that organizes AI companies and their models into an interactive hierarchy, highlighting connections on hover.",
        preview: CascadePreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Relay",
        slug: "relay",
        description: "An animated weather-data visualization where multiple sources connect to a central forecast engine, highlighting data flows and live weather metrics.",
        preview: RelayPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Branch Flow",
        slug: "branch-flow",
        description: "A customizable Workflow Flow Animation with particles traveling along branching paths to visualize processes, pipelines, data flows, and connected systems.",
        preview: BranchFlowPreview,
        badge: "",
        createdAt: "2026-9-24",
    },
    {
        name: "Hub Flow",
        slug: "hub-flow",
        description: "A customizable Integration Network Animation connecting brands through flowing paths and particles, with active highlights for SaaS integrations and partner networks.",
        preview: HubFlowPreview,
        badge: "",
        createdAt: "2026-9-24",
    },
    {
        name: "Converge",
        slug: "converge",
        description:
            "A customizable AI Orchestration Animation where flowing particles converge through multiple paths to visualize AI workflows, pipelines, and process flows.",
        preview: ConvergePreview,
        badge: "",
        createdAt: "2026-9-24",
    },

    {
        name: "Network Pulse",
        slug: "network-pulse",
        description:
            "A Network Flow Animation that highlights active connections with flowing particles and rotating network states, revealing related information for each connection.",
        preview: NetworkPulsePreview,
        badge: "",
        createdAt: "2026-9-24",
    },

    {
        name: "Pipeline",
        slug: "pipeline",
        description:
            "A React Workflow Pipeline Animation component for visualizing data flows, workflows, processes, integrations, and multi-step systems.",
        preview: PipelinePreview,
        badge: "",
        createdAt: "2026-9-24",
    },

    {
        name: "Signal",
        slug: "signal",
        description:
            "Signal is a customizable React flow animation that uses particles traveling along paths to visualize data, workflows, networks, and active connections.",
        preview: SignalPreview,
        badge: "",
        createdAt: "2026-9-24",
    },

    {
        name: "Data Flow",
        slug: "data-flow",
        description:
            "An animated React data flow component for visualizing integrations, data pipelines, AI workflows, and connections between products or services.",
        preview: DataFlowPreview,
        badge: "",
        createdAt: "2026-9-24",
    },
    {
        name: "Connection Flow",
        slug: "connection-flow",
        description:
            "A smooth React animation for visualizing data flows, SaaS integrations, API connections, and connected systems with curved paths and continuously moving particles.",
        preview: ConnectionFlowPreview,
        badge: "",
        createdAt: "2026-9-24",
    },

    {
        name: "Node Flow",
        slug: "node-flow",
        description:
            "A lightweight React motion component for visualizing AI agent flows, connected services, network relationships, and node-based workflows with animated connections.",
        preview: NodeFlowPreview,
        badge: "",
        createdAt: "2026-9-24",
    },

    {
        name: "Wave CTA",
        slug: "wave-cta",
        description:
            "An interactive React Wave Background CTA built with Framer Motion in React, featuring a fluid wave animation that improves user engagement in modern landing pages and UI components.",
        preview: WaveCTAPreview,
        badge: "UPDATED",
        createdAt: "2026-9-24",
    },

    {
        name: "Waveform",
        slug: "waveform",
        description:
            "A lightweight React waveform component designed to add subtle motion and visual rhythm to modern interfaces. Ideal for hero sections, audio visuals, or loading states, it brings dynamic feedback without heavy dependencies.",
        preview: WaveformPreview,
        badge: "UPDATED",
        createdAt: "2026-9-24",
    },

    {
        name: "Origin",
        slug: "origin",
        description:
            "An animated network component for visually connecting apps, services, brands, or other entities around a central origin. Use it for SaaS integrations, partner ecosystems, connected services, relationship diagrams, or product networks.",
        preview: OriginPreview,
        badge: "UPDATED",
        createdAt: "2026-9-24",
    },

    {
        name: "Nexus",
        slug: "nexus",
        description:
            "A customizable motion component for creating connected visual systems with animated paths, particles, and dynamic movement.",
        preview: NexusPreview,
        badge: "UPDATED",
        createdAt: "2026-9-24",
    },
]