"use client"
import { motion } from 'framer-motion'

import LinearReveal from '@/components/LinearReveal'
import { titleFont } from '@/lib/fonts'
import TypewriterItemsPreview from './TypewriterItemsPreview'
import TypewriterPorps from './TypewriterPorps'

function TypewriterItems() {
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

            <div className='space-y-3 pt-4'>
                <LinearReveal
                    as={'h1'}
                    className={`${titleFont.className} font-[700] text-3xl md:text-4xl xl:text-5xl`}
                    Text='Typewriter'
                />

                <p className="text-black/70 dark:text-white/70 text-[13px]">
                    A looping typewriter text animation featuring character-by-character typing and deletion, a blinking cursor, and customizable accent colors for dynamic headlines.
                </p>
            </div>

            <div className='border-black rounded-2xl'>
                <TypewriterItemsPreview />
                <TypewriterPorps />
            </div>
        </motion.div>
    )
}

export default TypewriterItems