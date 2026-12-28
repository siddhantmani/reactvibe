import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function DriftItemsTablePorps() {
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
                        <TableCell className={`${tableItems.className} font-[300]`}>code</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"404"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Error code or number displayed inside the eclipse.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>eyebrow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"ERROR 404"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Small label displayed above the title. Pass an empty string to hide it.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>title</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"This page drifted out of orbit"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Main heading displayed on the page.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>description</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{"It may have moved, been renamed, or never existed. Let’s get you back on course."}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Supporting message displayed below the title.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#f4b860"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Color used for the eclipse rim light, glow, dust, and horizon.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Actions</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>primaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Action | null</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}><code>{'{ label: "Back to home", href: "/" }'}</code></TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Filled action button. Set to null to hide it.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>secondaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Action | null</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}><code>{'{ label: "Browse docs", href: "/docs" }'}</code></TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Outline action button. Set to null to hide it.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>links</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Link[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultLinks</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Small links displayed at the bottom. Each link can include label, href, and onClick.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Eclipse</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>eclipseSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>244</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Diameter of the eclipse in pixels. It shrinks on smaller screens.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>rimSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>14</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Time in seconds for the rim light to complete one rotation around the eclipse.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showGlow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shows or hides the soft breathing glow behind the eclipse.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showHorizon</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shows or hides the glowing horizon line underneath the eclipse.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>dust</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>DustParticle[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultDust</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Dust particles. Each item includes x, bottom, size, duration, and delay. Pass an empty array to hide them.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Page</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showGrid</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shows or hides the fading dot grid behind the page content.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>minHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"60dvh"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Minimum height of the page section. The page can still grow to fit its content.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>height</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number | string | undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Sets a fixed height, such as 520 or "70vh". Overrides minHeight when provided.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables blur-in entrance, rim, glow, and dust animations.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>preview</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables the compact version for cards and previews.</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default DriftItemsTablePorps