import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function FilamentsItemsTableProps() {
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
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Appearance</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#d4d4d8"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Color of the filaments and their haze. The brightest lines run toward white.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>theme</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"auto" | "light" | "dark"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"auto"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Follows the .dark class automatically, or forces light or dark mode.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Canyon</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>speed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Controls animation speed (0.5 = slow drift, 1 = normal, 2 = fast).</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>direction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"up" | "down"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"up"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Whether the canyon rises from the bottom edge or hangs from the top edge.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>curve</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1.15</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>How steep the canyon walls are (0 = a flat band, 2 = a tight U).</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>floor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Height of the canyon floor, as a share of the section height (0 = at the edge, 0.5 = halfway).</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>density</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>How many filaments there are (0.5 to 2).</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>turbulence</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>How much the filaments twist and wander (0 = smooth, 2 = wild).</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>crossLines</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Adds a second, fainter set of filaments crossing the first.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>flowSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>How fast you fly into the canyon. Filaments are born at the rim and stream outward toward you, speeding up as they get closer (0 = still, 2 = fast).</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>flowDirection</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"toward" | "away"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"toward"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Whether you fly into the canyon or pull back out of it.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Light</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>lineWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Thickness of the filaments (0.5 to 3).</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>brightness</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Controls overall brightness (0.2 to 2).</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>glow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Soft glow around each filament (0 to 2).</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>haze</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Misty light on the canyon floor and walls (0 to 2).</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Pointer</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>interactive</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables pointer interaction. Filaments bend and light up around the pointer like smoke, and a tap sends a ring rippling through them.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>interactionRadius</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>220</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Size of the area around the pointer, in pixels.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>interactionStrength</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Controls how strongly the filaments react to the pointer and taps (0 to 2).</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Finish</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showGrain</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Adds fine film grain over the entire effect.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showVeil</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Adds a soft shade behind the center to keep text readable.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>backgroundColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string | undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Page background color. Defaults to #fafafa in light mode and #050506 in dark mode.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Layout</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>minHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number | string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>640</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Minimum section height. The section grows to fit its content.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>height</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number | string | undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Sets a fixed height, such as 760 or "100dvh".</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>quality</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1.5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Maximum pixel ratio used by the canvas. Lower values reduce GPU load.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Behaviour</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>paused</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Freezes the filaments on their current frame.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animateIn</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables a one-time blur-in entrance animation.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>className</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Additional CSS classes for the section.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>contentClassName</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Additional CSS classes for the content wrapper.</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default FilamentsItemsTableProps