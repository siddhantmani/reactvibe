import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function LightBeams() {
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
                        <TableCell className={`${tableItems.className} font-[300]`}>children</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Your hero content. It is drawn above the beams and centered in the section.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'"#ffffff"'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Color of the beams and the dust they light up. Accepts any CSS color. In light mode it is drawn a little darker so it reads on a pale page.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>theme</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'"auto"'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            "auto" follows the .dark class on the html element, like the rest of your Tailwind dark mode. Use "light" or "dark" to force one.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Beams
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>speed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            How fast the beams sway and the dust drifts. 1 is normal, 0.5 is half speed, 2 is double.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>intensity</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Brightness of the beams and the dust. 0.2 is faint, 2 is strong.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>spread</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            How wide the beams fan out from the top. 0.4 is a narrow spotlight, 1.6 covers the whole width.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>softness</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.6</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            How soft the rays are. 0 gives crisp, defined rays and 1 gives wide, misty light.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>wind</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            How much the rays sway and bend, like light through moving air. 0 keeps them still and 2 makes them gusty. The dust drifts with it.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Source
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showSource</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows the bright bar of light along the top edge that the beams come from.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>sourceWidth</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            How far the bar reaches from the center, as a share of the width. 0.05 is a small lamp and 0.5 spans the full width.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>sourceIntensity</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Brightness of the bar, from 0 to 2.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>sourceThickness</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Thickness of the bar's glow. 0.5 is a thin line and 2 is a thick band.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Dust
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showDust</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Shows specks floating through the light. They glow when they drift into a beam.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>dustCount</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>2400</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            How many specks float in the section.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Pointer
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>interactive</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Turns on the cursor. Moving it pushes the dust like real specks in the air; a tap blows the dust outward and sends a ripple of light through the rays.
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>interactionRadius</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>180</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Size of the area around the cursor that it disturbs, in px.
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>interactionStrength</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            How strongly the cursor and taps push the dust and the rays, from 0.2 (gentle) to 3 (strong).
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Finish
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showGrain</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Adds a fine film grain over the whole section.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showVeil</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Adds a soft shade behind the center so your text stays readable over the brightest light.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>backgroundColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Page color behind the beams. When left out it is #fafafa in light mode and #050506 in dark mode.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${comment.className} font-[400]`}>
                            #Layout
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>minHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>640</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Minimum height of the section in px or any CSS length. The section still grows to fit its content.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>height</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Fixed height, e.g. 760 or "100dvh".
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>quality</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1.5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Highest pixel ratio the canvas draws at. Lower it to save GPU work on large screens.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>paused</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Freezes the beams and dust on the current frame.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animateIn</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Plays a one-time blur-in entrance when the section mounts.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>className</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'""'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Extra classes for the section.
                        </TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>contentClassName</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'""'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>
                            Extra classes for the wrapper around your content.
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default LightBeams