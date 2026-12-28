"use client"

import Meld, { defaultWords } from './Meld'

function MeldPreview() {
    return (
        <div className='flex justify-center items-center h-full text-center'>
            <Meld
                words={defaultWords}                    // Words that melt into one another, in order
                as="h1"                                 // Element to render: "h1", "h2", "p", "span"…
                className="text-7xl font-bold tracking-tight"   // Classes for size, weight and colour
                colors={["", "#f472b6", "#38bdf8"]}     // One colour per word, used in turn; "" = text colour, [] = all text colour
                align="center"                          // Where shorter words sit: "left", "center" or "right"

                // Melt
                holdTime={1.6}                          // Seconds each word stays still
                meltTime={1}                            // Seconds for one word to melt into the next
                blur={10}                               // How soft the letters get mid-melt, in px
                gooey={true}                            // true = liquid melt, false = a soft blur crossfade
                loop={true}                             // false stops on the last word
                startOnView={true}                      // Wait until it scrolls into view

                animate={true}                          // false shows the first word still
            />
        </div>
    )
}

export default MeldPreview