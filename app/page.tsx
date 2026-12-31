"use client"

import DeskHeader from "@/components/Landing-Page/VibeHeader/DeskHeader";
import VibeHero from "@/components/Landing-Page/VibeHero/VibeHero";
import VibeHeroAnimation from "@/components/Landing-Page/VibeHero/VibeHeroAnimation";
import { Heart } from "lucide-react";

import { motion } from "framer-motion"
import { DM_Serif_Display, Figtree } from "next/font/google";
import Link from "@/components/HoverPrefetchLink"
import RenderOnRoute from "@/components/RenderOnRoute";

import TotalComponents from "@/components/Landing-Page/TotalComponents/TotalComponents";
import WhatsInsideReactVibe from "@/components/Landing-Page/WhatsInsideReactVibe";
import FourStepsToUseReactVibe from "@/components/Landing-Page/FourStepsToUseReactVibe";
import OpenSourceAndFromMakerNote from "@/components/Landing-Page/OpenSourceAndFromMakerNote";
import ReactVibeLandingFooter from "@/components/Landing-Page/ReactVibeLandingFooter";
import HoverComponentReveal from "@/components/Landing-Page/HoverComponentReveal";
import BeamPreview from "@/components/Docs/Blocks/CTA/Beam/BeamPreview";
import HorizonPreview from "@/components/Docs/Blocks/CTA/Horizon/HorizonPreview";
import InstallPreview from "@/components/Docs/Blocks/CTA/Install/InstallPreview";
import SynapsePreview from "@/components/Docs/Blocks/CTA/Synapse/SynapsePreview";
import ScramblePreview from "@/components/Docs/Text-Motion/Scramble/ScramblePreview";
import SplitFlapPreview from "@/components/Docs/Text-Motion/SplitFlap/SplitFlapPreview";
import OdometerPreview from "@/components/Docs/Text-Motion/Odometer/OdometerPreview";
import ShimmerPreview from "@/components/Docs/Text-Motion/Shimmer/ShimmerPreview";
import LimelightPreview from "@/components/Docs/Blocks/404/Limelight/LimelightPreview";
import FracturePreview from "@/components/Docs/Blocks/500/Fracture/FracturePreview";
import StaticPreview from "@/components/Docs/Blocks/500/Static/StaticPreview";
import CipherPreview from "@/components/Docs/Motion/Cipher/CipherPreview";
import MergeGraphPreview from "@/components/Docs/Motion/MergeGraph/MergeGraphPreview";
import EdgeRoutesPreview from "@/components/Docs/Motion/EdgeRoutes/EdgeRoutesPreview";
import AgentLoopPreview from "@/components/Docs/Motion/AgentLoop/AgentLoopPreview";
import OrbitPreview from "@/components/Docs/Motion/Orbit/OrbitPreview";
import MeshPreview from "@/components/Docs/Blocks/500/Mesh/MeshPreview";
import GlitchPreview from "@/components/Docs/Blocks/404/Glitch/GlitchPreview";
import LiquidPreview from "@/components/Docs/Blocks/404/Liquid/LiquidPreview";
import ConstellationPreview from "@/components/Docs/Blocks/404/Constellation/ConstellationPreview";
import OutlineFillPreview from "@/components/Docs/Text-Motion/OutlineFill/OutlineFillPreview";
import LanternPreview from "@/components/Docs/Text-Motion/Lantern/LanternPreview";
import WavePreview from "@/components/Docs/Text-Motion/Wave/WavePreview";
import TypewriterPreview from "@/components/Docs/Text-Motion/Typewriter/TypewriterPreview";
import RenderInView from "@/components/RenderInView";


const footerFont = Figtree({
  weight: "400",
  subsets: ["latin"],
})

const AnimatedFont = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  style: "italic"
})

