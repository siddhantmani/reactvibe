import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function MaskRiseTablePorps() {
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
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Content</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>text</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>—</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>The text to display and animate.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>as</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>h1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>HTML element to render, such as h1, h2, p, or span.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>className</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>text-5xl font-bold tracking-tight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>CSS classes for text size, weight, and color.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Reveal</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>splitBy</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{"'word' | 'char'"}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>word</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Splits the text into words or individual characters for the reveal animation.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>direction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{"'up' | 'down'"}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>up</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Controls whether each piece rises from below or drops from above.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>duration</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.8</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Animation duration in seconds for each piece.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>stagger</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.08</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Delay in seconds between each piece's animation.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>delay</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Delay in seconds before the first piece animates.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>blur</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Applies a blur effect that sharpens as each piece rises.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>rotate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Tilts each piece slightly during the rise, then straightens it.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Trigger</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>trigger</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{"'view' | 'loop' | 'hover'"}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>view</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Controls when the animation plays: once when visible, repeatedly in a loop, or on hover.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>holdTime</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>2</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Time in seconds the text stays visible before rising out. Used with loop trigger.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Animation</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables or disables the reveal animation. When false, the text displays without animation.</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default MaskRiseTablePorps