"use client"

import Search, { defaultLinks, defaultPages } from './Search'

function SearchPreview() {
    return (
        <Search
            code="404"                              // Used for screen readers ("Error 404: …")
            eyebrow="ERROR 404"                     // Small label above the title, empty to hide
            title="We couldn’t find that page"      // Main heading
            description="But it might be one of these. Search for what you were looking for, or pick a popular page."
            accentColor="#22d3ee"                   // Cursor, highlight dot, label and focus ring

            // Search
            pages={defaultPages}                    // Searchable pages: { title, path, keywords? }, the first few show when empty
            initialQuery={undefined}                // Leave undefined to start from the broken URL, or pass text
            useRealPath={false}                     // false on the docs page; true on your real 404 to search the broken URL
            maxResults={4}                          // How many results to show
            placeholder="Search the site"           // Placeholder text
            typingText="old-pricing"                // Typed into the empty box as a hint, "" to turn off
            suggestionsLabel="Did you mean"         // Heading above matching results
            popularLabel="Popular pages"            // Heading when nothing is typed
            emptyText="No pages match"              // Shown when nothing matches (popular pages show below)
            shortcut={true}                         // ⌘K / Ctrl K focuses the search
            onSelect={(page) => console.log('open', page.path)}
            onSearch={(query) => console.log('search', query)}   // Enter with no match, e.g. go to /search?q=

            // Actions
            primaryAction={{ label: "Back to home", href: "/" }}   // Filled button, null to hide
            secondaryAction={null}                  // Outline button, null to hide
            links={defaultLinks}                    // Small links at the bottom: { label, href?, onClick? }

            // Page
            showGrid={true}                         // Fading dot grid behind everything
            minHeight={600}                      // Minimum height; the page still grows to fit its content
            height={undefined}                      // Fixed height, e.g. 560 or "70vh"; content scales down to fit
            animate={true}                          // Blur-in entrance and the typing hint
            preview={false}                         // Compact version for cards and previews
        />
    )
}

export default SearchPreview