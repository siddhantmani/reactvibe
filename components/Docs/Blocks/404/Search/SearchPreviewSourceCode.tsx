import SupportingDarkmode from '@/components/SupportingDarkmode'
import React from 'react'
import Separator from '@/components/Docs/Separator'
import FramerMotionGlobalInstalation from '@/components/Docs/FramerMotionGlobalInstalation'
import SearchOpenCode from './SearchOpenCode'

function SearchPreviewSourceCode() {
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
                <SearchOpenCode />
            </div>

            <SupportingDarkmode />
        </div>
    )
}

export default SearchPreviewSourceCode