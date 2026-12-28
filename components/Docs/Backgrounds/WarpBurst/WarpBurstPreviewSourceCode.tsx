import React from 'react'
import FramerMotionGlobalInstalation from '../../FramerMotionGlobalInstalation'
import Separator from '../../Separator'
import LightBeamsOpenCode from './WarpBurstOpenCode'
import WarpBurstOpenCode from './WarpBurstOpenCode'

function WarpBurstPreviewSourceCode() {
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
                <WarpBurstOpenCode />
            </div>
        </div>
    )
}

export default WarpBurstPreviewSourceCode