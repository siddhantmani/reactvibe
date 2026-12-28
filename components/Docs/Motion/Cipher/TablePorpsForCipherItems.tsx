import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function TablePorpsForCipherItems() {
    return (
        <div className="wrap-anywhere text-wrap">
            <h1 className={`${titleFont.className} font-[700] text-3xl pt-10 pb-3`}>Props</h1>

            <Table className="dark:text-white border dark:border-gray-300 rounded-3xl">
                <TableHeader>
                    <TableRow className="dark:bg-[#222121] dark:text-white opacity-80 p-3">
                        <TableHead className={`${tablePropsHeading.className} font-[700]`}>Property</TableHead>
                        <TableHead className={`${tablePropsHeading.className} font-[700]`}>Default Value</TableHead>
                        <TableHead className={`${tablePropsHeading.className} font-[700] text-start`}>Description</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>plaintext</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultPlaintext</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The message shown as plain text. It's also what the encrypted card reveals on hover.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>mode</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"encrypt"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Direction of the flow: "encrypt" (plain text to sealed) or "decrypt" (sealed to plain text).
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#10b981"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Color for the core, ring, tokens and ciphertext.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Cards
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>plainTitle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"PLAIN TEXT"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Label on the plain text card.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>plainStatus</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"draft"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Badge on the plain text card.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cipherTitle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"ENCRYPTED"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Label on the encrypted card.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cipherStatus</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"sealed"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Badge on the encrypted card.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cardWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>330</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Width of each card in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cardHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>248</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Height of each card in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cardRadius</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>16</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Corner radius of each card.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Ciphertext
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cipherLength</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>96</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Number of scrambled characters.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>groupSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>8</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Adds a space every N characters. Use 0 for no spaces.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>charset</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultCharset</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Characters the scramble picks from.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>scrambleSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>110</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Milliseconds between scrambles.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>revealOnHover</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Hovering the encrypted card decodes it from left to right.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>revealSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>18</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Milliseconds per character while decoding.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Beams
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>beamLength</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>80</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Length of each beam between a card and the core in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>beamStyle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"solid"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Line style of the beams: "solid", "dashed" or "dotted".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>beamColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Beam color. Leave empty to adapt to light and dark mode, or pass a hex value.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>beamWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Thickness of the beams.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showTokens</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows bit tokens travelling along the beams.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>tokens</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'["01", "10", "11"]'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Text of each token.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>tokenSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1.8</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Seconds for a token to cross a beam.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>tokenStagger</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.6</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Delay between tokens in seconds.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Core
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>coreSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>160</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Size of the lock core in px, including its ring.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>ringSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>14</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Seconds for the dashed ring to make one full rotation.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>ringStyle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"dashed"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Line style of the ring: "solid", "dashed" or "dotted".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>coreGlow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Adds a soft glow behind the core.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>corePulse</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Adds a ripple that keeps expanding from the core.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Tags
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>tags</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultTags</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Text of the pills under the cards.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showTags</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows or hides the pills.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Behaviour
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animateIn</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Plays a one-time entrance: the core pops in, the cards slide in and the tags rise.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>paused</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Freezes every animation, including the scramble.
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default TablePorpsForCipherItems