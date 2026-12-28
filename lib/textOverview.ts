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
import LinearRevealPreview from "@/public/Text-Motion/LinearReveal/Preview";

export interface textBlock {
    name: string;
    slug: string;
    description: string,
    preview: React.ComponentType<{ preview?: boolean }>;
    badge?: string,
    // createdAt: string
}

export const textOverview: textBlock[] = [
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
    {
        name: "Linear Reveal",
        slug: "/docs/text/linear-reveal",
        description: "A character-by-character React text animation for creating engaging hero headlines, headings, and UI reveals.",
        preview: LinearRevealPreview,
        badge: "",
    },
  
]