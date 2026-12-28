"use client"

import LinearReveal from '@/components/LinearReveal'
import { LinearRevealFont } from '@/lib/fonts'
import { motion } from 'framer-motion'
import AgentLoopItemsPreview from './AgentLoopItemsPreview'
import TablePorpsForAgentLoopItems from './TablePorpsForAgentLoopItems'
import Separator from '../../Separator'
import AgentLoopMultiItemsPreview from './AgentLoopMulti/AgentLoopMultiItemsPreview'

function AgentLoopItems() {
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
            <div className='space-y-3'>
                <LinearReveal
                    as={'h1'}
                    className={`${LinearRevealFont.className} text-5xl font-[700]`}
                    Text='Agent Loop'
                />

                <p className="text-black/70 dark:text-white/70 text-[13px]">
                    A customizable React AI agent workflow animation that visualizes planning, searching, writing, and verification in a continuous loop, pausing on hover.
                </p>
            </div>
            <div className='border-black rounded-2xl'>
                <AgentLoopItemsPreview />
            </div>
            <div className='py-5'>
                <Separator
                    direction='horizontal'
                    className='bg-black/15 dark:bg-white/15 w-full'
                />
            </div>
            <div className='border-black rounded-2xl'>
                <AgentLoopMultiItemsPreview />
            </div>
        </motion.div>
    )
}

export default AgentLoopItems