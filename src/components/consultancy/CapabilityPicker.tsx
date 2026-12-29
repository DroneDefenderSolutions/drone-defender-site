'use client';

import { useState } from 'react';
import ContactTrigger from '../ContactTrigger';
import { ButtonArrow, container, h2, redButton, sectionPad } from '../ui';

const capabilities = [
    {
        title: "Operational Risk Assessments",
        desc: "Evaluation of physical and digital security vectors to identify specific UAS vulnerabilities."
    },
    {
        title: "Counter UAS Strategy",
        desc: "Development of layered defence architectures integrating mitigation within legal frameworks."
    },
    {
        title: "Policy Support",
        desc: "Drafting of governance documentation, rules of engagement, and compliance frameworks."
    },
    {
        title: "Technology Selection",
        desc: "Independent, vendor-neutral advisory to identify the most appropriate sensor and effector mix."
    },
    {
        title: "Integration Oversight",
        desc: "Technical monitoring of vendor installation and calibration to ensure operational readiness."
    },
    {
        title: "Incident Response Planning",
        desc: "Creation of detailed SOPs for detection, verification, and response phases."
    }
];

/* Wide screens: pick a name on the left, read it large on the right. Phones and tablets: every one is open. */
export default function CapabilityPicker() {
    const [active, setActive] = useState(0);

    return (
        <section className={`bg-primary-navy text-white ${sectionPad}`}>
            <div className={container}>
                <h2 className={`${h2} mb-10 lg:mb-14`}>Detailed Capabilities</h2>
                <div className="grid gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-0">
                    <ul className="hidden lg:block">
                        {capabilities.map((cap, i) => (
                            <li key={cap.title}>
                                <button
                                    type="button"
                                    aria-pressed={active === i}
                                    onMouseEnter={() => setActive(i)}
                                    onFocus={() => setActive(i)}
                                    onClick={() => setActive(i)}
                                    className={`flex min-h-[76px] w-full items-center justify-between gap-4 px-6 text-left text-2xl font-bold leading-snug transition-colors duration-200 ${active === i ? 'bg-white text-primary-navy' : 'border-b border-white/30 hover:bg-white/10'}`}
                                >
                                    {cap.title}
                                    <ButtonArrow />
                                </button>
                            </li>
                        ))}
                    </ul>
                    <div className="hidden bg-[#1D4ED8] lg:flex lg:flex-col lg:justify-center lg:p-14" aria-live="polite">
                        <h3 className="mb-6 text-5xl font-extrabold leading-[1.05] tracking-tight">{capabilities[active].title}</h3>
                        <p className="mb-10 max-w-[36ch] text-2xl leading-relaxed">{capabilities[active].desc}</p>
                        <div>
                            <ContactTrigger data-source={capabilities[active].title} className={redButton}>
                                Discuss this <ButtonArrow />
                            </ContactTrigger>
                        </div>
                    </div>
                    <ul className="grid gap-3 sm:grid-cols-2 lg:hidden">
                        {capabilities.map((cap) => (
                            <li key={cap.title} className="bg-[#1D4ED8] p-6">
                                <h3 className="mb-3 text-2xl font-extrabold leading-snug">{cap.title}</h3>
                                <p className="text-lg leading-relaxed">{cap.desc}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
