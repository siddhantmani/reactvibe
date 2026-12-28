import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function SearchTablePorps() {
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
                        <TableCell className={`${tableItems.className} font-[300]`}>Error code used in the screen reader label, such as "Error 404: Page not found".</TableCell>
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
                        <TableCell className={`${tableItems.className} font-[300]`}>{"We couldn’t find that page"}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Main heading displayed on the page.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>description</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{"But it might be one of these. Search for what you were looking for, or pick a popular page."}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Supporting message displayed below the title.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#22d3ee"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Color used for the cursor, highlight dot, label, and focus ring.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Search</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>pages</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Page[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultPages</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Searchable pages. Each page includes a title, path, and optional keywords. The first few pages appear when the search is empty.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>initialQuery</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string | undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Initial search text. When undefined, the search starts with the broken URL.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>useRealPath</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>When enabled, uses the actual broken URL for the search. Set to true on your real 404 page.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>maxResults</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>4</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Maximum number of matching search results to display.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>placeholder</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Search the site"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Placeholder text displayed inside the search input.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>typingText</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"old-pricing"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Animated typing hint shown in the empty search input. Pass an empty string to disable it.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>suggestionsLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Did you mean"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Heading displayed above matching search results.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>popularLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Popular pages"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Heading displayed above popular pages when the search input is empty.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>emptyText</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"No pages match"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Message displayed when no pages match the search. Popular pages can still appear below it.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>shortcut</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables the keyboard shortcut (⌘K / Ctrl K) to focus the search input.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onSelect</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>(page: Page) =&gt; void</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Callback invoked when a search result is selected, receiving the selected page.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onSearch</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>(query: string) =&gt; void</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Callback invoked when Enter is pressed without a matching result, receiving the search query.</TableCell>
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
                        <TableCell className={`${tableItems.className} font-[300]`}>null</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Outline action button. Set to null to hide it.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>links</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Link[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultLinks</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Small links displayed at the bottom. Each link can include label, href, and onClick.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Page</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showGrid</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shows or hides the fading dot grid behind the page content.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>minHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>800</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Minimum height of the page section. The page can still grow to fit its content.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>height</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number | string | undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Sets a fixed height, such as 560 or "70vh". Content scales down to fit when a height is provided.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables the blur-in entrance animation and typing hint animation.</TableCell>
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

export default SearchTablePorps