"use client"

import EclipseSignup, { defaultEclipseAvatars, defaultEclipseUnits } from './EclipseSignup'

function EclipseSignupPreview() {
    return (
        <div>
            <EclipseSignup
                // Copy
                badge="Private beta opens soon"                 // Pill on top, empty to hide
                title="Something new"                           // First line of the headline
                titleMuted="is coming."                         // Second line, fades down
                description="Join the waitlist for early access, founder pricing and a say in what we build first."

                // Countdown
                showCountdown={true}                            // Rolling-digit countdown
                // launchDate="2027-03-01T09:00:00Z"            // Your launch time; without it the demo counts down from 26 days
                unitLabels={defaultEclipseUnits}                // ["Days", "Hours", "Minutes", "Seconds"]

                // Form
                placeholder="you@company.com"
                buttonLabel="Join waitlist"
                helperText="No spam. One email when we open."   // Under the form
                emptyError="Enter your email to join."          // When they submit an empty box
                invalidError="That email looks incomplete."     // When the email is not valid
                // onJoin={async (email) => { await fetch("/api/waitlist", { method: "POST", body: email }) }}   // Your handler; the success card shows after it resolves

                // Success card
                successTitle="You are on the list."
                successHint="Invite a friend to move up the list."
                shareLabel="Share ↗"                            // Link on the success card, empty to hide
                shareHref="#"

                // Social proof
                avatars={defaultEclipseAvatars}                 // [{ initials, from, to }]
                waitingCount={2847}                             // Counts up on load, +1 when someone joins
                countPrefix="Join"
                countSuffix="people already waiting"

                // Look & layout
                showDust={true}                                 // Slow floating dust behind everything
                contentScale={0.9}                              // Size of everything inside the eclipse (1 = full size, 0.9 = 90%)
                eclipseSize={690}                               // Diameter of the eclipse circle in px
                accentColor="#8b5cf6"                           // Corona, rim light, badge dot and focus glow
                scrollX={false}                                  // true: keeps its width and scrolls sideways on small screens · false: shrinks to fit
                width={1280}                                    // Width in px when scrollX is on
                height={760}                                    // Minimum height in px
                animateIn={true}                                // One-time blur-in entrance and count-up
                className=""                                    // Extra classes for the outer wrapper
            />
        </div>
    )
}

export default EclipseSignupPreview