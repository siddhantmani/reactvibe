import FramerMotionGlobalInstalation from "@/components/Docs/FramerMotionGlobalInstalation"
import Separator from "@/components/Docs/Separator"
import SupportingDarkmode from "@/components/SupportingDarkmode"
import TodayScheduleItemsOpenCode from "./TodayScheduleItemsOpenCode"

function TodayScheduleItemsPreviewSourceCode() {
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
                <TodayScheduleItemsOpenCode />
            </div>

            <SupportingDarkmode />
        </div>
    )
}

export default TodayScheduleItemsPreviewSourceCode