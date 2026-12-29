import React from 'react';
import { PageHero, CtaBand } from '../../components/ui';
import SplitSection from '../../components/SplitSection';
import SectorsBand from '../../components/SectorsBand';
import CapabilityPicker from '../../components/consultancy/CapabilityPicker';
import ExampleProfiles from '../../components/consultancy/ExampleProfiles';

import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta('/consultancy', "Counter-UAS Consultancy", "Independent, vendor-neutral counter-UAS consultancy: risk assessments, strategy, policy, technology selection, integration oversight and incident response planning.");

export default function ConsultancyPage() {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">
            <main>
                <PageHero
                    title={<>Defence Architecture <span className="text-[#93C5FD]">& Oversight</span></>}
                    intro="Specialised counter-UAS consulting for high-risk environments. Uncompromising protection strategies for the real world."
                    action="Start Engagement"
                    image={{ src: '/images/2026/hero-consultancy.webp', alt: 'A consultant assessing the perimeter fence of an industrial site' }}
                    position="65% center"
                    variant="split"
                />

                {/* 3. FRAMEWORK - Refined Typography, Static Anchor */}
                <SplitSection
                    title="From Assessment to Integration"
                    imageSrc="/images/2026/home-consultancy.webp"
                    imageAlt="Coverage zones being drawn on an aerial site plan"
                    imagePosition="right"
                >
                    <div className="space-y-8 text-lg md:text-xl leading-[1.8] text-slate-800">
                        <p>
                            Our engagement model ensures recommendations are rooted in operational reality.
                            We move methodically from initial threat assessment through to strategic design and integration.
                        </p>
                        <p>
                            We operate as a strictly vendor-neutral entity. Technology selection is driven solely
                            by your specific threat profile, not market incentives.
                        </p>
                    </div>
                </SplitSection>

                <CapabilityPicker />

                <ExampleProfiles />

                <SectorsBand />

                <CtaBand title="Secure Specialist Consultancy" text="Engage directly with the Principal Consultant to discuss requirements." action="Start Contact" />
            </main>
        </div>
    );
}
