import BrowseByCategory from '@/components/OnlyDocs/BrowseByCategory'
import CTADocs from '@/components/OnlyDocs/CTADocs'
import DocsTagLine from '@/components/OnlyDocs/DocsTagLine'
import FindComponents from '@/components/OnlyDocs/FindComponents'
import HowItWorks from '@/components/OnlyDocs/HowItWorks'
import USPSteps from '@/components/OnlyDocs/USPSteps'
import WhatsInside from '@/components/OnlyDocs/WhatsInside'
import WhatsNewOnReactVibe from '@/components/OnlyDocs/WhatsNewOnReactVibe'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: "React Vibe Docs: 140+ Free Animated React Components",
  description:
    "Get started with React Vibe, a free, open-source library of animated React components. Install Framer Motion, copy the code and paste it. No signup.",
  alternates: { canonical: "https://reactvibe.com/docs" },
};

function DocsPage() {
  return (
    <div className='px-2 max-w-3xl lg:max-w-xl xl:max-w-4xl 2xl:max-w-[90%] mx-auto space-y-25 pt-3'>
      <div>
        <DocsTagLine />
      </div>
      {/* <USPSteps /> */}
      <div>
        <FindComponents />
      </div>
      {/* <WhatsInside /> */}
      {/* <BrowseByCategory /> */}
      <div id='howitworks'>
        <HowItWorks />
      </div>
      <div>
        <WhatsNewOnReactVibe />
      </div>
      <div>
        <CTADocs />
      </div>
    </div>
  )
}

export default DocsPage