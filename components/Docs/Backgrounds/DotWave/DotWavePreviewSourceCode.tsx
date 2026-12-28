import React from 'react'
import FramerMotionGlobalInstalation from '../../FramerMotionGlobalInstalation'
import Separator from '../../Separator'
import DotWaveOpenCode from './DotWaveOpenCode'

function DotWavePreviewSourceCode() {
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
                <DotWaveOpenCode />
            </div>
        </div>
    )
}

export default DotWavePreviewSourceCode