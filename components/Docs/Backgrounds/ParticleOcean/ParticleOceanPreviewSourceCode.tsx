import React from 'react'
import FramerMotionGlobalInstalation from '../../FramerMotionGlobalInstalation'
import Separator from '../../Separator'
import ParticleOceanOpenCode from './ParticleOceanOpenCode'

function ParticleOceanPreviewSourceCode() {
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
                <ParticleOceanOpenCode />
            </div>
        </div>
    )
}

export default ParticleOceanPreviewSourceCode