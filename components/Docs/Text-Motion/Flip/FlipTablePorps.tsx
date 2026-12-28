import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function FlipTablePorps() {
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
                        <TableCell className={`${tableItems.className} font-[300]`}>The text to display with the flip animation.</TableCell>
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
                        <TableCell className={`${tableItems.className} font-[300]`}>text-6xl font-bold tracking-tight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>CSS classes for text size, weight, and color.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Flip</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>splitBy</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{"'char' | 'word'"}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>char</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Splits the text into individual characters or words for the flip animation.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>axis</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{"'x' | 'y'"}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>x</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Controls the flip axis. X lifts like a card; Y turns like a door.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>angle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>90</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Starting rotation angle in degrees for each piece.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>hinge</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{"'bottom' | 'center' | 'top'"}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>bottom</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Sets the pivot point for pieces when using the X axis.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>perspective</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>600</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>3D perspective depth in pixels. Lower values create a stronger perspective effect.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>duration</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.7</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Animation duration in seconds for each piece to flip.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>stagger</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.05</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Delay in seconds between each piece's animation.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>delay</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Delay in seconds before the first piece flips.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>spring</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Adds a slight overshoot as each piece lands.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Trigger</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>trigger</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{"'view' | 'loop' | 'hover'"}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>view</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Controls when the animation plays: once when visible, repeatedly in a loop, or again on hover.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>holdTime</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>2</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Time in seconds the text stays visible before flipping away. Used with the loop trigger.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Animation</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables or disables the flip animation. When false, the text displays without flipping.</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default FlipTablePorps