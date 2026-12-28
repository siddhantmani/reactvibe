"use client"

import TodaySchedule, { defaultEvents } from './TodaySchedule'

function TodaySchedulePreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <TodaySchedule
                title="Today"                       // Card title
                dateLabel={undefined}               // Leave undefined to show today's date, or pass text like "Thu, Nov 12"
                icon={undefined}                    // Optional icon before the title
                events={defaultEvents}              // Events: { id, title, start, end, location?, link?, color? }, times as "HH:MM"
                now="10:35"                         // Freezes the clock for the preview, leave undefined for the live time
                accentColor="#4f46e5"               // Event and Join color
                nowColor="#dc2626"                  // Color of the "now" line

                // Timeline
                startHour={undefined}               // First hour shown, defaults to the earliest event
                endHour={undefined}                 // Last hour shown, defaults to the latest event
                hourHeight={45}                     // Height of one hour in px
                timeFormat="24h"                    // "24h" (13:00) or "12h" (1 PM)

                // Content
                showNowLine={true}                  // Red line at the current time
                showNextUp={true}                   // "Next: … in 25 min" bar at the bottom
                dimPast={true}                      // Fades events that already ended
                joinLabel="Join"                    // Text of the join link
                emptyText="No events today"         // Shown when there are no events

                // Card
                width={360}                         // Max width of the card in px (shrinks on small screens)
                animate={true}                      // Entrance and events sliding in
                onEventClick={(event) => console.log(event.title)}
                onJoin={(event) => console.log('join', event.title)}
            />
        </div>
    )
}

export default TodaySchedulePreview