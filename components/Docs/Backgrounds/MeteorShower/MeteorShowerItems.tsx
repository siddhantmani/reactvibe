"use client"

import LinearReveal from '@/components/LinearReveal'
import { motion } from 'framer-motion'
import { titleFont } from '@/lib/fonts';
import MeteorShowerItemsPreview from './MeteorShowerItemsPreview';
import MeteorShowerTableProps from './MeteorShowerTableProps';

function MeteorShowerItems() {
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
                    className={`${titleFont.className} font-[700] text-4xl md:text-5xl`}
                    Text='Meteor Shower'
                />

                <p className="text-black/70 dark:text-white/70 text-[13px]">
                    A customizable animated background featuring glowing purple meteors streaking diagonally across a dark sky with luminous fading trails.
                </p>
            </div>

            <div className='border-black rounded-2xl'>
                <MeteorShowerItemsPreview />
                <MeteorShowerTableProps />
            </div>

        </motion.div>
    )
}

export default MeteorShowerItems