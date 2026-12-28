import FramerMotionGlobalInstalation from '@/components/Docs/FramerMotionGlobalInstalation'
import Separator from '@/components/Docs/Separator'
import SupportingDarkmode from '@/components/SupportingDarkmode'
import React from 'react'
import CodeToLifeOpenCode from './CodeToLifeOpenCode'

function CodeToLifePreviewSourceCode() {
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
                <CodeToLifeOpenCode />
            </div>

            <SupportingDarkmode />
        </div>
    )
}

export default CodeToLifePreviewSourceCode