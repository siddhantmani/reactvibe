
import Separator from '../../Separator'
import SupportingDarkmode from '@/components/SupportingDarkmode'

import FramerMotionGlobalInstalation from '../../FramerMotionGlobalInstalation'
import OrbitItemsOpenCode from './OrbitItemsOpenCode'
function OrbitItemsPreviewSourceCode() {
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
                <OrbitItemsOpenCode />
            </div>

            <SupportingDarkmode />
        </div>
    )
}

export default OrbitItemsPreviewSourceCode