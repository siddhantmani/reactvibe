import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function TablePorpsForMergeGraphItems() {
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
                        <TableCell className={`${tableItems.className} font-[300]`}>main</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultMain</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The main line, passed as {'{ name, commits }'}. Each commit has an id, message, optional hash, and at (0–100 along the line).
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>branches</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultBranches</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The branches, each with an id, name and from, plus optional to, side, color, commits, mergeMessage and mergeHash. Lanes, merge commits and height are worked out automatically.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>deploy</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultDeploy</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            The card at the end of main, passed as {'{ title, subtitle? }'}. Pass null to hide it.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#10b981"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Color for the main line particles, merge commits and deploy card.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Layout
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>width</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1200</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Canvas width in px. The height grows with the number of lanes.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>laneGap</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>160</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Vertical space between main and each branch lane in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>curveWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>110</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Horizontal length of the fork and merge curves in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Lines
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>lineWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1.5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Stroke width of every line.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>lineStyle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"solid"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Line style: "solid", "dashed" or "dotted".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>mainLineColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Main line color. Leave empty to adapt to light and dark mode, or pass a hex value.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>branchLineOpacity</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.4</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Opacity of the branch lines. They use their branch's color.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Commits
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>nodeSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>12</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Size of a commit dot in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>mergeNodeSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>16</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Size of a merge commit dot in px.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>lightCommits</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Commits fill with color while a particle passes them.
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
                            Shows particles travelling along every line.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>4.2</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Seconds for a particle to travel the longest line.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleCount</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>2</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Number of particles on the main line at once.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>branchParticleCount</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Number of particles on each branch at once.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleStagger</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.6</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Delay between branches in seconds.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleLength</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>16</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Length of each particle.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>particleWeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>3</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Thickness of each particle.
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
                        <TableCell className={`${tableItems.className} font-[300]`}>uniformVelocity</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Keeps the same speed on every line, so longer lines take longer.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Labels
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showLabels</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the commit messages.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showHashes</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the commit hashes under the messages.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showBranchTags</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the branch name pills.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Behaviour
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>highlightOnHover</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Hovering a branch tag or commit dims the other branches.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animateIn</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Plays a one-time entrance: the lines draw in, the commits pop in and the deploy card slides in.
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
                        <TableCell className={`${tableItems.className} font-[300]`}>onCommitClick</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Called with (commit, branchId) when a commit is clicked.
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default TablePorpsForMergeGraphItems