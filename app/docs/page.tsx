import BrowseByCategory from '@/components/OnlyDocs/BrowseByCategory'
import CTADocs from '@/components/OnlyDocs/CTADocs'
import DocsTagLine from '@/components/OnlyDocs/DocsTagLine'
import FindComponents from '@/components/OnlyDocs/FindComponents'
import HowItWorks from '@/components/OnlyDocs/HowItWorks'
import USPSteps from '@/components/OnlyDocs/USPSteps'
import WhatsInside from '@/components/OnlyDocs/WhatsInside'
import WhatsNewOnReactVibe from '@/components/OnlyDocs/WhatsNewOnReactVibe'
import React from 'react'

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