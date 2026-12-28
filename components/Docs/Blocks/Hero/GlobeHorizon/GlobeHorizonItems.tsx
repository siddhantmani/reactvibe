"use client"

import LinearReveal from '@/components/LinearReveal'
import { motion } from 'framer-motion'
import Link from '@/components/HoverPrefetchLink';
import { MoveLeft } from 'lucide-react';
import { titleFont } from '@/lib/fonts';
import RelatedBlocks from '@/components/RelatedBlocks';
import { heroBlocks } from '@/lib/blocks/hero';
import Separator from '@/components/Docs/Separator';
import GlobeHorizonItemsPreview from './GlobeHorizonItemsPreview';
import GlobeHorizonTableProps from './GlobeHorizonTableProps';

function GlobeHorizonItems() {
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

            <Link href="/docs/blocks/hero">
                <div className='flex items-center gap-1'>
                    <MoveLeft size={15} />
                    <p>Back to Hero blocks</p>
                </div>
            </Link>

            <div className='space-y-3 pt-4'>
                <LinearReveal
                    as={'h1'}
                    className={`${titleFont.className} font-[700] text-4xl md:text-5xl`}
                    Text='Globe Horizon'
                />
                <p className="text-black/70 dark:text-white/70 text-[10px]">
                    An animated global network hero section featuring a rotating dotted globe, glowing connection routes, and location markers to showcase worldwide infrastructure, cloud platforms, and SaaS products.
                </p>
            </div>
            <div className='border-black rounded-2xl'>
                <GlobeHorizonItemsPreview />
                <GlobeHorizonTableProps />
            </div>

            <div className='py-5'>
                <Separator
                    direction='horizontal'
                    className='bg-black/15 dark:bg-white/15 w-full'
                />
            </div>

            <div className="pb-24">
                <RelatedBlocks
                    currentSlug="globe-horizon"
                    blocks={heroBlocks}
                    basePath="/docs/blocks/hero"
                    title="Explore more Hero blocks"
                />
            </div>

        </motion.div>
    )
}

export default GlobeHorizonItems