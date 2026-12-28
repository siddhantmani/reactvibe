"use client"

import GradientFlow, { defaultColors } from './GradientFlow'

function GradientFlowPreview() {
    return (
        <div className='flex justify-center items-center h-full text-center'>
            <GradientFlow
                text="Colors in motion"                 // The text
                as="h1"                                 // Element to render: "h1", "h2", "p", "span"…
                className="text-7xl font-bold tracking-tight"   // Classes for size and weight (colour comes from the gradient)

                // Gradient
                colors={defaultColors}                  // Colours that flow through the text, any number (2+)
                darkColors={[]}                         // Optional separate colours for dark mode, [] = same as colors
                angle={90}                              // Direction of the colour bands in degrees (90 = left to right)
                spread={3}                              // 1.5 = tight bands, 4 = long, soft blends

                // Motion
                duration={6}                            // Seconds for one full loop of colours
                direction="left"                        // Which way the colours flow: "left" or "right"
                trigger="loop"                          // "loop" (always flowing) or "hover" (flows while hovered)

                animate={true}                          // false shows the gradient still
            />
        </div>
    )
}

export default GradientFlowPreview