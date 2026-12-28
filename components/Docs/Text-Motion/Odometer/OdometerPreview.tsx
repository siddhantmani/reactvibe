"use client"

import Odometer from './Odometer'

function OdometerPreview() {
    return (
        <div className='flex justify-center items-center h-full text-center'>
            <Odometer
                value={12480}                           // The number to roll to (change it later and the digits roll again)
                locale="en-US"                          // Formatting: "en-US" → 12,480 · "en-IN" → 12,480 / 1,24,800 · "de-DE" → 12.480
                decimals={0}                            // Digits after the decimal point
                prefix={undefined}                      // Before the number, e.g. "$"
                suffix="+"                              // After the number, e.g. "+" or "%"
                affixColor="#a78bfa"                    // Colour of the prefix and suffix, "" = same as the number
                label="developers building with it"     // Small line under the number, "" to hide
                as="div"                                // Element for the number: "div", "h2", "span"…
                className="text-7xl font-bold tracking-tight"   // Classes for the number
                labelClassName="text-lg text-neutral-500 dark:text-neutral-400"   // Classes for the label

                // Motion
                duration={1.6}                          // Seconds for a digit to roll
                stagger={0.08}                          // Seconds between neighbouring digits
                direction="up"                          // Which way the digits roll: "up" or "down"
                startOnView={true}                      // Roll up from zero when it scrolls into view

                animate={true}                          // false shows the number with no rolling
            />
        </div>
    )
}

export default OdometerPreview