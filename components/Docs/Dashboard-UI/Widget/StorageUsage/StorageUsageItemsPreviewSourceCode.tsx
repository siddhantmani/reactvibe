import FramerMotionGlobalInstalation from "@/components/Docs/FramerMotionGlobalInstalation"
import Separator from "@/components/Docs/Separator"
import SupportingDarkmode from "@/components/SupportingDarkmode"
import StorageUsageItemsOpenCode from "./StorageUsageItemsOpenCode"

function StorageUsageItemsPreviewSourceCode() {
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
                <StorageUsageItemsOpenCode />
            </div>

            <SupportingDarkmode />
        </div>
    )
}

export default StorageUsageItemsPreviewSourceCode