import FramerMotionGlobalInstalation from "@/components/Docs/FramerMotionGlobalInstalation"
import Separator from "@/components/Docs/Separator"
import SupportingDarkmode from "@/components/SupportingDarkmode"
import InstallOpenCode from "./InstallOpenCode"

function InstallPreviewSourceCode() {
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
                <InstallOpenCode />
            </div>

            <SupportingDarkmode />
        </div>
    )
}

export default InstallPreviewSourceCode