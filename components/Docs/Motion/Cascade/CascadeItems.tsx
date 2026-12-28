"use client"

import LinearReveal from '@/components/LinearReveal'
import { LinearRevealFont } from '@/lib/fonts'
import { motion } from 'framer-motion'
import CascadeItemsPreview from './CascadeItemsPreview'
import TablePorpsForCascadeItems from './TablePorpsForCascadeItems'

function CascadeItems() {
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
                    Text='Cascade'
                />

                <p className="text-black/70 dark:text-white/70 text-[13px]">
                    A customizable React AI Labs Visualization component that organizes AI companies and their models into an interactive hierarchy, highlighting connections on hover.
                </p>
            </div>
            <div className='border-black rounded-2xl'>
                <CascadeItemsPreview />
                <TablePorpsForCascadeItems />
            </div>
        </motion.div>
    )
}

export default CascadeItems