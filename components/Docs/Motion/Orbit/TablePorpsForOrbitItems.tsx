import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function TablePorpsForOrbitItems() {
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
                        <TableCell className={`${tableItems.className} font-[300]`}>rings</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultRings</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The rings around the hub, each with an id and items, plus optional radius, speed, direction, startAngle, cometSpeed and showComet. Add a ring or an item and it's placed automatically.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>hubIcon</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultHubIcon</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Icon inside the center hub.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#8b5cf6"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Color for the hub, comets, glow and hover state.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Rings
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>innerRadius</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>150</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Radius of the first ring in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>ringGap</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>82</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Space between rings in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>ringStyle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"dashed"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Line style of the rings: "solid", "dashed" or "dotted".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>ringColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Ring color. Leave empty to adapt to light and dark mode, or pass a hex value.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>ringWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Stroke width of the rings.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>rotate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Makes the rings rotate. The icons stay upright.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>ringSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>40</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Seconds for the first ring to make one full rotation.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>ringSpeedStep</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.6</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            How much slower each outer ring turns. 0.6 gives 40s, 64s and 88s.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>alternateDirection</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Makes neighbouring rings turn in opposite directions.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Items
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>tileSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>44</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Size of each icon tile in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>tileRadius</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>12</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Corner radius of each tile.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Comets
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showComets</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows a glowing comet lapping each ring.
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
                        <TableCell className={`${tableItems.className} font-[300]`}>cometSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>6</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Seconds for the comet on the first ring to make one lap.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cometSpeedStep</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            How much slower each outer comet travels. 0.5 gives 6s, 9s and 12s.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cometLength</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>50</TableCell>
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
                            Direction the comets travel: "clockwise" or "counterclockwise".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cometHead</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows a bright dot at the front of each comet.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cometHeadSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>7</TableCell>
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
                        <TableCell className={`${tableItems.className} font-[300]`}>cometLightsItems</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Icons take the comet color while the comet head passes over them.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cometLayer</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"behind"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Where comets are drawn: "above" the icons, or "behind" so they slide under them.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Hub
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>hubSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>128</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Size of the hub in px, including its corner brackets.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>hubRadius</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>26</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Corner radius of the hub tile.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>hubGlow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Adds a soft glow behind the hub.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showBrackets</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows corner brackets around the hub.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Behaviour
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showLabels</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows an item's label when it's hovered.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>pauseOnHover</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Stops the rings while an item is hovered, so it's easy to click.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animateIn</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Plays a one-time entrance: the hub pops in and the rings expand one by one.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>responsive</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Scales the whole orbit down to fit small screens.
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
                        <TableCell className={`${tableItems.className} font-[300]`}>onItemClick</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Called with (item, ring) when an icon is clicked.
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default TablePorpsForOrbitItems