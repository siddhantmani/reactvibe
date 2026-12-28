import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function TablePorpsForGoalRingItems() {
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
                        <TableCell className={`${tableItems.className} font-[300]`}>"Q4 signup goal"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Title shown in the card header.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>icon</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Optional icon shown before the title.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>target</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>10000</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The goal to reach.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>sources</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultSources</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The breakdown, each with an id, label, value and optional color. Their total is the progress toward the target.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#4f46e5"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Ring color. Sources without their own color use it at decreasing strength.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Timeline
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>daysLeft</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>28</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Days remaining in the period.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>daysTotal</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>92</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Length of the whole period in days.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>status</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"auto"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Status badge: "auto" (worked out from the pace), "onTrack", "atRisk", "behind" or "done".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>statusLabels</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultStatusLabels</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Text for each status badge.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Number format
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>prefix</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Text before numbers, e.g. "$".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>suffix</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Text after numbers, e.g. "k".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>locale</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"en-US"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Locale used to format numbers, including thousands separators.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>unitPerDay</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"/ day"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Text after the daily pace in the footer.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Ring
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>ringSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>140</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Diameter of the ring in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>ringThickness</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>12</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Stroke width of the ring.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>segmented</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows one segment per source instead of a single arc.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>segmentGap</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>3</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Space between segments in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>roundedCaps</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Gives the segments rounded ends.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showPaceMarker</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows a tick on the ring where progress should be by today.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Content
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showLegend</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the breakdown list next to the ring.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showFooter</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the days left and the daily pace needed.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Card
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>width</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>400</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Maximum width of the card in px. It shrinks on small screens.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Plays the entrance, ring draw and count-up animations.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onSourceClick</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Called with (source) when a source in the legend is clicked.
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default TablePorpsForGoalRingItems