"use client"

import Shimmer from './Shimmer'

function ShimmerPreview() {
    return (
        <div className='flex justify-center items-center h-full text-center'>
            <Shimmer
                text="Shimmering headline"              // The text
                as="h1"                                 // Element to render: "h1", "h2", "p", "span"…
                className="text-7xl font-bold tracking-tight"   // Classes for size and weight (colours come from the props below)

                // Colours
                baseColor="#a1a1aa"                     // Resting text colour, light mode
                shineColor="#0a0a0a"                    // Band of light, light mode
                baseColorDark="#3f3f46"                 // Resting text colour, dark mode
                shineColorDark="#ffffff"                // Band of light, dark mode

                // Motion
                duration={5}                            // Seconds for one sweep
                pause={0.8}                             // Seconds between sweeps
                bandWidth={15}                          // Width of the light band, % of the text (5–40)
                angle={110}                             // Tilt of the band in degrees
                direction="right"                       // Which way the light travels: "right" or "left"
                trigger="loop"                          // "loop", "view" (once when seen) or "hover"

                animate={true}                          // false shows the text plainly in the shine colour
            />
        </div>
    )
}

export default ShimmerPreview