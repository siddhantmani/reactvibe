
import Separator from '../../Separator'
import SupportingDarkmode from '@/components/SupportingDarkmode'
import CascadeItemsOpenCode from './CascadeItemsOpenCode'
import FramerMotionGlobalInstalation from '../../FramerMotionGlobalInstalation'

function CascadeItemsPreviewSourceCode() {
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
                <CascadeItemsOpenCode />
            </div>

            <SupportingDarkmode />
        </div>
    )
}

export default CascadeItemsPreviewSourceCode