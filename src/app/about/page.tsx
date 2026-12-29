import React from 'react';
import { PageHero, Rows, CtaBand, container, h2, sectionPad } from '../../components/ui';

import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta('/about', "About Drone Defender", "Independent, vendor-neutral counter-UAS advisory led by Principal Consultant Mark Cameron CGCI, with many years in UK policing specialist operations.");

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">
            <main>
                <PageHero
                    title="About Drone Defender"
                    intro="Founded to bring real world operational discipline, evidence, and governance to counter UAS advisory work."
                    action="Start Consultation"
                    image={{ src: '/images/2026/hero-about.webp', alt: 'A consultant surveying a substation from high ground' }}
                    position="75% center"
                />

                <section className={`bg-white ${sectionPad}`}>
                    <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-20`}>
                        <h2 className={`${h2} text-primary-navy`}>Governance Led Advisory</h2>
                        <div className="max-w-[56ch] space-y-5 border-t-8 border-primary-navy pt-8 text-xl leading-relaxed text-slate-800">
                            <p>The counter-UAS market is crowded with vendor promises and unverified claims. Drone Defender exists to provide a counterbalance: independent, evidence-led scrutiny that prioritises the client&apos;s operational requirements.</p>
                            <p>We operate as a strictly vendor-neutral entity. We do not sell hardware. We do not take commissions. Our loyalty is to our clients and the integrity of their security architecture.</p>
                        </div>
                    </div>
                </section>

                <section aria-label="Principal Consultant" className={`bg-primary-navy text-white ${sectionPad}`}>
                    <div className={`${container} grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16`}>
                        <div>
                            <h2 className="mb-3 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">Mark Cameron <span className="whitespace-nowrap text-2xl font-bold text-[#93C5FD] sm:text-3xl">CGCI</span></h2>
                            <p className="mb-8 text-xl font-bold uppercase tracking-wider text-[#93C5FD]">Principal Consultant</p>
                            <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed">
                                <p>Mark has extensive operational knowledge and experience, having spent many years in UK policing in specialist operations, with over thirty years of operational service in high-threat and high-risk sensitive environments. His professional journey spans covert armed policing and technical operations, including site assessment, vulnerability mitigation, exploitation, and radio frequency locating, tracking and jamming.</p>
                                <p>The last part of his police career was as a Counter Drone Bronze Commander, Tactical Adviser and team leader, commanding teams responsible for safety and security. Mark has participated in several Red Team exercises and events for Interpol, and has first-hand experience of many C-UAS systems.</p>
                                <p>He holds professional qualifications in project management, and police qualifications in covert and technical policing including physical security, C-UAS, advanced driving, and multi-disciplined firearms operations and command deployments.</p>
                                <p className="font-bold">Every recommendation is rooted in successful operational delivery whilst being proportionate, necessary and therefore defensible.</p>
                            </div>
                        </div>
                        <div className="self-center bg-white p-8 text-primary-navy lg:p-10">
                            <h3 className="mb-6 text-2xl font-extrabold leading-snug">Teams commanded for</h3>
                            <ul>
                                {['Royal events', 'Critical infrastructure', 'Preventing contraband entering correctional establishments', 'Large scale sporting events', 'Political and technical summits'].map((duty) => (
                                    <li key={duty} className="flex gap-4 border-t-2 border-primary-navy/25 py-4 text-xl font-bold leading-snug">
                                        <span aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 bg-[#1D4ED8]" />
                                        {duty}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <section className={`bg-[#F4F6F9] ${sectionPad}`}>
                    <div className={container}>
                        <h2 className={`${h2} mb-12 text-primary-navy`}>Core Principles</h2>
                        <Rows items={[
                                {
                                    title: "Professional Independence",
                                    text: "Our advice is free from commercial relationships with manufacturers. We sell truth, not products."
                                },
                                {
                                    title: "Evidence Centred",
                                    text: "Every recommendation is documented, tested, and justifiable, ready for boardroom scrutiny or courtroom defence."
                                },
                                {
                                    title: "Confidentiality Default",
                                    text: "We assume every engagement is sensitive. Your data, vulnerabilities, and architecture never leave our secure perimeter."
                                }
                            ].map((p) => ({ title: p.title, desc: p.text }))} />
                    </div>
                </section>

                <section className={`bg-white ${sectionPad}`}>
                    <div className={container}>
                        <h2 className={`${h2} mb-12 text-primary-navy`}>Operating Approach</h2>
                        <ol className="grid gap-6 md:grid-cols-3">
                            {[
                                {
                                    step: "01",
                                    title: "Engagement",
                                    text: "Confidential briefing to establish threat, liabilities, and operational constraints."
                                },
                                {
                                    step: "02",
                                    title: "Assessment",
                                    text: "Rigorous physical on-site assessment to establish threat model, parameters, systems analysis, and current electromagnetic spectrum survey."
                                },
                                {
                                    step: "03",
                                    title: "Delivery",
                                    text: "Presentation of the strategic defence architecture suggestions all the way up to a step-by-step implementation."
                                }
                            ].map((op, i) => (
                                <li key={op.title} className={`p-8 text-white ${['bg-[#1D4ED8]', 'bg-[#1E40A0]', 'bg-[#12345A]'][i]}`}>
                                    <span aria-hidden="true" className="mb-6 flex h-16 w-16 items-center justify-center bg-white text-3xl font-extrabold text-primary-navy">{i + 1}</span>
                                    <h3 className="mb-3 text-2xl font-bold lg:text-3xl">{op.title}</h3>
                                    <p className="text-lg leading-relaxed">{op.text}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <CtaBand title="Partner with Proven Experience" text="Secure the services of a senior counter UAS consultant." action="Start Contact" />
            </main>
        </div>
    );
}
