import React from 'react'
import FramerMotionGlobalInstalation from '../../FramerMotionGlobalInstalation'
import Separator from '../../Separator'
import SupportingDarkmode from '@/components/SupportingDarkmode'
import SplitFlapOpenCode from './SplitFlapOpenCode'

function SplitFlapPreviewSourceCode() {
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
                <SplitFlapOpenCode />
            </div>

            <SupportingDarkmode />
        </div>
    )
}

export default SplitFlapPreviewSourceCode