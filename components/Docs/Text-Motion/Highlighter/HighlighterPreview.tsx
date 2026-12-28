"use client"

import Highlighter, { defaultParts } from './Highlighter'

function HighlighterPreview() {
    return (
        <div className='flex justify-center items-center h-full text-center'>
            <Highlighter
                parts={defaultParts}                    // [{ text, type?, color? }]; type: "marker", "underline", "circle", "box" or "strike"
                as="h1"                                 // Element to render: "h1", "h2", "p", "span"…
                className="text-7xl font-bold tracking-tight"   // Classes for size, weight and colour

                color="#facc15"                         // Default colour for every highlight
                thickness={3}                           // Stroke width in px for underline, circle, box and strike
                markerOpacity={0.45}                    // Marker strength 0–1 (translucent stays readable in light and dark)
                duration={0.7}                          // Seconds to draw each highlight
                delay={0.3}                             // Seconds before the first highlight
                stagger={0.4}                           // Seconds between highlights
                trigger="view"                          // "view" (once when seen), "loop" (draw, hold, erase) or "hover"
                holdTime={2}                            // Seconds a highlight stays before erasing (loop only)

                animate={true}                          // false shows the highlights already drawn
            />
        </div>
    )
}

export default HighlighterPreview

// You can also highlight any word inside your own text:

// import { Highlight } from './Highlighter'
// <p>Ship <Highlight type="circle" color="#38bdf8">faster</Highlight> than ever.</p>
