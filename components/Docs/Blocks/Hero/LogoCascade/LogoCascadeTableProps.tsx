import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function LogoCascadeTableProps() {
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
                    {/* Copy */}
                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Copy</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>rating</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'{ score: number; text: string; stars?: number } | null'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultCascadeRating</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Rating pill displayed at the top, with score, text and optional stars. Set to null to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>faces</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'[string, string][]'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultCascadeFaces</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Avatar gradient color pairs displayed inside the rating pill.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>title</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"The toolkit trusted by teams who"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Main headline, animated word by word with a blur-in effect.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>titleHighlight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"ship"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Final headline word, highlighted with a hand-drawn underline.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>description</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Join the product teams building faster, better-looking interfaces with React Vibe."</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Supporting text below the headline.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>primaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'{ label: string; href: string } | null'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultCascadePrimaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Primary call-to-action link. Set to null to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>secondaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'{ label: string; href: string } | null'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultCascadeSecondaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Secondary call-to-action link. Set to null to hide.</TableCell>
                    </TableRow>

                    {/* Logos */}
                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Logos</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>caption</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Powering 1,200+ product teams"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Text displayed above the logos. Empty to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>logos</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'Array<{ name: string; mark?: ReactNode; image?: string; className?: string }>'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultCascadeLogos</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Logo entries with a name and optional mark, image or custom class. Needs more logos than columns to enable swapping.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>columns</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>6</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Number of logo cells displayed in the row.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>swapInterval</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1500</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Time between logo swaps in milliseconds. One cell changes at a time.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>pauseOnHover</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Pauses logo swapping while the cursor is over the logo row.</TableCell>
                    </TableRow>

                    {/* Look & layout */}
                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Look & Layout</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showFrame</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shows or hides the faint guide lines along the sides.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#4f46e5"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Accent color used for the underline, top glow and focus rings.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>scrollX</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>When true, preserves the width and allows horizontal scrolling on small screens. When false, shrinks to fit.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>width</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1280</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Width in pixels when scrollX is enabled.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>height</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>760</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Minimum height in pixels.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animateIn</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables the one-time blur-in entrance animation.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>className</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Additional CSS classes for the outer wrapper.</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default LogoCascadeTableProps