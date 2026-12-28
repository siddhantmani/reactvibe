import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function TablePorpsForTeamCapacityItems() {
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
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Content</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>title</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Team capacity"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Title displayed in the card header.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>icon</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>ReactNode</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Optional icon displayed before the title.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>periodLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"This week"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Badge text displayed in the header. Pass an empty string to hide it.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>members</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>TeamMember[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultMembers</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Team members with id, name, role, booked hours, capacity, color, and avatar.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#4f46e5"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Bar color used when a member has remaining capacity.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Load Colors</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>warnAt</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.85</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Booked-capacity ratio at which the bar changes to the warning color.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>warnColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#f59e0b"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Bar color when a member is approaching full capacity.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>overColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#dc2626"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Striped bar color when a member exceeds capacity.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>overLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Over"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Tag displayed beside over-capacity members.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Layout</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>unit</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"h"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Unit displayed after booked and capacity values, such as "h", "pts", or "tasks".</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>sortBy</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"none" | "load" | "name"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"none"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Sorts members in the original order, by busiest first, or alphabetically by name.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>avatarSize</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>32</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Avatar size in pixels.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>barHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>6</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Thickness of the capacity bars in pixels.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Content Display</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showRole</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shows or hides each member's role beside their name.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showSummary</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shows or hides the team total and the number of members over capacity.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Card</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>width</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>400</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Maximum card width in pixels. The card shrinks on smaller screens.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>animate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables the entrance animation and capacity bars filling animation.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onMemberClick</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>(member: TeamMember) =&gt; void</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Callback invoked when a team member is clicked, receiving the selected member.</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default TablePorpsForTeamCapacityItems