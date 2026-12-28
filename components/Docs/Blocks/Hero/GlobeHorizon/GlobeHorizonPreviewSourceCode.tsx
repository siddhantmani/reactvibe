import FramerMotionGlobalInstalation from '@/components/Docs/FramerMotionGlobalInstalation'
import Separator from '@/components/Docs/Separator'
import SupportingDarkmode from '@/components/SupportingDarkmode'
import React from 'react'
import GlobeHorizonOpenCode from './GlobeHorizonOpenCode'

function GlobeHorizonPreviewSourceCode() {
    return (
        <div>
            <FramerMotionGlobalInstalation />
            <div className='py-5'>
                <Separator
                    direction='horizontal'
                    className='bg-black/15 dark:bg-white/15 w-full'
                />
            </div>

            <div>
                <GlobeHorizonOpenCode />
            </div>

            <SupportingDarkmode />
        </div>
    )
}

export default GlobeHorizonPreviewSourceCode