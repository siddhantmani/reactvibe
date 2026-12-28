"use client"

import Lantern from './Lantern'

function LanternPreview() {
    return (
        <div className='flex justify-center items-center h-full text-center'>
            <Lantern
                text="Find what matters"                // The text
                as="h1"                                 // Element to render: "h1", "h2", "p", "span"…
                className="text-7xl font-bold tracking-tight"   // Classes for size and weight (colours come from the props below)

                // Colours
                dimColor="#e4e4e7"                      // Text in the dark, light mode
                litColor="#0a0a0a"                      // Text in the light, light mode
                dimColorDark="#1f1f23"                  // Text in the dark, dark mode
                litColorDark="#fafafa"                  // Text in the light, dark mode

                // Light
                mode="both"                             // "auto" (glides on its own), "cursor" (follows the pointer) or "both"
                radius={140}                            // Size of the light in px
                softness={0.6}                          // 0 = hard edge, 1 = very soft fade
                speed={5}                               // Seconds for one glide across and back (auto)
                follow={0.15}                           // How quickly the light catches the pointer: 0.05 lazy → 0.4 snappy

                animate={true}                          // false shows the text fully lit
            />
        </div>
    )
}

export default LanternPreview   