"use client"

import Typewriter, { defaultWords } from './Typewriter'

function TypewriterPreview() {
    return (
        <div className='flex justify-center items-center h-full'>
            <Typewriter
                before="Built for"                      // Text before the typed word
                words={defaultWords}                    // Words typed one after another
                after={undefined}                       // Optional text after the typed word
                as="h1"                                 // Element to render: "h1", "h2", "p", "span"…
                className="text-7xl font-bold tracking-tight"   // Classes for size, weight and colour
                wordColor="#10b981"                     // Colour of the typed word, "" = same as the text

                // Timing
                typeSpeed={70}                          // Milliseconds per character while typing
                deleteSpeed={40}                        // Milliseconds per character while deleting
                holdTime={1.4}                          // Seconds a finished word stays
                pauseTime={0.3}                         // Seconds of empty space before the next word
                loop={true}                             // false stops on the last word
                startOnView={true}                      // Wait until it scrolls into view

                // Cursor
                cursor="bar"                            // "bar", "block", "underscore" or "none"
                cursorColor=""                          // "" = same as the typed word

                animate={true}                          // false shows the first word with no typing
            />
        </div>
    )
}

export default TypewriterPreview