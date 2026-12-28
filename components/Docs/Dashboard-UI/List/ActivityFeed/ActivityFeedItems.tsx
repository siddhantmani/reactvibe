"use client"
import { motion } from 'framer-motion'

import LinearReveal from '@/components/LinearReveal';
import { LinearRevealFont } from '@/lib/fonts';
import Link from 'next/link';
import { MoveLeft } from 'lucide-react';
import ActivityFeedItemsPreview from './ActivityFeedItemsPreview';
import RelatedBlocks from '@/components/RelatedBlocks';
import { listBlocks } from '@/lib/dashboardUi/list';
import Separator from '@/components/Docs/Separator';
import TablePorpsForActivityFeedItems from './TablePorpsForActivityFeedItems';

function ActivityFeedItems() {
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

            <Link href="/docs/dashboard-ui/list">
                <div className='flex items-center gap-1'>
                    <MoveLeft size={15} />
                    <p>Back to List blocks</p>
                </div>
            </Link>

            <div className='space-y-3 pt-4'>
                <LinearReveal
                    as={'h1'}
                    className={`${LinearRevealFont.className} font-[700] text-2xl md:text-5xl`}
                    Text='Activity Feed'
                />

                <p className="text-black/70 dark:text-white/70 text-[13px]">
                    A continuously rotating React activity feed that showcases recent team updates, user actions, project events, and timestamps in an animated list.
                </p>

            </div>

            <div className='border-black rounded-2xl'>
                <ActivityFeedItemsPreview />
                <TablePorpsForActivityFeedItems />
            </div>
            <div className='py-5'>
                <Separator
                    direction='horizontal'
                    className='w-full dark:bg-white/15 bg-black/15'
                />
            </div>
            <div className="pb-24">
                <RelatedBlocks
                    currentSlug="activity-feed"
                    blocks={listBlocks}
                    basePath="/docs/dashboard-ui/list"
                    title="Explore more List blocks"
                />
            </div>
        </motion.div>
    )
}

export default ActivityFeedItems