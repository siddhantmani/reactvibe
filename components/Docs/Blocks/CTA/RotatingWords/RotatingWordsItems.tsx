"use client"
import { motion } from 'framer-motion'

import LinearReveal from '@/components/LinearReveal'
import Link from '@/components/HoverPrefetchLink'
import { MoveLeft } from 'lucide-react'
import { titleFont } from '@/lib/fonts'
import RelatedBlocks from '@/components/RelatedBlocks'
import Separator from '@/components/Docs/Separator'
import { ctaBlocks } from '@/lib/blocks/cta'
import RotatingWordsItemsPreview from './RotatingWordsItemsPreview'
import RotatingWordsTablePorps from './RotatingWordsTablePorps'

function RotatingWordsItems() {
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

            <Link href="/docs/blocks/cta">
                <div className='flex items-center gap-1'>
                    <MoveLeft size={15} />
                    <p>Back to CTA blocks</p>
                </div>
            </Link>

            <div className='space-y-3 pt-4'>
                <LinearReveal
                    as={'h1'}
                    className={`${titleFont.className} font-[700] text-3xl md:text-4xl xl:text-5xl`}
                    Text='Rotating Words'
                />

                <p className="text-black/70 dark:text-white/70 text-[13px]">
                    A minimalist CTA section featuring oversized two-tone headline typography, supporting text, and a single prominent action button with a clean, distraction-free layout.
                </p>
            </div>

            <div className='border-black rounded-2xl'>
                <RotatingWordsItemsPreview />
                <RotatingWordsTablePorps />
            </div>
            <div className='py-5'>
                <Separator
                    direction='horizontal'
                    className='bg-black/15 dark:bg-white/15 w-full'
                />
            </div>
            <div className=" pb-24">
                <RelatedBlocks
                    currentSlug="rotating-words"
                    blocks={ctaBlocks}
                    basePath="/docs/blocks/cta"
                    title="Explore more CTA blocks"
                />
            </div>
        </motion.div>
    )
}

export default RotatingWordsItems