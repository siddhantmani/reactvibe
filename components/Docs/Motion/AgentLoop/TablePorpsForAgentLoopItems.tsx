import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function TablePorpsForAgentLoopItems() {
    return (
        <div className="wrap-anywhere text-wrap">
            <h1 className={`${titleFont.className} font-[700] text-3xl pb-2`}>Props</h1>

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
                        <TableCell className={`${tableItems.className} font-[300]`}>steps</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultSteps</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The steps around the loop, each with an id, label, and optional description and icon. Add or remove steps and they re-space evenly around the loop.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>core</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultCore</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The center of the loop, passed as {'{ title, icon }'}.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#f59e0b"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Color for the core, comet, active step and progress bar.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Layout
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>radius</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>230</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Radius of the loop in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cardWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>192</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Width of each step card in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cardHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>64</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Height of each step card in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cardRadius</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>14</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Corner radius of each step card.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Track
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>trackStyle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"dashed"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Line style of the track: "solid", "dashed" or "dotted".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>trackColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Track color. Leave empty to adapt to light and dark mode, or pass a hex value.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>trackWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Stroke width of the track.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Comet
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showComet</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the comet lapping the loop. The comet drives which step is active.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cometColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Comet color. Leave empty to use the accent color.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>loopSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>8</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Seconds for the comet to make one full loop.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cometLength</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>70</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Length of the comet tail in degrees.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cometWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1.5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Thickness of the comet tail.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cometDirection</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"clockwise"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Direction the comet travels: "clockwise" or "counterclockwise". Steps are visited in order either way.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cometHeadSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>8</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Size of the comet head in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cometGlow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Adds a glow around the comet head.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Steps
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>activeSpan</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.9</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            How long a step stays lit, as a share of its slice of the loop, from 0.1 to 1.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showProgress</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Fills a thin bar along the bottom of the active step.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>markCompleted</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows a check on steps finished in the current loop.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Core
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>coreSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>88</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Size of the center circle in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>coreGlow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Adds a soft glow behind the core.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showStatus</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the title and a status line like "loop 01 · search" under the core.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Behaviour
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>pauseOnHover</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Pauses the loop while a step is hovered and shows that step as active.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animateIn</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Plays a one-time entrance: the core pops in, the track grows and the steps fade in.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>responsive</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Scales the whole loop down to fit small screens.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>paused</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Freezes every animation.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onStepChange</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Called with (step, index) every time the active step changes.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onStepClick</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Called with (step, index) when a step is clicked.
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default TablePorpsForAgentLoopItems