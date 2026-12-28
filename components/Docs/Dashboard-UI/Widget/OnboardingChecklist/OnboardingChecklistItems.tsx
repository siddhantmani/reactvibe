"use client"
import { motion } from 'framer-motion'

import LinearReveal from '@/components/LinearReveal'
import Link from '@/components/HoverPrefetchLink'
import { MoveLeft } from 'lucide-react'
import { titleFont } from '@/lib/fonts'
import RelatedBlocks from '@/components/RelatedBlocks'
import { widgetBlocks } from '@/lib/dashboardUi/widget'
import Separator from '@/components/Docs/Separator'
import OnboardingChecklistItemsPreview from './OnboardingChecklistItemsPreview'
import TablePorpsForOnboardingChecklistItems from './TablePorpsForOnboardingChecklistItems'

function OnboardingChecklistItems() {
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

            <Link href="/docs/dashboard-ui/widget">
                <div className='flex items-center gap-1'>
                    <MoveLeft size={15} />
                    <p>Back to Widget blocks</p>
                </div>
            </Link>

            <div className='space-y-3 pt-4'>
                <LinearReveal
                    as={'h1'}
                    className={`${titleFont.className} font-[700] text-3xl md:text-4xl xl:text-5xl`}
                    Text='Onboarding Checklist'
                />

                <p className="text-black/70 dark:text-white/70 text-[13px]">
                    A React User Onboarding Progress Widget that guides new users through product setup with a dashboard onboarding checklist, completion tracking, expandable task details, and clear actions to drive product activation.
                </p>
            </div>

            <div className='border-black rounded-2xl'>
                <OnboardingChecklistItemsPreview />
                <TablePorpsForOnboardingChecklistItems />
            </div>
            <div className='py-5'>
                <Separator
                    direction='horizontal'
                    className='bg-black/15 dark:bg-white/15 w-full'
                />
            </div>
            <div className=" pb-24">
                <RelatedBlocks
                    currentSlug="onboarding-checklist"
                    blocks={widgetBlocks}
                    basePath="/docs/dashboard-ui/widget"
                    title="Explore more Widget blocks"
                />
            </div>
        </motion.div>
    )
}

export default OnboardingChecklistItems