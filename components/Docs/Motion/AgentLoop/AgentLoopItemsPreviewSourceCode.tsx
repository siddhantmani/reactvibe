
import Separator from '../../Separator'
import SupportingDarkmode from '@/components/SupportingDarkmode'
import FramerMotionGlobalInstalation from '../../FramerMotionGlobalInstalation'
import AgentLoopItemsOpenCode from './AgentLoopItemsOpenCode'
import TablePorpsForAgentLoopItems from './TablePorpsForAgentLoopItems'

function AgentLoopItemsPreviewSourceCode() {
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
                <AgentLoopItemsOpenCode />
            </div>

            <SupportingDarkmode />
            <div className='py-5'>
                <Separator
                    direction='horizontal'
                    className='bg-black/15 dark:bg-white/15 w-full'
                />
            </div>
            <TablePorpsForAgentLoopItems />

        </div>
    )
}

export default AgentLoopItemsPreviewSourceCode