export default function Home() {
  const currentYear = new Date().getFullYear()
  return (
    <div className=" text-white overflow-hidden bg-black">
      <RenderInView as="section" className="">

        <div className="relative">
          <RenderOnRoute path="/" withTransition>

            <section className="relative h-screen overflow-hidden bg-[#050505]">
              <HoverComponentReveal
                cards={[
                  // Cards hidden in the background. kind picks the live preview, label is the small caption, text feeds the preview
                  { label: "Merge Graph · Motion", component: <MergeGraphPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Edge Routes · Motion", component: <EdgeRoutesPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Agent Loop · Motion", component: <AgentLoopPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Orbit · Motion", component: <OrbitPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Mesh · 500", component: <MeshPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Static · 500", component: <StaticPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Limelight · 404", component: <LimelightPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Glitch · 404", component: <GlitchPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Liquid · 404", component: <LiquidPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Constellation · 404", component: <ConstellationPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Beam · Call to action", component: <BeamPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Horizon · Call to action", component: <HorizonPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Install · Call to action", component: <InstallPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Light Beam · Background", component: <CipherPreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Synapse · Call to action", component: <SynapsePreview />, previewWidth: 820, previewHeight: 520 },
                  { label: "Scramble · Text", component: <ScramblePreview />, previewWidth: 520, previewHeight: 330 },
                  { label: "Lantern · Text", component: <LanternPreview />, previewWidth: 520, previewHeight: 330 },
                  { label: "Wave · Text", component: <WavePreview />, previewWidth: 520, previewHeight: 330 },
                  { label: "Typewriter · Text", component: <TypewriterPreview />, previewWidth: 520, previewHeight: 330 },
                  { label: "Outline Fill · Text", component: <OutlineFillPreview />, previewWidth: 520, previewHeight: 330 },
                  { label: "Split Flap · Text", component: <SplitFlapPreview />, previewWidth: 520, previewHeight: 330 },
                  { label: "Odometer · Text", component: <OdometerPreview />, previewWidth: 520, previewHeight: 330 },
                  { label: "Shimmer · Text", component: <ShimmerPreview />, previewWidth: 520, previewHeight: 330 },
                  { label: "Fracture · 500", component: <FracturePreview />, previewWidth: 1200, previewHeight: 760 },
                ]}
                cardCount={40} // Cards in the grid. Raise it if a very tall or wide hero shows empty space
                cardWidth={220} // Width of each card, in px
                cardHeight={150} // Height of each card, in px
                gap={20} // Space between cards, in px
                radius={240} // Size of the cursor light, in px
                softness={0.55} // 0 = hard edge, 1 = very soft edge
                revealOpacity={0.40} // How bright cards get inside the light. Keep it low so the heading stays the hero
                baseOpacity={0} // How visible cards are outside the light. 0 = only the hovered area shows
                follow={0.12} // How quickly the light catches up with the cursor. 1 = instant, lower = smoother trail
                autoplay // true = the light moves on its own, so phones see it too. false = only the cursor shows it
                autoSpeed={140} // How fast the light moves on its own, in px per second
                resumeDelay={1200} // How long after the cursor stops before the light moves on its own again, in ms
                mobileBreakpoint={640} // Below this width (px) the grid switches to fixed columns that fill the screen
                mobileColumns={3} // Columns on narrow screens. 2 = bigger cards, 4 = more cards
                mobileGap={10} // Space between cards on narrow screens, in px
                mobileRadius={0.6} // Size of the light on narrow screens, as a share of the screen width
                className="" // Extra classes for the layer
              />
            </section>

            <div className="absolute -top-10 w-full">
              <VibeHeroAnimation />
            </div>
          </RenderOnRoute>
        </div>
      </RenderInView>
      <div className="w-full absolute top-0 ">
        <DeskHeader />
        <div className="2xl:pt-35 xl:pt-16 lg:pt-15 md:pt-15 pt-6">
          <VibeHero />
        </div>
      </div>

      <RenderInView as="section" className="">
        <div>
          <TotalComponents
            eyebrow="The library" // Small uppercase label above the title
            title="100+ components." // First line of the heading
            mutedTitle="Every one of them moves." // Second line of the heading, shown in a softer color
            description="Text effects, hero blocks, backgrounds, motions, components and dashboard UI. All live, all free." // Paragraph under the heading
            ctaLabel="Explore all components" // Text on the button over the wall
            ctaHref="docs/explore-components" // Button link. Internal paths ("/...") use HoverPrefetchLink, anything else uses a plain <a>
            tiles={[
              // Real components on the wall. Add as many as you like: only the tiles on screen are mounted.
              // previewWidth / previewHeight = the size the component is drawn at before it is scaled down into the tile.
              // Big blocks (404 pages) need a big preview size, small ones (text effects) a small one.
              { label: "Cipher · Motion", component: <CipherPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Merge Graph · Motion", component: <MergeGraphPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Edge Routes · Motion", component: <EdgeRoutesPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Agent Loop · Motion", component: <AgentLoopPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Orbit · Motion", component: <OrbitPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Mesh · 500", component: <MeshPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Static · 500", component: <StaticPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Limelight · 400", component: <LimelightPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Glitch · 400", component: <GlitchPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Liquid · 400", component: <LiquidPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Constellation · 400", component: <ConstellationPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Beam · Call to action", component: <BeamPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Horizon · Call to action", component: <HorizonPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Tiles · Call to action", component: <InstallPreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Synapse · Call to action", component: <SynapsePreview />, previewWidth: 820, previewHeight: 520 },
              { label: "Scramble · Text", component: <ScramblePreview />, previewWidth: 520, previewHeight: 330 },
              { label: "Lantern · Text", component: <LanternPreview />, previewWidth: 520, previewHeight: 330 },
              { label: "Wave · Text", component: <WavePreview />, previewWidth: 520, previewHeight: 330 },
              { label: "Typewriter · Text", component: <TypewriterPreview />, previewWidth: 520, previewHeight: 330 },
              { label: "Outline Fill · Text", component: <OutlineFillPreview />, previewWidth: 520, previewHeight: 330 },
              { label: "Split Flap · Text", component: <SplitFlapPreview />, previewWidth: 520, previewHeight: 330 },
              { label: "Odometer · Text", component: <OdometerPreview />, previewWidth: 520, previewHeight: 330 },
              { label: "Shimmer · Text", component: <ShimmerPreview />, previewWidth: 520, previewHeight: 330 },
              { label: "Fracture · 500", component: <FracturePreview />, previewWidth: 1200, previewHeight: 760 },
            ]}
            columns={7} // Number of scrolling columns on the wall
            tilesPerColumn={8} // Tiles in one loop of a column. Keep 8 or more so the wall never shows a gap
            tileHeight={170} // Height of each tile, in px
            speed={60} // Seconds for the first column to loop. Each next column is 8s slower. Lower = faster
            rotateX={44} // Tilt back of the wall, in degrees
            rotateZ={-24} // Side rotation of the wall, in degrees
            wallHeight={660} // Height of the visible wall area, in px
            wallWidth={1560} // Width of the tilted wall, in px. Raise it when you add more columns
            unmountDelay={1200} // ms a tile stays mounted after scrolling out of view, so edge tiles don't flicker
            className="" // Extra classes for the outer section
          />
        </div>
      </RenderInView>

      <RenderInView as="section" className="">

        <div>
          <WhatsInsideReactVibe
            title="What's inside" // Section heading
            description="Everything you need to make a page feel alive, without writing the motion yourself." // Paragraph under the heading
            ctaLabel="Browse components" // Text on the top-right button
            ctaHref="/docs/explore-components" // Button link. Internal paths ("/...") use HoverPrefetchLink, anything else uses a plain <a>
            cards={[
              // Title and text under each card, in order: components, light and dark, categories, reduced motion, copy-paste, open source
              { title: "100+ components", description: "Hero blocks, text effects, 404 and 500 pages, dashboards, motions, backgrounds. The motion is already done." },
              { title: "Light and dark, both done", description: "Every component ships with both themes. Flip the className and everything follows." },
              { title: "Sorted by what you're building", description: "Hero, text, backgrounds, motions, status pages, dashboards. Each in its own place, never a wall of everything." },
              { title: "Respects reduced motion", description: "Every animation checks the visitor's settings and calms down when asked." },
              { title: "Copy. Paste. Own it.", description: "One dependency, then every component is a file in your repo. Change anything you like." },
              { title: "Built in the open", description: "Free forever, open source on GitHub, and still growing." },
            ]}
            marqueeRows={[
              [
                { label: "Cipher", href: "/docs/motion/cipher" },
                { label: "Merge Graph", href: "docs/motion/merge-graph" },
                { label: "Edge Routes", href: "docs/motion/edge-routes" },
                { label: "Agent Loop", href: "docs/motion/agent-loop" },
                { label: "Orbit", href: "docs/motion/orbit" },
                { label: "Cascade", href: "docs/motion/cascade" },
                { label: "Relay", href: "docs/motion/relay" },
                // ...
              ],
              [
                { label: "Plan Status", href: "/docs/dashboard-ui/widget/plan-status" },
                { label: "Satisfaction Score", href: "/docs/dashboard-ui/widget/satisfaction-score" },
                { label: "Server Health", href: "/docs/dashboard-ui/widget/server-health" },
                { label: "Onboarding Checklist", href: "/docs/dashboard-ui/widget/onboarding-checklist" },
                { label: "Live Visitors", href: "/docs/dashboard-ui/widget/live-visitors" },
                // ...
              ],
              [
                { label: "Flip", href: "/docs/text/flip" },
                { label: "Outline Fill", href: "/docs/text/outline-fill" },
                { label: "Lantern", href: "/docs/text/lantern" },
                { label: "Meld", href: "/docs/text/meld" },
                { label: "Mask Rise", href: "/docs/text/mask-rise" },
                // ...
              ],
            ]}
            innerCategories={[
              // Icons on the inner orbit ring. icon = SVG path "d" on a 24x24 grid
              { label: "Text", icon: "M4 7V5h16v2M9 19h6M12 5v14" },
              { label: "Hero", icon: "M3 4h18v16H3zM3 9h18" },
              { label: "Call to action", icon: "M5 3l14 7-6 2-2 6z" },
            ]}
            outerCategories={[
              // Icons on the outer orbit ring (partly cropped by the card on purpose)
              { label: "404 and 500", icon: "M12 4l9 16H3zM12 10v4M12 17h.01" },
              { label: "Dashboard", icon: "M3 20h18M7 16v-5M12 16V6M17 16v-8" },
              { label: "Motion", icon: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" },
              { label: "Pricing", icon: "M3 6h18v13H3zM3 10h18" },
              { label: "Backgrounds", icon: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" },
            ]}
            installCommand="npm i framer-motion" // Command typed in the copy-paste card
            componentName="Beam" // Component shown appearing in the file tree and code
            // stars="1.2K" // Optional. GitHub star count; when left out the card shows "Open source"
            // accentColor="#a78bfa" // Optional. Overrides the accent (black in light mode, white in dark mode)
            className="" // Extra classes for the outer section
          />
        </div>
      </RenderInView>
      <RenderInView as="section" className="">

        <div>
          <FourStepsToUseReactVibe
            eyebrow="How it works" // Small uppercase label above the heading
            title="From idea to shipped" // First line of the heading
            mutedTitle="in four steps." // Second line of the heading, in a softer color
            description="No setup wizard and no config. Find a component, make it yours and ship it the same afternoon." // Paragraph on the right of the heading
            steps={[
              // The four steps in the rail. Order maps to the scenes: search, preview, code, shipped site
              { title: "Find it", description: "Search 100+ components by name or by the section you need." },
              { title: "Preview it", description: "Watch it run live on desktop, tablet and mobile, and replay it as often as you like." },
              { title: "Copy it", description: "Copy the whole file with your props already in it. Paste it into /components." },
              { title: "Ship it", description: "Light and dark, reduced motion and every screen size are already handled." },
            ]}
            stepDuration={6000} // Time each step stays on screen, in ms. Scene animations stretch to fit
            autoPlay={true} // Move to the next step on its own. Always off when the visitor prefers reduced motion
            siteHost="reactvibe.com" // Domain shown in the window's address bar for steps 1 to 3
            componentName="Beam" // Component used through the whole story (search result, sidebar, file name)
            componentCategory="Call to action" // Its category, shown in the breadcrumb, badge and search result
            componentDescription="A light that runs around the card border" // One line under the search result
            searchQuery="beam" // Text typed into the search box in step 1
            totalComponents="100+" // Count shown in the search box footer
            sidebar={[
              // Docs sidebar for steps 1 to 3. An item with children opens as a group; the child matching componentName is highlighted
              { heading: "Get started", items: [{ label: "Introduction" }, { label: "Installation" }] },
              {
                heading: "Components",
                items: [
                  { label: "Hero sections" },
                  { label: "Text animations" },
                  { label: "Call to action", children: ["Beam", "Horizon", "Tiles", "Synapse"] },
                  { label: "404 and 500 pages" },
                  { label: "SaaS Dashboard" },
                ],
              },
            ]}
            recentItems={[
              // "Recently viewed" rows in the search box. icon = SVG path "d" on a 24x24 grid
              { name: "Horizon", category: "Call to action", icon: "M5 3l14 7-6 2-2 6z" },
              { name: "Split Flap", category: "Text", icon: "M4 7V5h16v2M9 19h6M12 5v14" },
              { name: "Nebula", category: "404 page", icon: "M12 4l9 16H3zM12 10v4M12 17h.01" },
            ]}
            codeLines={[
              // Code shown in step 3, one string per line. Strings, numbers, keywords and props are colored automatically
              `"use client";`,
              `import { motion, useReducedMotion } from "framer-motion";`,
              ``,
              `type BeamProps = {`,
              `  title?: string;`,
              `  beamColors?: string[];`,
              `  duration?: number;`,
              `  radius?: number;`,
              `};`,
              ``,
              `export default function Beam({`,
              `  title = "Ready to ship?",`,
              `  beamColors = ["#ffffff", "#38bdf8"],`,
              `  duration = 4.5,`,
              `  radius = 28,`,
            ]}
            highlightFrom={12} // First highlighted code line (0-based)
            highlightCount={3} // How many lines the highlight covers
            highlightLabel="your props" // Small label on the right of the highlight
            beamColor="#38bdf8" // Beam color in the preview and shipped site, also tints the highlight
            productHost="yourproduct.com" // Domain shown in the address bar in step 4
            productName="Yourproduct" // Brand name on the shipped site
            productHeadline={"Launch day,\nfinally moving."} // Headline on the shipped site. \n makes a new line
            deployChecks={["Build finished", "Light and dark mode", "Reduced motion respected", "Live on yourproduct.com"]} // Up to 4 rows ticked off in the deployment card
            className="" // Extra classes for the outer section
          />
        </div>
      </RenderInView>

      <RenderInView as="section" className="">

        <div>
          <OpenSourceAndFromMakerNote
            eyebrow="Open source" // Small uppercase label in the left card
            title="Built in the open." // First line of the left card heading
            mutedTitle="Free, forever." // Second line, in a softer color
            description="No signup, no paywall, no ads. Every component is free to use in personal and client work." // Paragraph under the heading
            graphCaption="Commits, last 6 months" // Caption under the activity grid
            // stars="1.2K" // Optional. GitHub star count; hidden when left out
            starsLabel="stars on GitHub" // Text under the star count
            githubLabel="Star on GitHub" // Main button text
            githubHref="https://github.com/siddhantmani/reactvibe" // Main button link. Replace with your repo URL. External links open in a new tab
            sponsorLabel="Sponsor" // Second button text
            sponsorHref="https://github.com/sponsors/siddhantmani" // Second button link. Internal paths ("/...") use HoverPrefetchLink
            avatarSrc="/profile/siddhantmani.png"
            name="Siddhant Mani" // Name next to the avatar
            role="Maker of React Vibe" // Line under the name
            // avatarSrc="/siddhant.jpg" // Optional. Your photo; shows your initials when left out
            paragraphs={[
              // The note, one string per paragraph. The last one is shown slightly softer
              "Hi, I'm Siddhant Mani. I build and maintain React Vibe entirely on my own.",
              "It started with a problem I faced myself. I was using other component libraries to speed up development, but every time I needed a component, I had to install packages, deal with extra dependencies, and worry about what files or configurations they might change and where they will be stored?",
              "Most components were static, and if I wanted that in dark mode, I'd have to go through the code and change things line by line.",
              "I wanted something different. Something lightweight, flexible, customizable, and ready to use.",
              "So, on January 1, 2026, I launched React Vibe.",
              "It's free, and it'll stay free. If it saves you a week of work, consider leaving a GitHub star or sponsoring the project. It helps me keep building.",
            ]}
            signature="Siddhant" // Handwritten name that writes itself at the bottom
            signatureFont="'Caveat', 'Segoe Script', 'Bradley Hand', cursive" // Font for the signature. Load Caveat with next/font for the intended look
            // accentColor="#a78bfa" // Optional. Overrides the accent (black in light mode, white in dark mode)
            className="" // Extra classes for the outer section
          />
        </div>
      </RenderInView>

      <RenderInView as="section" className="">

        <div>
          <ReactVibeLandingFooter
            title="Build faster. Launch sooner." // Closing heading
            description="Free forever. Copy, paste, ship." // Line under the heading
            primaryLabel="Browse components" // Main button text
            primaryHref="docs/explore-components" // Main button link. Internal paths ("/...") use HoverPrefetchLink
            secondaryLabel="Star on GitHub" // Second button text
            secondaryHref="https://github.com/siddhantmani/reactvibe" // Second button link. Replace with your repo URL. External links open in a new tab
            brandName="React Vibe" // Name next to the logo in the footer
            brandDescription="Motion-first React components for creative interfaces. Free and open source." // Line under the brand name
            columns={[
              // Footer link columns. Internal links prefetch on hover, external ones open in a new tab
              {
                heading: "Docs",
                links: [
                  { label: "Introduction", href: "/docs" },
                  { label: "Light and dark", href: "/docs/dark-mode" },
                ],
              },
              {
                heading: "Project",
                links: [
                  { label: "GitHub", href: "https://github.com/siddhantmani/reactvibe" },
                  { label: "Sponsor", href: "https://github.com/sponsors/siddhantmani" },
                ],
              },
            ]}
            copyright={``} // Bottom-left line
            builtWith="Built with React, Framer Motion and Tailwind" // Bottom-right line
            wordmark="React Vibe" // Giant text at the very bottom that lights up under the cursor
            spotlightSize={190} // Radius of the cursor light on the wordmark, in px
            sparks={[12, 22, 31, 43, 55, 64, 76, 88]} // Horizontal positions (%) of the small sparks rising from the horizon
            // accentColor="#a78bfa" // Optional. Overrides the accent (black in light mode, white in dark mode)
            className="" // Extra classes for the outer section
          />
        </div>

      </RenderInView>

      <RenderInView as="section" className="">

        <div className="bg-linear-to-t from-[#070606] to-transparent py-5">
          <motion.div
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            whileInView={{ opacity: 1 }}
            viewport={{
              once: true,
              amount: 0.2, // Trigger when 20% visible
              margin: "50px"
            }}
            transition={{
              duration: 1.2,
              ease: [0.25, 0.46, 0.45, 0.94], // Custom easing
              delay: 0.8
            }}
          >
            <footer className="flex flex-col justify-center items-center space-y-5">
              <div className={`${footerFont.className} flex items-center gap-1 capitalize py-0 text-xs`}>

                {`© ${currentYear} React Vibe . `}
                <h1>Created With</h1>
                <div>
                  <Heart className="h-4 w-4 stroke-[#ffa600] fill-[#ffa600]" />
                </div>
                <h1>by <span className={` ${AnimatedFont.className} px-1 text-[#ffa600] hover:underline hover:text-[#ffffff]`}> <Link href="https://www.linkedin.com/in/siddhantmani" target="_blank"> Siddhant Mani</Link></span></h1>
              </div>
            </footer>
          </motion.div>
        </div>
      </RenderInView>
    </div >
  );
}