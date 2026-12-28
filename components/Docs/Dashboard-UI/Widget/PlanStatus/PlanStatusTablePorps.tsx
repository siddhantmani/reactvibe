import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function PlanStatusTablePorps() {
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
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Header</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>title</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Plan</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Title displayed at the top of the card.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>icon</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>ReactNode | undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Optional icon displayed before the title.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>planName</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Pro</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Plan name used in the badge, banner, and default button text.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Trial & Usage</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>trialEndsAt</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string | null</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>null</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>ISO date used to calculate the live trial countdown. Set to null for a paid plan.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>trialDaysLeft</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>4</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Fixed number of trial days remaining, useful for previews that should not change over time.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>usage</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>UsageItem[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultUsage</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Usage rows containing id, label, used, limit, and optional compact properties.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>#4f46e5</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Accent color used for usage bars with remaining capacity and the trial countdown number.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Thresholds</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>warnAt</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>0.8</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Usage proportion at which a bar changes to the warning color.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>warnColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>#f59e0b</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Color used for nearly-full usage bars and urgent trial countdowns.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>fullColor</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>#dc2626</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Color used when a usage limit is reached or a trial has expired.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>urgentDays</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>3</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Number of remaining trial days at which the countdown becomes amber and pulses.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Text</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>trialText</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Keep your projects and seats by upgrading.</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Message displayed during the active trial.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>expiredTitle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Your trial has ended</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Title displayed when the trial expires.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>expiredText</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Upgrade to keep using everything in your workspace.</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Message displayed when the trial has expired.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>locale</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>en-US</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Locale used for date and number formatting.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Actions</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>primaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Action | null</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'{ label, onClick }'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Filled action button with a label and click handler. Set to null to hide it.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>secondaryAction</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>LinkAction | null</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'{ label, href }'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Outline action button with a label and destination URL. Set to null to hide it.</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Content</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showUsage</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shows or hides the usage bars section.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>barHeight</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>6</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Height of the usage bars in pixels.</TableCell>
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
                        <TableCell className={`${tableItems.className} font-[300]`}>Enables or disables the card entrance animation and usage bar filling animation.</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default PlanStatusTablePorps