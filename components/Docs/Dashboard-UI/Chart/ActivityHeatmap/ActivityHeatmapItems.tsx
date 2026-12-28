"use client"
import LinearReveal from '@/components/LinearReveal'
import { motion } from 'framer-motion'
import Link from 'next/link';
import { MoveLeft } from 'lucide-react';
import { titleFont } from '@/lib/fonts';
import RelatedBlocks from '@/components/RelatedBlocks';
import { chartBlocks } from '@/lib/dashboardUi/chart';
import Separator from '@/components/Docs/Separator';
import ActivityHeatmapItemsPreview from './ActivityHeatmapItemsPreview';
import TablePorpsForActivityHeatmapItems from './TablePorpsForActivityHeatmapItems';

function ActivityHeatmapItems() {
    return (
        <motion.div
            initial={{ opacity: 0, filter: "blur(3px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{
                once: true,
                amount: 0.2,
                margin: "50px"
            }}
            transition={{
                duration: 1.2,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.2
            }}
            exit={{ opacity: 0, y: -10 }}
            className='px-2 mx-auto space-y-7 lg:max-w-168 xl:max-w-5xl 2xl:max-w-[1480px]'>

            <Link href="/docs/dashboard-ui/chart">
                <div className='flex items-center gap-1'>
                    <MoveLeft size={15} />
                    <p>Back to Chart blocks</p>
                </div>
            </Link>

            <div className='space-y-3 pt-4'>
                <LinearReveal
                    as={'h1'}
                    className={`${titleFont.className} font-[700] text-xl md:text-4xl lg:text-4xl xl:text-5xl`}
                    Text='Activity Heatmap'
                />

                <p className="text-black/70 dark:text-white/70 text-[13px]">
                    A GitHub-style React contribution heatmap that visualizes daily activity through color-coded blocks, with contribution totals, activity intensity, and current and longest streaks.
                </p>

            </div>

            <div className='border-black rounded-2xl'>
                <ActivityHeatmapItemsPreview />
                <TablePorpsForActivityHeatmapItems />
            </div>
            <div className='py-5'>
                <Separator
                    direction='horizontal'
                    className='bg-black/15 dark:bg-white/15 w-full'
                />
            </div>
            <div className="pb-24">
                <RelatedBlocks
                    currentSlug="activity-heatmap"
                    blocks={chartBlocks}
                    basePath="/docs/dashboard-ui/chart"
                    title="Explore more Chart blocks"

                />
            </div>
        </motion.div>
    )
}

export default ActivityHeatmapItems