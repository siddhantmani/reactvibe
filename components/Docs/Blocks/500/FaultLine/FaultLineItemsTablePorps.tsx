import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function FaultLineItemsTablePorps() {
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
                        <TableCell className={`${tableItems.className} font-[300]`}>code</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"500"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>The big outlined number.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>eyebrow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"ERROR 500"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Small label above the title; empty to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>title</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Something broke on our end"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Main heading.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>description</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{"Our servers hit an unexpected error. We’ve been alerted and are already looking into it."}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Description below the heading.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#f87171"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Monitoring line, label and focus ring color.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Line</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>spike</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>[number, number][]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}><code>{'{ ... }'}</code></TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shape of the burst using [x, y] steps; negative y values move upward.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>lineSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>4.5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Seconds for the burst to cross once.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>lineWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>2</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Thickness of the line.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Glitch</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showGlitch</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enable number glitches every few seconds.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>glitchEvery</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>3.4</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Seconds between glitches.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>glitchColors</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>[string, string]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}><code>{'["#f43f5e", "#22d3ee"]'}</code></TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>The two colors the number splits into.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Error details</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>errorId</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"7f3a-92c1"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shown with a copy button; pass error.digest in Next.js, or an empty string to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>errorLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Incident ID"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Text displayed before the error ID.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showCopy</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Show copy button next to the error ID.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Actions</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onRetry</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'(() => void) | undefined'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Pass Next.js reset here; defaults to reloading the page.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>retryLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Try again"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Main button text.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>secondaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Action | null</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}><code>{'{ label: "Go home", href: "/" }'}</code></TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Outline button; null to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>links</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Link[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}><code>{'{ ... }'}</code></TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Small links at the bottom: label, href? and onClick?.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Page</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>minHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number | string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"100dvh"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Minimum height; the page still grows to fit its content.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>height</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number | string | undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Fixed height, e.g. 560 or "70vh"; content scales down to fit.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Blur-in entrance, moving line and glitch.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>preview</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Compact version for cards and previews.</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default FaultLineItemsTablePorps