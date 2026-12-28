import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function TablePorpsForRelayItems() {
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
                        <TableCell className={`${tableItems.className} font-[300]`}>inputs</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultInputs</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The pills on the left, each with an id, label and icon. Add or remove inputs and the curves are generated automatically.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>outputs</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultOutputs</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The cards on the right, each with an id, value and label. Add or remove outputs and the curves are generated automatically.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>hub</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultHub</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The center node, passed as {'{ icon, badge, badgeIcon }'}.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>statusMessages</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultStatusMessages</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Lines that cycle under the hub. Pass an empty array to hide them.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>statusInterval</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>2.4</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Seconds each status line stays on screen.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#ef4444"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Color for the hub, its ring and glow, and the default particle and hover color.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Layout
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>leftCurveLength</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>220</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Horizontal length of the left curves, from the pill column to the hub. Split equally between bend and straight.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>leftCurveBend</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>150</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Width of the left bend, where the curves change height. Overrides its half of leftCurveLength.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>leftCurveStraight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>50</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Length of the shared straight line into the hub. Overrides its half of leftCurveLength.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>rightCurveLength</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>220</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Horizontal length of the right curves, from the hub to the cards. Split equally between bend and straight.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>rightCurveBend</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>200</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Width of the right bend, where the curves change height. Overrides its half of rightCurveLength.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>rightCurveStraight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>10</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Length of the shared straight line out of the hub. Overrides its half of rightCurveLength.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>inputWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>240</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Max width of the left pill column in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>inputHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>44</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Height of each left pill in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>inputGap</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>12</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Space between left pills in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>outputWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>220</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Width of each right card in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>outputHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>112</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Height of each right card in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>outputGap</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>16</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Space between right cards in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>hubSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>112</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Size of the center node in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>hubGap</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>10</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Gap between the curves and the hub ring in px.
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
                            Shape of the curves: "elbow" (a rail with rounded corners) or "smooth" (a bezier S-curve).
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>curve</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.7</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            How curved the bends are, from 0 (sharp corners) to 1 (fully rounded).
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>curveWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1.25</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Stroke width of the curves.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>curveColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Curve color. Leave empty to adapt to light and dark mode, or pass a hex value.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>curveStyle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"dashed"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Line style of the curves: "solid", "dashed" or "dotted".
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
                            Makes the dashes or dots drift along the curves.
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
                        <TableCell className={`${tableItems.className} font-[300]`}>inputParticleColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#ef4444"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Color of the left side particles and dots. Leave empty to use the accent color.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>outputParticleColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#10b981"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Color of the right side particles and dots. Leave empty to use the accent color.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>2.6</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Seconds for a particle to travel the longest curve.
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
                            Number of particles travelling on each curve at once.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleStagger</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.25</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Delay between curves in seconds, so particles don't fire together.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleDirection</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"forward"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Direction particles travel: "forward" (inputs to hub to outputs) or "reverse". The second side starts when the first particle reaches the hub.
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
                            Keeps the same speed on every curve, so longer curves take longer.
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
                            Shows dots where the curves meet the items and the hub.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>highlightOnHover</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Hovering an item draws its curve solid. Hovering the hub draws them all.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>hubPulse</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Adds a ripple that keeps expanding from the hub.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>countUp</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Makes the numbers on the right count up on load.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animateIn</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Plays a one-time entrance: the hub appears, curves spread outward and items slide in.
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
                        <TableCell className={`${tableItems.className} font-[300]`}>onInputClick</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Called with (input) when a left pill is clicked.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onOutputClick</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Called with (output) when a right card is clicked.
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default TablePorpsForRelayItems