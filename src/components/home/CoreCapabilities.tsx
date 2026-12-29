import { container, h2, sectionPad } from '../ui';

const capabilities = [
    { title: 'Assessment', desc: 'Evaluation of vulnerabilities across multiple environments.', detail: 'Site surveyed. Risks catalogued. Baseline established.' },
    { title: 'Strategy', desc: 'Designing layered defence architectures independent to manufacturers and aligned with governance.', detail: 'Protocols defined. Roles assigned. Command structures created.' },
    { title: 'Integration', desc: 'Third party monitoring of vendor installation and calibration.', detail: 'Sensors optimised. Blindspots eliminated. Systems unified.' },
    { title: 'Validation', desc: 'Active testing to validate security posture and response protocols.', detail: 'Penetration tested. Reactions timed. Gaps closed.' },
];

/* One blue per stage, bright to deep, so the order reads at a glance */
const shades = ['bg-[#1D4ED8]', 'bg-[#1E40A0]', 'bg-[#12345A]', 'bg-[#0A1F38]'];

/* The four stages happen in order, so they are numbered and joined by one line */
export default function CoreCapabilities() {
    return (
        <section className={`bg-[#F4F6F9] ${sectionPad}`}>
            <div className={container}>
                <h2 className={`${h2} mb-4 text-primary-navy`}>Core Capabilities</h2>
                <p className="mb-14 max-w-[60ch] text-xl leading-relaxed text-slate-800">
                    Each engagement follows this proven structure. No phases omitted. No shortcuts taken.
                </p>
                <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {capabilities.map((cap, i) => (
                        <li key={cap.title} className={`flex flex-col text-white ${shades[i]}`}>
                            <div className="flex flex-1 flex-col p-7">
                                <span aria-hidden="true" className="mb-6 flex h-16 w-16 items-center justify-center bg-white text-primary-navy text-3xl font-extrabold tabular-nums">{i + 1}</span>
                                <h3 className="mb-3 text-2xl font-bold xl:text-3xl">{cap.title}</h3>
                                <p className="mb-6 text-lg leading-relaxed text-slate-100">{cap.desc}</p>
                                <p className="mt-auto border-t border-white/40 pt-4 lg:min-h-[7.5rem] text-base font-semibold leading-relaxed text-white">{cap.detail}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
