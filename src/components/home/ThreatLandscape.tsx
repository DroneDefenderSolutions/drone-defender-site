import { container, h2, lead, sectionPad } from '../ui';
import DoctrinePillars from './DoctrinePillars';

export default function ThreatLandscape() {
    return (
        <>
            <section className={`bg-white ${sectionPad}`}>
                <div className={`${container} grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20`}>
                    <div>
                        <h2 className={`${h2} mb-6 text-primary-navy`}>The Threat Landscape</h2>
                        <p className={`${lead} text-xl text-slate-800`}>
                            The rapid proliferation of unmanned systems presents an asymmetric threat. Traditional physical security measures leave blind spots that modern platforms can exploit.
                        </p>
                    </div>
                    <ul className="space-y-3">
                        {['Rapid evolution of capability', 'Blind spots in physical security', 'Operational disruption potential', 'Legal and compliance pressures'].map((item) => (
                            <li key={item} className="flex items-stretch bg-primary-navy text-xl font-bold text-white sm:text-2xl">
                                <span aria-hidden="true" className="flex w-16 shrink-0 items-center justify-center bg-amber-400 text-[#050910]">
                                    <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current stroke-[2.25]"><path d="M12 3.5L22 20.5H2L12 3.5zM12 10v4.5M12 17.2v.3" /></svg>
                                </span>
                                <span className="px-5 py-5 leading-snug">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
            <DoctrinePillars />
        </>
    );
}
