
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function TablePorpsForConversionFunnelItems() {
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
                        <TableCell className={`${tableItems.className} font-[300]`}>title</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Signup funnel"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Title shown in the card header.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>icon</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Optional icon displayed before the title.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>stages</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultStages</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Funnel stages containing id, label, value and optional color. Used when periods are not provided.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>periods</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultPeriods</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Optional period tabs containing an id and stages array. Add a period to display a new tab. Leave undefined to show a single period.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultPeriod</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"30d"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Id of the period tab selected on load.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>periodLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Last 30 days"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Badge text displayed in the header when there are no period tabs.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#ea580c"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Default color for funnel bars without a custom color, applied at decreasing strength.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Bars
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>variant</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"bars"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Layout of the stages: "bars" (left-aligned) or "funnel" (centered funnel shape).
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>barHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>22</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Thickness of each funnel bar in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>barRadius</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>6</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Corner radius of each funnel bar in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>minBarWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>4</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Minimum bar width in percentage, keeping smaller funnel stages visible.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Numbers
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>locale</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"en-US"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Locale used to format stage values, including thousands separators.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>prefix</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Text displayed before stage values, e.g. "$".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>suffix</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Text displayed after stage values, e.g. "%".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Content
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showDropOff</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the percentage drop-off between stages and dropped-off count on hover.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>highlightBiggestDrop</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Highlights the stage with the largest drop-off in the funnel.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>biggestDropLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Biggest drop"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Text displayed in the biggest drop-off indicator.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showFooter</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the overall conversion percentage at the bottom of the card.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>footerLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Overall conversion"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Label displayed alongside the overall conversion percentage.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Card
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>width</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>420</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Maximum width of the card in px. It shrinks on small screens.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Enables the entrance, bar growth and count-up animations.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onStageClick</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Called with (stage, index) when a funnel stage is clicked.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onPeriodChange</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Called with (period) when a period tab is selected.
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default TablePorpsForConversionFunnelItems
