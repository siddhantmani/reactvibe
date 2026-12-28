
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function TablePorpsForActivityHeatmapItems() {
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
                        <TableCell className={`${tableItems.className} font-[300]`}>"Contributions"</TableCell>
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
                        <TableCell className={`${tableItems.className} font-[300]`}>data</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultData</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Daily activity data containing date in "YYYY-MM-DD" format and count. Missing dates are treated as zero activity.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>endDate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Last date displayed in the heatmap. Defaults to the latest date in the data.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>weeks</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>24</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Number of week columns displayed in the heatmap.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>weekStart</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"sunday"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            First day of the week: "sunday" or "monday".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#16a34a"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Outline color of the currently hovered heatmap cell.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>scale</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultScale</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Activity color levels containing min, color, optional darkColor and label. A day receives the color of the highest matching minimum count.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Labels
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>unit</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"contributions"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Plural activity label displayed in the tooltip.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>unitSingular</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"contribution"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Singular activity label displayed in the tooltip when the count is one.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>rangeLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Custom text displayed after the total activity count. Defaults to "in the last 6 months".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>locale</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"en-US"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Locale used for month names and number formatting.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Cells
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cellSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>12</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Width and height of each heatmap cell in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cellGap</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>3</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Spacing between heatmap cells in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cellRadius</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>3</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Corner radius of each heatmap cell in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Content
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showMonthLabels</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows month names above the heatmap grid.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showDayLabels</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows weekday labels such as Mon, Wed and Fri on the left side of the grid.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showLegend</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the activity intensity legend using colors from the scale. Hovering a level highlights matching days.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showStreak</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the longest and current activity streaks.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showTooltip</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the activity count and date when hovering over a heatmap cell.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Card
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>width</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>440</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Maximum width of the card in px. The grid scrolls horizontally if it does not fit.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Enables the entrance animation and heatmap cells popping in as a wave.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onDayClick</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Called with (day) when a heatmap cell is clicked.
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default TablePorpsForActivityHeatmapItems
