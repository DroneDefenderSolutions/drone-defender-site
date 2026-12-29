import { container, sectionPad } from '../ui';

export default function Discretion() {
    return (
        <section className={`bg-primary-navy text-center text-white ${sectionPad}`}>
            <div className={container}>
                <h2 className="mb-8 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">Discretion and Integrity</h2>
                <p className="mx-auto mb-10 max-w-[52ch] text-xl leading-relaxed text-slate-100 lg:text-2xl">
                    Experience anchored in confidential operations, legal awareness and disciplined evidence handling. Your security posture is treated with the highest classification.
                </p>
                <p className="mx-auto inline-block max-w-[34ch] bg-white px-8 py-5 text-2xl font-bold leading-snug text-primary-navy lg:text-3xl">
                    Operational trust built through disciplined practice.
                </p>
            </div>
        </section>
    );
}
