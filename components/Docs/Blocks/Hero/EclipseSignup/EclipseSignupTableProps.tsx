import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { comment, tableItems, tablePropsHeading, titleFont } from '@/lib/fonts'

function EclipseSignupTableProps() {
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
                    {/* Copy */}
                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Copy</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>badge</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Private beta opens soon"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Pill displayed above the headline. Empty to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>title</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Something new"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>First line of the headline.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>titleMuted</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"is coming."</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Second line of the headline, with a fade-down effect.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>description</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Join the waitlist for early access, founder pricing and a say in what we build first."</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Supporting text below the headline.</TableCell>
                    </TableRow>

                    {/* Countdown */}
                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Countdown</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>showCountdown</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Shows or hides the rolling-digit countdown.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>launchDate</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Launch date and time in ISO format. Without it, the demo counts down from 26 days.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>unitLabels</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string[]</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>defaultEclipseUnits</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Labels for the countdown units. Default: Days, Hours, Minutes, Seconds.</TableCell>
                    </TableRow>

                    {/* Form */}
                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Form</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>placeholder</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"you@company.com"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Placeholder text in the email input.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>buttonLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Join waitlist"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Text displayed on the submit button.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>helperText</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"No spam. One email when we open."</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Helper text displayed below the form.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>emptyError</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Enter your email to join."</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Error message shown when the email field is empty.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>invalidError</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"That email looks incomplete."</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Error message shown when the email is invalid.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>onJoin</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>{'((email: string) => Promise<void>) | undefined'}</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>undefined</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Async handler called with the submitted email. The success card appears after the handler resolves.</TableCell>
                    </TableRow>

                    {/* Success card */}
                    <TableRow>
                        <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Success Card</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>successTitle</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"You are on the list."</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Title displayed after successful signup.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>successHint</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Invite a friend to move up the list."</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Supporting message on the success card.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>shareLabel</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"Share ↗"</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>Label for the share link. Empty to hide.</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className={`${tableItems.className} font-[300]`}>shareHref</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                        <TableCell className={`${tableItems.className} font-[300]`}>"#"</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Destination URL for the share link.</TableCell>
                </TableRow>

                {/* Social proof */}
                <TableRow>
                    <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Social Proof</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>avatars</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>{'Array<{ initials: string; from: string; to: string }>'}</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>defaultEclipseAvatars</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Avatar initials and gradient colors used for social proof.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>waitingCount</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>2847</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Initial waitlist count. Counts up on load and increases by one when someone joins.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>countPrefix</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>"Join"</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Text displayed before the waiting count.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>countSuffix</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>"people already waiting"</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Text displayed after the waiting count.</TableCell>
                </TableRow>

                {/* Look & layout */}
                <TableRow>
                    <TableCell colSpan={4} className={`${comment.className} font-[400]`}>#Look & Layout</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>showDust</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Shows or hides the slow floating dust effect behind the content.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>contentScale</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>0.9</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Scales the content inside the eclipse. 1 is full size; 0.9 is 90%.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>eclipseSize</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>690</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Diameter of the eclipse circle in pixels.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>accentColor</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>"#8b5cf6"</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Color used for the corona, rim light, badge dot and focus glow.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>scrollX</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>false</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>When true, preserves the width and allows horizontal scrolling on small screens. When false, shrinks to fit.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>width</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>1280</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Width in pixels when scrollX is enabled.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>height</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>number</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>760</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Minimum height in pixels.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>animateIn</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>boolean</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>true</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Enables the one-time blur-in entrance animation and count-up effect.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className={`${tableItems.className} font-[300]`}>className</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>string</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>""</TableCell>
                    <TableCell className={`${tableItems.className} font-[300]`}>Additional CSS classes for the outer wrapper.</TableCell>
                </TableRow>
            </TableBody>
        </Table>
        </div >
    )
}

export default EclipseSignupTableProps