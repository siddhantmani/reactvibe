"use client"

import { useState } from 'react'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';
import { Code, Eye } from 'lucide-react';
import InsightRecommendationCardPreview from './InsightRecommendationCardPreview';
import InsightRecommendationCardPreviewSourceCode from './InsightRecommendationCardPreviewSourceCode';
import SpotlightBackground from '@/components/SpotlightBackground';
import RelatedBlocks from '@/components/RelatedBlocks';
import { widgetBlocks } from '@/lib/dashboardUi/widget';
import RefrashContent from '@/components/Docs/RefrashContent';
import DeviceToggleGroup from '@/components/DeviceToggleGroup';
import ResizablePreview from '@/components/ResizablePreview';
import Separator from '@/components/Docs/Separator';

function InsightRecommendationCardItemsPreview() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [previewWidth, setPreviewWidth] = useState(1440);
    return (
        <div className='relative'>
            <TabGroup selectedIndex={selectedIndex} onChange={setSelectedIndex}>
                <div className="z-0 inset-0 flex justify-between">
                    <TabList className="h-10 flex justify-between p-1 w-full gap-1">
                        <div className='flex items-center gap-2 max-w-[130px] hidden md:block md:flex-row md:flex'>

                            <Tab className="h-full gap-2 flex items-center px-2 py-[5px] cursor-pointer w-full text-sm border rounded-md outline-none">
                                <Eye className="h-4 w-4" /> Showcase
                            </Tab>
                            <Tab className="h-full gap-2 flex items-center px-2 py-[5px] cursor-pointer w-full text-sm border rounded-md outline-none">
                                <Code className="h-4 w-4" /> Source
                            </Tab>
                        </div>
                        <div className='md:hidden flex items-center gap-2 max-w-[130px]'>

                            <Tab className="h-full gap-2 flex items-center px-2 py-[5px] cursor-pointer w-full text-sm border rounded-md outline-none">
                                <Eye className="h-4 w-4" />
                            </Tab>
                            <Tab className="h-full gap-2 flex items-center px-2 py-[5px] cursor-pointer w-full text-sm border rounded-md outline-none">
                                <Code className="h-4 w-4" />
                            </Tab>
                        </div>

                        <div className='flex items-center gap-2'>

                            <DeviceToggleGroup
                                activeWidth={previewWidth}
                                onWidthChange={setPreviewWidth}
                            />

                            <RefrashContent />
                        </div>
                    </TabList>
                </div>

                <TabPanels className="mt-2">
                    <TabPanel
                        static
                        hidden={selectedIndex !== 0}
                        className=" rounded-2xl relative h-100  bg-white dark:bg-[#0b0b0b]"
                    >

                        <SpotlightBackground className="rounded-2xl z-0" spotlightSize={180} />

                        <ResizablePreview
                            width={previewWidth}
                            onWidthChange={setPreviewWidth}
                            className="absolute inset-0 z-10"
                        >
                            <InsightRecommendationCardPreview />
                        </ResizablePreview>
                    </TabPanel>
                    <TabPanel static hidden={selectedIndex !== 1}>
                        <InsightRecommendationCardPreviewSourceCode />
                    </TabPanel>
                </TabPanels>
            </TabGroup>
            <div className='py-5'>
                <Separator
                    direction='horizontal'
                    className='bg-black/15 dark:bg-white/15 w-full'
                />
            </div>
            <div className=" mx-auto pb-24">
                <RelatedBlocks
                    currentSlug="insight-recommendation-card"
                    blocks={widgetBlocks}
                    basePath="/docs/dashboard-ui/widget"
                    title="Explore more Widget blocks"
                />
            </div>
        </div>
    )
}

export default InsightRecommendationCardItemsPreview