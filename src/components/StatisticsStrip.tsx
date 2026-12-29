import { container } from './ui';

const stats = [
    { value: '50+', label: 'Systems Assessed', desc: 'Active and passive radars, Kinetic, Radio Frequency Jamming and Cyber-take-over solutions' },
    { value: '30+', label: 'Years Operational Experience', desc: 'Operational expertise across law enforcement and high security CUAS operations' },
    { value: '24', label: 'Hour Response Window', desc: 'For time critical requests' },
];

export default function StatisticsStrip() {
    return (
        <section aria-label="In numbers" className="bg-red-700 text-white">
            <dl className={`${container} grid gap-10 py-14 md:grid-cols-3 md:gap-0 lg:py-20`}>
                {stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col md:border-l md:border-white/35 md:px-8 md:first:border-l-0 md:first:pl-0">
                        <dt className="order-2 mt-3 text-xl font-bold">{stat.label}</dt>
                        <dd className="order-1 text-7xl font-extrabold leading-none tabular-nums tracking-tight lg:text-8xl">{stat.value}</dd>
                        <dd className="order-3 mt-2 max-w-[34ch] text-base leading-relaxed text-red-50">{stat.desc}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
