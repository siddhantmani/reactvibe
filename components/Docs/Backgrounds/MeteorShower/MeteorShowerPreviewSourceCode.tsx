import React from 'react'
import FramerMotionGlobalInstalation from '../../FramerMotionGlobalInstalation'
import Separator from '../../Separator'
import MeteorShowerOpenCode from './MeteorShowerOpenCode'

function MeteorShowerPreviewSourceCode() {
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
                <MeteorShowerOpenCode />
            </div>
        </div>
    )
}

export default MeteorShowerPreviewSourceCode