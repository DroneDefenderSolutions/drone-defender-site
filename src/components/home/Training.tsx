import Link from 'next/link';
import SplitSection from '../SplitSection';
import { ButtonArrow, redButton } from '../ui';

export default function Training() {
    return (
        <SplitSection title="Training for Operational Readiness" imageSrc="/images/2026/home-training.webp" imageAlt="An operator with a map tablet watching a drone">
            <p>
                Structured training for police, correctional facilities, and private security teams. We bridge the gap between technology deployment and tactical decision making. Global delivery is provided in partnership with BLD, an established provider of specialist training to law enforcement and security agencies.
            </p>
            <dl className="!mt-8 space-y-5">
                {[
                    { t: 'Operator Training', d: 'Hands-on detection interpretation and immediate action drills.' },
                    { t: 'Command Briefings', d: 'Structured decision making for all levels of commanders.' },
                    { t: 'Private Security', d: 'Discreet protection protocols for high-net-worth residences.' },
                ].map((item) => (
                    <div key={item.t} className="relative pl-8">
                        <span aria-hidden="true" className="absolute left-0 top-2 h-4 w-4 bg-blue-700" />
                        <dt className="text-xl font-bold leading-snug text-primary-navy sm:text-2xl">{item.t}</dt>
                        <dd className="mt-1">{item.d}</dd>
                    </div>
                ))}
            </dl>
            <div className="!mt-10">
                <Link href="/training" className={redButton}>
                    Explore training <ButtonArrow />
                </Link>
            </div>
        </SplitSection>
    );
}
