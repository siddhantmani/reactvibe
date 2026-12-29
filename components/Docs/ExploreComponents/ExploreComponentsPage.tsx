"use client";

import { motion } from "framer-motion";
import { manrope } from "@/lib/fonts";
import Link from "@/components/HoverPrefetchLink"
import { PreviewCanvas } from "@/components/PreviewCanvas";
import { ArrowUpRight } from "lucide-react";
import { componentBlocks } from "@/lib/componentsData";
import { InViewPreview } from "@/components/Preview/InViewPreview";

const COLUMNS = 3;

function ExploreComponentsPage() {
    return (
        <div className="space-y-10 max-w-[95%] mx-auto px-2">

            <motion.div
                initial={{ opacity: 0, filter: "blur(3px)" }}
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{
                    duration: 1,
                    ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="space-y-2"
            >
                <h1
                    className={`${manrope.className} text-4xl font-semibold tracking-tight`}
                >
                    Production-Ready New React Components
                </h1>

                <p className="text-muted-foreground">
                    Everything new in the December 2026 update: 73 animated components for React and Next.js, including hero sections, CTAs, 404 and 500 pages, backgrounds, text animations, motion components and dashboard widgets. All free and open source, and ready to copy and paste.
                </p>
            </motion.div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                {componentBlocks.map((block, index) => {
                    const Preview = block.preview;
                    const column = index % COLUMNS;

                    return (
                        <motion.div
                            key={block.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                delay: column * 0.12,
                                duration: 0.45,
                            }}
                        >
                            <Link
                                href={block.slug}
                                className="group block"
                            >
                                <div className="overflow-hidden  rounded-2xl border border-border bg-background transition-all duration-300 hover:border-neutral-500 p-2">

                                    {/* Preview: only mounted while on screen */}
                                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-neutral-50/50 dark:bg-[#020202] border">

                                        <InViewPreview delay={column * 150 + 200}>
                                            <PreviewCanvas>
                                                <div className="w-full h-full">
                                                    <Preview preview />
                                                </div>
                                            </PreviewCanvas>
                                        </InViewPreview>

                                        <div className="absolute right-3 top-1 flex p-[5px] items-center justify-center rounded-full bg-black/40 opacity-0 backdrop-blur transition group-hover:opacity-100">
                                            <ArrowUpRight size={16} className="text-white" />
                                        </div>
                                    </div>
                                    {/* Content */}

                                    <div className="space-y-3 p-1 pt-2">

                                        <div>

                                            <div className="flex items-center gap-2">
                                                <h3 className="font-medium">
                                                    {block.name}
                                                </h3>
                                                {block.badge && (
                                                    <div className="rounded-full bg-violet-600 px-2 py-1 text-[8px] font-medium text-white">
                                                        {block.badge}
                                                    </div>
                                                )}

                                            </div>

                                            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                                                {block.description}
                                            </p>

                                        </div>

                                    </div>

                                </div>
                            </Link>
                        </motion.div>
                    )
                })}

            </div>
        </div>
    )
}

export default ExploreComponentsPage