import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function TablePorpsForCascadeItems() {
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
                        <TableCell className={`${tableItems.className} font-[300]`}>root</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultRoot</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The top node, passed as {'{ title, icon }'}.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cards</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultCards</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The cards below the root, each with an id, title, items and an optional accent. Add or remove cards and the connectors are generated automatically.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#15a374"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Color for the root tile, card headers, endpoints and the hover route. A card can override it with its own accent.
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Layout
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cardWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>248</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Width of each card in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cardGap</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>24</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Space between cards in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>connectorHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>96</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Vertical space between the root node and the cards in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Curves
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>curveType</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"elbow"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shape of the connectors: "elbow" (a rail with rounded corners) or "smooth" (a bezier S-curve).
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>curve</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.6</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            How curved the connectors are, from 0 (sharp corners) to 1 (fully rounded).
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>branchPoint</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Where the horizontal rail sits, from 0 (top) to 1 (bottom). Elbow only.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>curveWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1.25</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Stroke width of the connectors.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>curveColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Connector color. Leave empty to adapt to light and dark mode, or pass a hex value.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>curveStyle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"dashed"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Line style of the connectors: "solid", "dashed" or "dotted".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>dashLength</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Length of each dash. Dashed style only.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>dashGap</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Gap between dashes or dots.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>curveFlow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Makes the dashes or dots drift along the connectors.
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Particles
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showParticles</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows or hides the travelling particles.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#10b981"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Particle color. Leave empty to use the card or accent color.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>3.4</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Seconds for a particle to travel the longest connector.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleLength</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>14</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Length of each particle.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleWeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>2.5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Thickness of each particle.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleRadius</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1.25</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Corner radius of each particle.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleCount</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Number of particles travelling on each connector at once.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleStagger</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.3</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Delay between connectors in seconds, so particles don't fire together.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleDirection</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"down"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Direction particles travel: "down" (root to cards) or "up" (cards to root).
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleGlow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Adds a soft glow around each particle.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleTrail</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Adds a fading tail behind each particle.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>uniformVelocity</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Keeps the same speed on every connector, so longer connectors take longer.
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Behaviour
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showEndpoints</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows a dot on each card that pulses when a particle lands.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>highlightOnHover</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Hovering a card lights up its route and dims the other particles.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animateIn</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Plays a one-time entrance: the root fades in, connectors draw down and cards rise.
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
                            Called with (card, item) when an item is clicked.
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default TablePorpsForCascadeItems