import CircuitPreview from "@/public/Blocks/500/Circuit/Preview";
import FaultLinePreview from "@/public/Blocks/500/FaultLine/Preview";
import FracturePreview from "@/public/Blocks/500/Fracture/Preview";
import MeshPreview from "@/public/Blocks/500/Mesh/Preview";
import StaticPreview from "@/public/Blocks/500/Static/Preview";

export interface ServerErrorBlock {
    name: string;
    slug: string;
    description: string,
    preview: React.ComponentType<{ preview?: boolean }>;
    badge?: string,
    createdAt: string
}

export const serverErrorBlocks: ServerErrorBlock[] = [
    {
        name: "Circuit",
        slug: "circuit",
        description: "A network-inspired 500 server error page featuring a broken connection diagram, error identification, retry functionality, and helpful navigation links with dark and light mode support.",
        preview: CircuitPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Fault Line",
        slug: "fault-line",
        description: "A medical-inspired 500 server error page featuring an animated heartbeat line crossing a large 500 graphic, incident ID display, and recovery actions with dark and light mode support.",
        preview: FaultLinePreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Fracture",
        slug: "fracture",
        description: "A glitch-inspired 500 server error page featuring sliced typography, horizontal distortion effects, and recovery actions with dark and light mode support.",
        preview: FracturePreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Mesh",
        slug: "mesh",
        description: "A system-topology 500 error page featuring interconnected service nodes, a highlighted API failure, individual service status indicators, and recovery actions with dark and light mode support.",
        preview: MeshPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
    {
        name: "Static",
        slug: "static",
        description: "A retro CRT-inspired 500 server error page featuring distorted typography, animated scan-line effects, and recovery actions with dark and light mode support.",
        preview: StaticPreview,
        badge: "NEW",
        createdAt: "2026-9-24",
    },
]