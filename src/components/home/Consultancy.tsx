import Link from 'next/link';
import SplitSection from '../SplitSection';
import { ButtonArrow, redButton } from '../ui';

export default function Consultancy() {
    return (
        <SplitSection
            title="Consultancy at the Highest Standard"
            imageSrc="/images/2026/framework.webp"
            imageAlt="Technicians setting up detection sensors on a rooftop"
            imagePosition="right"
        >
            <p>
                Independent threat assessments, strategic design and technical guidance for counter UAS within critical environments. All guidance is grounded on proven operational experience:
            </p>
            <ul className="!mt-8 space-y-4">
                {['Governance aligned threat assessment', 'Strategic layered defence design', 'Evidence disciplined procedure'].map((item) => (
                    <li key={item} className="flex items-center gap-4 text-xl font-bold leading-snug text-primary-navy sm:text-2xl">
                        <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center bg-green-700 text-white">
                            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[3]"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                        </span>
                        {item}
                    </li>
                ))}
            </ul>
            <div className="!mt-10">
                <Link href="/consultancy" className={redButton}>
                    Explore consultancy <ButtonArrow />
                </Link>
            </div>
        </SplitSection>
    );
}
