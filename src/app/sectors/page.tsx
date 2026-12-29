import React from 'react';
import { PageHero, CtaBand, container, h2, sectionPad } from '../../components/ui';
import SplitSection from '../../components/SplitSection';

import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta('/sectors', "Sectors We Serve", "Counter-drone advice for critical infrastructure, correctional facilities, police, private estates, airports and FBOs, and corporate security.");

export default function SectorsPage() {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">
            <main>
                <PageHero
                    title="Sectors We Serve"
                    intro="Advisory support for high-risk environments facing aerial threats."
                    action="Discuss Your Sector"
                    image={{ src: '/images/2026/hero-sectors.webp', alt: 'A drone near a coastal substation and port' }}
                    position="40% 0%"
                    top
                />

                <section className={`bg-white ${sectionPad}`}>
                    <div className={container}>
                        <h2 className={`${h2} mb-12 text-primary-navy`}>Specialised Environments</h2>
                        <ul className="border-t-4 border-primary-navy">
                            {[
                                {
                                    title: "Critical Infrastructure",
                                    id: "cni",
                                    desc: "Power stations, water treatment, and communications grids requiring always-on protection from disruption."
                                },
                                {
                                    title: "Correctional Facilities",
                                    id: "correctional",
                                    desc: "Institutions and detention centres facing the daily threat of contraband delivery by autonomous systems."
                                },
                                {
                                    title: "Law Enforcement",
                                    id: "police",
                                    desc: "Public safety teams managing airspace awareness at mass gatherings and critical events."
                                },
                                {
                                    title: "Private Estates",
                                    id: "estates",
                                    desc: "Family offices and high-net-worth residences requiring absolute privacy and discretion."
                                },
                                {
                                    title: "Aviation & FBOs",
                                    id: "aviation",
                                    desc: "Aviation facilities managing the complex risk of runway incursions and flight path safety."
                                },
                                {
                                    title: "Corporate Security",
                                    id: "corporate",
                                    desc: "Headquarters and data centres protecting intellectual property from surveillance and interruption."
                                }
                            ].map((sector) => (
                                <li key={sector.id} className="border-b-2 border-primary-navy/25">
                                    <a href={`#${sector.id}`} className="group grid gap-3 py-8 transition-colors duration-200 hover:bg-primary-navy md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10 md:px-4">
                                        <span className="flex gap-4 text-2xl font-bold leading-snug text-primary-navy group-hover:text-white">
                                            <span aria-hidden="true" className="mt-2 h-4 w-4 shrink-0 bg-blue-700 group-hover:bg-white" />
                                            {sector.title}
                                        </span>
                                        <span className="max-w-[60ch] text-lg leading-relaxed text-slate-800 group-hover:text-white">{sector.desc}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* S3: SECTOR DEEP DIVES */}

                {/* Critical Infrastructure */}
                <div id="cni" className="scroll-mt-24">
                    <SplitSection
                        title="Critical Infrastructure"
                        imageSrc="/images/2026/sector-cni.webp"
                        imageAlt="A drone approaching a water treatment works"
                        imagePosition="right"
                    >
                        <div className="space-y-6 text-lg leading-[1.8] text-slate-800">
                            <p>
                                For energy, water, and telecommunications providers, the drone threat is existential. A single payload delivering a kinetic impact or cyber-injection can disrupt services for millions.
                            </p>
                            <p>
                                We assess the physical and electromagnetic gaps in your facility, designing hardening measures that integrate with your existing security without disrupting operations.
                            </p>
                        </div>
                    </SplitSection>
                </div>

                {/* Correctional */}
                <div id="correctional" className="scroll-mt-24">
                    <SplitSection
                        title="Correctional Facilities"
                        imageSrc="/images/2026/sector-correctional.webp"
                        imageAlt="A drone carrying a package over an institution wall"
                        imagePosition="left"
                    >
                        <div className="space-y-6 text-lg leading-[1.8] text-slate-800">
                            <p>
                                Institutions face a unique, high-frequency challenge: the delivery of contraband (drugs, phones, weapons) over perimeter walls. Traditional fences are obsolete against airborne deliveries.
                            </p>
                            <p>
                                Our advice focuses on delivery path analysis and the development of detection grids to provide early warning of approach to allow for interdiction before the payload reaches intended drop zone be that a landing window, exercise area or anywhere else inside the wall.
                            </p>
                        </div>
                    </SplitSection>
                </div>

                {/* Law Enforcement */}
                <div id="police" className="scroll-mt-24">
                    <SplitSection
                        title="Police and Law Enforcement"
                        imageSrc="/images/2026/sector-police.webp"
                        imageAlt="Two police officers watching a drone above a public event"
                        imagePosition="right"
                    >
                        <div className="space-y-6 text-lg leading-[1.8] text-slate-800">
                            <p>
                                Managing airspace at mass gatherings requires rapid threat assessment and classification. Is it a hobbyist filming the crowd, or a hostile actor attempting to cause panic, an eventuality which would require immediate intervention?
                            </p>
                            <p>
                                We train command staff in logical decision-making that considers all relevant information, and operational staff to understand the nuances of identified threats and the appropriate responses for each situation. We provide instruction on gaining evidence from recovered equipment whilst adhering to legal frameworks and standards, ensuring that every intervention is proportionate, justified, lawful, and necessary.
                            </p>
                        </div>
                    </SplitSection>
                </div>

                {/* Private Estates */}
                <div id="estates" className="scroll-mt-24">
                    <SplitSection
                        title="Private Estates"
                        imageSrc="/images/2026/sector-estates.webp"
                        imageAlt="A drone hovering near a country house and its gardens"
                        imagePosition="left"
                    >
                        <div className="space-y-6 text-lg leading-[1.8] text-slate-800">
                            <p>
                                For family offices and high-net-worth individuals, the drone is a tool of intrusion. Paparazzi and hostile surveillance undermine the sanctity of the private residence.
                            </p>
                            <p>
                                We design discreet detection capabilities that operate silently, alerting security teams to unwanted observation without alerting the intruder or disturbing the residents.
                            </p>
                        </div>
                    </SplitSection>
                </div>

                {/* Aviation */}
                <div id="aviation" className="scroll-mt-24">
                    <SplitSection
                        title="Airports and FBOs"
                        imageSrc="/images/2026/sector-aviation.webp"
                        imageAlt="A drone near the control tower of a business airport"
                        imagePosition="right"
                    >
                        <div className="space-y-6 text-lg leading-[1.8] text-slate-800">
                            <p>
                                Runway incursions pose a catastrophic risk to flight safety. The cost of closure is measured in millions; the cost of collision is incalculable.
                            </p>
                            <p>
                                We assist aviation security teams in establishing protocols that integrate C-UAS data into the existing air traffic management picture, ensuring coordinated responses to airspace breaches.
                            </p>
                        </div>
                    </SplitSection>
                </div>

                {/* Corporate */}
                <div id="corporate" className="scroll-mt-24 pb-24">
                    <SplitSection
                        title="Corporate Security"
                        imageSrc="/images/2026/sector-corporate.webp"
                        imageAlt="A drone outside the windows of an office headquarters"
                        imagePosition="left"
                    >
                        <div className="space-y-6 text-lg leading-[1.8] text-slate-800">
                            <p>
                                Headquarters and data centres are targets for industrial espionage. Drones can land on roofs to intercept Wi-Fi signals or use high-zoom optics to read screens through windows.
                            </p>
                            <p>
                                We conduct ground level to roof-top vulnerability assessments and spectrum surveys to identify exposure to technical surveillance, recommending countermeasures.
                            </p>
                        </div>
                    </SplitSection>
                </div>

                <CtaBand title="Sector Specific Intelligence" text="Discuss the unique threat parameters of your industry with the Principal Consultant." action="Start Contact" />
            </main>
        </div>
    );
}
