import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function LiveRegionsTableProps() {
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
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Copy</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>eyebrow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Edge network · 32 regions</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Small line displayed next to the Live pill. Pass an empty string to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>title</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>One hop from</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>First line of the headline.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>titleMuted</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>every user.</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Second, muted line of the headline.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>description</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Your app runs in every region at once. Each request takes the shortest path home, and you never pick a server again.</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Supporting text displayed below the headline.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>primaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>LinkAction | null</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultLivePrimaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Primary CTA. Accepts {'{ label, href }'} or null to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>secondaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>LinkAction | null</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultLiveSecondaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Secondary CTA. Accepts {'{ label, href }'} or null to hide.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Stats Row</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>stats</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Stat[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultLiveStats</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Stats displayed in the stats row. Each item accepts {'{ value, unit?, label }'}. The "ms" stat is also shown as p50 on the requests card.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>counterLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Requests today</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Label for the live counter that increases as arcs land. Pass an empty string to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>counterStart</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1284302</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Initial value for the live request counter.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Floating Cards</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showRequestsCard</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shows the top-right card that logs each request as it lands.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>requestsTitle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Live requests</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Title displayed on the requests card.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>requests</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Request[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultLiveRequests</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Requests randomly selected for the activity log. Each item accepts {'{ method, path }'}.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showRegionsCard</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shows the bottom-left regions card. Clicking a region makes the globe fly to it.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>regionsTitle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Regions</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Title displayed on the regions card.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>regionCodes</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultLiveRegionCodes</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>City codes from the cities prop to display in the regions list, such as FRA, IAD, HND and GRU.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Globe</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>cities</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>City[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultLiveCities</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Cities used for globe markers and travel arcs. Each city accepts {'{ code, name?, lat, lon }'}.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>#10b981</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Color used for arcs, markers, glow, active region and button shadow.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Layout</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>scrollX</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>When true, preserves the globe width and enables horizontal scrolling on small screens. When false, stacks to fit.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>width</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1280</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Globe width in pixels when scrollX is enabled.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>height</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>760</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Minimum height of the globe container in pixels.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Angle & Rotation</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>tilt</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>18</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Globe tilt in degrees, controlling how much the North Pole leans toward the viewer.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>startLongitude</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>20</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Longitude facing the viewer when the globe loads.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>autoRotate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables automatic globe rotation.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>rotationSpeed</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>7</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Automatic rotation speed in degrees per second.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>direction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>'left' | 'right'</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>right</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Direction in which the globe spins.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>draggable</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Allows users to rotate the globe by dragging or using the arrow keys when focused.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Arcs</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showArcs</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shows requests travelling between cities on the globe.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>arcInterval</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>900</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Average interval in milliseconds between new arcs.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>maxArcs</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>4</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Maximum number of arcs displayed in flight at once.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>arcHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Controls how high arcs lift above the globe. Set to 0 for flat arcs.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Details</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showLabels</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Displays latency labels where arcs land, such as FRA 14 ms.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showMarkers</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Displays a small ring around every city.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showGrid</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Displays faint latitude and longitude lines.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>dotSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1.25</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Radius of the land dots in pixels.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>glow</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>1</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Controls atmosphere strength. Set to 0 for none or 2 for strong glow.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Behaviour</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>theme</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>'auto' | 'light' | 'dark'</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>auto</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Automatically follows the .dark class or forces light or dark mode.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animateIn</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables the one-time blur-in entrance animation.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>paused</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Freezes globe rotation and arc animations.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onArrive</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>((city: City, latencyMs: number) =&gt; void) | undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Callback fired each time an arc lands. Receives the destination city and latency in milliseconds.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>className</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Additional CSS classes for the outer wrapper.</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default LiveRegionsTableProps