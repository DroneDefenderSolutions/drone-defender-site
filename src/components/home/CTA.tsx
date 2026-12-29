import Link from 'next/link';
import ContactTrigger from '../ContactTrigger';
import { ButtonArrow } from '../ui';

const panel = 'group flex w-full flex-col items-start justify-center gap-4 px-6 py-14 text-left transition-colors duration-200 sm:px-12 lg:min-h-[340px] lg:px-16 lg:py-20';
const title = 'max-w-[16ch] text-4xl font-extrabold leading-[1.05] tracking-tight lg:text-5xl';
const action = 'mt-3 inline-flex min-h-[56px] items-center gap-3 px-8 text-base font-bold uppercase tracking-wider';

/* Two full-width choices; each whole half is the button */
export default function CTA() {
    return (
        <section aria-label="Get in touch" className="bg-primary-navy">
            <div className="grid lg:grid-cols-2">
                <ContactTrigger data-source="Speak with the Lead Advisor" className={`${panel} bg-red-700 text-white hover:bg-red-800`}>
                    <span className={title}>Speak with the Lead Advisor</span>
                    <span className="text-lg leading-relaxed">A few short questions about your site and what you need.</span>
                    <span className={`${action} bg-white text-red-800`}>Start a conversation <ButtonArrow /></span>
                </ContactTrigger>
                <ContactTrigger data-source="Request capability statement" className={`${panel} bg-primary-navy text-white hover:bg-primary-navy-soft`}>
                    <span className={title}>Our Capability Statement</span>
                    <span className="text-lg leading-relaxed">Shared on request with qualified partners and agencies.</span>
                    <span className={`${action} border-2 border-white group-hover:bg-white group-hover:text-primary-navy`}>Request a copy <ButtonArrow /></span>
                </ContactTrigger>
            </div>
            <p className="border-t border-white/25 px-6 py-4 text-center text-base text-white">
                Already have an access key?{' '}
                <Link href="/capability-statement" className="font-bold underline underline-offset-4 hover:text-red-200">Open the capability statement</Link>
            </p>
        </section>
    );
}
