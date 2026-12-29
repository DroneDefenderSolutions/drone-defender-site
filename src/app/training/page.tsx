import React from 'react';
import { PageHero, CtaBand, container, h2, lead, sectionPad } from '../../components/ui';
import SplitSection from '../../components/SplitSection';
import SectorsBand from '../../components/SectorsBand';

import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta('/training', "Counter-UAS Training", "Counter-drone training for police, correctional staff, critical infrastructure, aviation and private security teams: operator, on-site, table top and executive modules.");

export default function TrainingPage() {
    return (
        <div className="min-h-screen bg-white font-sans text-[#0A0C0F]">
            <main>
                <PageHero
                    title={<>Operational Training <span className="text-red-500">& Readiness</span></>}
                    intro="Specialist instruction for operators, commanders and decision makers on the front lines of the counter UAS mission."
                    action="Request Training Schedule"
                    image={{ src: '/images/2026/hero-training.webp', alt: 'Trainees watching a drone while an instructor points to it' }}
                    position="75% center"
                />
                <section className={`bg-[#050910] text-white ${sectionPad}`}>
                    <div className={container}>
                        <h2 className={`${h2} mb-6`}>Who We Train</h2>
                        <p className={`${lead} mb-12`}>Professional cohorts operating within high-risk and regulated environments.</p>
                        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    title: "Corporate and Private Security",
                                    desc: "Protection teams securing high-value assets, corporate headquarters, and private estates against intrusive aerial surveillance."
                                },
                                {
                                    title: "Critical Infrastructure Security Teams",
                                    desc: "Personnel responsible for the protection of energy, water, and communications infrastructure against unauthorised drone incursions."
                                },
                                {
                                    title: "Correctional Staff",
                                    desc: "Security teams managing the detection and interdiction of contraband delivery via unmanned systems within institution perimeters."
                                },
                                {
                                    title: "Government and Specialist Roles",
                                    desc: "Personnel operating within sensitive departments requiring bespoke instruction on multi-domain threat assessment and mitigation."
                                },
                                {
                                    title: "Police Forces",
                                    desc: "Specialist units and front-line officers requiring operational awareness of aerial threats and legal response frameworks."
                                },
                                {
                                    title: "Aviation Security",
                                    desc: "Airport operators and airside security personnel tasked with maintaining airspace integrity and preventing runway incursions."
                                }
                            ].map((cohort) => (
                                <li key={cohort.title} className="bg-primary-navy p-8 transition-colors duration-200 hover:bg-red-700">
                                    <h3 className="mb-4 text-2xl font-extrabold uppercase leading-tight tracking-tight lg:text-3xl">{cohort.title}</h3>
                                    <p className="text-lg leading-relaxed">{cohort.desc}</p>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-8 text-base font-bold">Training is delivered only to appropriate organisations and individuals operating within lawful authority.</p>
                    </div>
                </section>

                {/* 3. PARTNERSHIP - Mimics "Framework" SplitSection */}
                <SplitSection
                    title="Strategic Training Partnership"
                    imageSrc="/images/2026/partnership.webp"
                    imageAlt="An instructor briefing a small class with an aerial view on screen"
                    imagePosition="right"
                >
                    <div className="space-y-8 text-lg md:text-xl leading-[1.8] text-slate-800">
                        <p>
                            We deliver our specialist curriculum in strategic partnership with BLD, ensuring all training meets the rigorous standards required by the legislation set and our clients needs.
                        </p>
                        <p>
                            This collaboration combines our subject matter expertise in drone defence with BLD&apos;s proven track record in delivering training for high-risk operations.
                        </p>
                    </div>
                </SplitSection>

                <section className={`bg-blue-800 text-white ${sectionPad}`}>
                    <div className={container}>
                        <h2 className={`${h2} mb-12`}>Core Modules</h2>
                        <ul className="grid gap-x-12 md:grid-cols-2">
                            {[
                                {
                                    title: "Operator Training",
                                    desc: "Technical instruction on detection systems, verification protocols and legal response measures."
                                },
                                {
                                    title: "On-Site Instruction",
                                    desc: "Practical training in your specific operating environment, building terrain familiarity."
                                },
                                {
                                    title: "Table Top Scenarios",
                                    desc: "Command-level exercises testing decision making under pressure without deployment costs."
                                },
                                {
                                    title: "Law Enforcement",
                                    desc: "Specialised modules on evidence handling, public safety and inter-agency coordination."
                                },
                                {
                                    title: "Executive Briefings",
                                    desc: "High-level strategic overviews of the threat landscape and organisational liability."
                                },
                                {
                                    title: "Estate Security",
                                    desc: "Discreet protection protocols for private residences and family office assets."
                                }
                            ].map((module) => (
                                <li key={module.title} className="border-t-4 border-white py-8">
                                    <h3 className="mb-3 text-3xl font-extrabold leading-tight tracking-tight">{module.title}</h3>
                                    <p className="max-w-[48ch] text-lg leading-relaxed">{module.desc}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <SectorsBand />

                <CtaBand title="Educate Your Team" text="Equip your personnel with the knowledge to detect, assess, and respond to the drone threat." action="Request Training Schedule" tone="bg-primary-navy" />
            </main>
        </div>
    );
}
