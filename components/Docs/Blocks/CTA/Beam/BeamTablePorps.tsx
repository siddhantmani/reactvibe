import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function BeamTablePorps() {
    return (
        <div className="wrap-anywhere text-wrap">
            <h1 className={`${titleFont.className} font-[700] text-3xl pt-10 pb-3`}>Props</h1>

            <Table className="dark:text-white border dark:border-gray-300 rounded-3xl">
                <TableHeader>
                    <TableRow className="dark:bg-[#222121] dark:text-white opacity-80 p-3">
                        <TableHead className={`${tablePropsHeading.className} font-[500]`}>Prop</TableHead>
                        <TableHead className={`${tablePropsHeading.className} font-[500]`}>Type</TableHead>
                        <TableHead className={`${tablePropsHeading.className} font-[500]`}>Default</TableHead>
                        <TableHead className={`${tablePropsHeading.className} font-[500]`}>Description</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>badge</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"New in v2.0"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Small pill above the title; an empty string hides it.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>title</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Ship your next idea this weekend"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Main heading.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>description</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{"Copy a component, paste it in, and it already moves. Spend your time on the product, not the animations."}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Description below the heading.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#ffffff"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Beam, badge dot, glow and focus ring color.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Actions</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>primaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Action | null</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}><code>{'{ label: "Start building", href: "#" }'}</code></TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Filled button; null to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>secondaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Action | null</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}><code>{'{ label: "Read the docs", href: "#" }'}</code></TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Outline button; null to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showArrow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Show an arrow on the main button; it nudges right on hover.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Beam</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>beamSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Seconds per lap around the border.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>beamLength</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>18</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>How much of the border the beam covers, in percent (5–50).</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>beamColors</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}><code>{'[]'}</code></TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Beam colors from tail to tip; an empty array uses the accent color with a bright tip.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>borderWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Thickness of the border the beam runs along, in pixels.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>speedUpOnHover</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Speed up the beam while the card is hovered.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showGlow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Show a soft accent glow at the top of the card.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Layout</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>maxWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>880</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Maximum width of the card, in pixels.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>radius</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>24</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Corner radius of the card, in pixels.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enable blur-in entrance and the moving beam.</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default BeamTablePorps