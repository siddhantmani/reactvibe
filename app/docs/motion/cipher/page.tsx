import CipherItems from "@/components/Docs/Motion/Cipher/CipherItems"
import RenderOnRoute from "@/components/RenderOnRoute"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "React Encrypted Text Component | React Vibe",
    description:
        "React encrypted text component with text scramble animation, code reveal, and a continuous data stream effect for terminal-style interfaces.",
}

function Cipher() {
    return (
        <div>
            <RenderOnRoute path="/docs/motion/cipher" withTransition>
                <CipherItems />
            </RenderOnRoute>
        </div>
    )
}

export default Cipher