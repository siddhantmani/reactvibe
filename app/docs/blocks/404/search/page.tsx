import SearchItems from '@/components/Docs/Blocks/404/Search/SearchItems'
import RenderOnRoute from '@/components/RenderOnRoute'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: "Not Found Page Template | React Vibe",
    description:
        "A React 404 page with a searchable command palette, popular page suggestions, and quick navigation to help visitors find missing content.",
}

function Search() {
    return (
        <div>
            <RenderOnRoute path="/docs/blocks/404/search" withTransition>
                <SearchItems />
            </RenderOnRoute>
        </div>
    )
}

export default Search