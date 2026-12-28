import Separator from '../../Separator'
import SupportingDarkmode from '@/components/SupportingDarkmode'
import FramerMotionGlobalInstalation from '../../FramerMotionGlobalInstalation'
import CipherItemsOpenCode from './CipherItemsOpenCode'

function CipherItemsPreviewSourceCode() {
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
                <CipherItemsOpenCode />
            </div>

            <SupportingDarkmode />
        </div>
    )
}

export default CipherItemsPreviewSourceCode