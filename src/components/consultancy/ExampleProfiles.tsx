import Image from 'next/image';
import Link from 'next/link';
import { ButtonArrow, container, h2, sectionPad } from '../ui';

const profiles = [
    { title: 'Critical Infrastructure', desc: 'Multi-layer C-UAS shield for a high-priority energy facility. Integrated radar, Radio Frequency detection.', image: '/images/2026/sector-cni.webp', href: '/sectors#cni' },
    { title: 'Correctional Facility', desc: 'Contraband delivery strategy to secure perimeters. Focus on automated delivery paths.', image: '/images/2026/sector-correctional.webp', href: '/sectors#correctional' },
    { title: 'Executive Estate', desc: 'Discreet early warning systems for a family home or office. Prioritising privacy with a low electronic profile.', image: '/images/2026/sector-estates.webp', href: '/sectors#estates' },
];

/* Picture cards; the whole card opens that sector */
export default function ExampleProfiles() {
    return (
        <section className={`bg-white ${sectionPad}`}>
            <div className={container}>
                <h2 className={`${h2} mb-12 text-primary-navy`}>Example Profiles</h2>
                <ul className="grid gap-6 md:grid-cols-3">
                    {profiles.map((profile) => (
                        <li key={profile.title}>
                            <Link href={profile.href} className="group flex h-full flex-col bg-primary-navy text-white">
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <Image src={profile.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none" />
                                </div>
                                <div className="flex flex-1 flex-col p-7">
                                    <h3 className="mb-3 text-2xl font-extrabold leading-snug">{profile.title}</h3>
                                    <p className="mb-6 text-lg leading-relaxed">{profile.desc}</p>
                                    <span className="mt-auto inline-flex min-h-[44px] items-center gap-3 text-base font-bold uppercase tracking-wider underline-offset-4 group-hover:underline">
                                        View sector <ButtonArrow />
                                    </span>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
