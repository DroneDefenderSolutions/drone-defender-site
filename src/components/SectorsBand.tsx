import Link from 'next/link';
import { ButtonArrow, container, h2, redButton, sectionPad } from './ui';

const sectors = [
    { name: 'Critical Infrastructure', id: 'cni' },
    { name: 'Correctional Facilities', id: 'correctional' },
    { name: 'Police and Law Enforcement', id: 'police' },
    { name: 'Private Estates', id: 'estates' },
    { name: 'Airports and FBOs', id: 'aviation' },
    { name: 'Corporate Security', id: 'corporate' },
];

/* A way into the sectors page from the main pages */
export default function SectorsBand() {
    return (
        <section aria-label="Sectors served" className={`bg-[#F4F6F9] ${sectionPad}`}>
            <div className={container}>
                <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <h2 className={`${h2} text-primary-navy`}>Sectors We Serve</h2>
                    <Link href="/sectors" className={redButton}>
                        View all sectors <ButtonArrow />
                    </Link>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {sectors.map((sector) => (
                        <li key={sector.id}>
                            <Link href={`/sectors#${sector.id}`} className="group flex h-full min-h-[96px] items-center justify-between gap-4 bg-primary-navy px-6 py-5 text-xl font-bold leading-snug text-white transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:bg-[#1D4ED8] lg:text-2xl">
                                {sector.name}
                                <ButtonArrow />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
