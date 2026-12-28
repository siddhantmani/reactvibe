"use client"

import ActivityFeed, { defaultIncoming, defaultItems } from './ActivityFeed'

function ActivityFeedPreview() {
    return (
        <div className="flex items-center justify-center p-10">
            <ActivityFeed
                title="Recent activity"             // Card title
                icon={undefined}                    // Optional icon before the title
                items={defaultItems}                // Items, newest first: { id, actor, action, target?, detail?, time, unread? }
                accentColor="#4f46e5"               // Unread dots, "new" badge and focus ring

                // Layout
                maxItems={4}                        // How many items to show
                avatarSize={30}                     // Avatar size in px
                showTimeline={true}                 // Line connecting the avatars
                showUnread={true}                   // Unread dots and the "2 new" badge

                // View all
                viewAllLabel="View all"             // Link text in the header
                viewAllHref={undefined}             // Link target, or use onViewAll
                onViewAll={() => console.log('view all')}   // Shown when this or viewAllHref is set
                emptyText="No activity yet"         // Shown when there are no items

                // Demo
                simulate={true}                     // Adds a new item from `incoming` every few seconds
                incoming={defaultIncoming}          // Items used by the simulation
                simulateInterval={4}                // Seconds between simulated items

                // Card
                width={400}                         // Max width of the card in px (shrinks on small screens)
                animate={true}                      // Entrance and new items sliding in
                onItemClick={(item) => console.log(item.actor.name, item.action)}
            />
        </div>
    )
}

export default ActivityFeedPreview