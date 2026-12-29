'use client';

import { useEffect, useRef, useState } from 'react';

const PILLARS = [
    {
        title: 'Detect.',
        body: 'Early identification of unmanned aerial activity through layered sensing, pattern recognition, and environmental awareness. Focused on detection without assumption, escalation without alarmism.',
        sub: 'Detection is about visibility, not reaction.',
    },
    {
        title: 'Assess.',
        body: 'Rapid synthesis of signal data against established threat matrices. Distinguishing between benign neglect, amateur curiosity, and hostile intent with minimised latency.',
        sub: 'Context determines the countermeasure.',
    },
    {
        title: 'Defend.',
        body: 'Proportionate denial of airspace through kinetic and non-kinetic means. Execution of pre-authorised protocols ensuring compliance, safety, and neutralisation.',
        sub: 'Control the space, control the outcome.',
    },
];

/* Full-width columns. They take turns while on screen until someone hovers, focuses or taps; then they stay put. Phones show all three. */
export default function DoctrinePillars() {
    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(true);
    const [inView, setInView] = useState(false);
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.5 });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!playing || !inView) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 1023px)').matches) return;
        const timer = setInterval(() => setActive((i) => (i + 1) % PILLARS.length), 4000);
        return () => clearInterval(timer);
    }, [playing, inView]);

    const choose = (i: number) => {
        setActive(i);
        setPlaying(false);
    };

    return (
        <section ref={ref} aria-label="Detect, assess, defend" className="relative flex flex-col bg-[#050910] text-white lg:h-[clamp(540px,calc(100svh-90px),760px)] lg:flex-row">
            {PILLARS.map((pillar, i) => {
                const open = active === i;
                const name = pillar.title.replace('.', '');
                return (
                    <div
                        key={name}
                        onMouseEnter={() => choose(i)}
                        className={`relative overflow-hidden border-b border-white/20 transition-[flex-grow,background-color] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] last:border-b-0 motion-reduce:transition-none lg:min-w-0 lg:basis-0 lg:border-b-0 lg:border-r lg:last:border-r-0 ${open ? 'bg-red-700 lg:grow-[3]' : 'lg:grow lg:bg-primary-navy'} ${i === 1 ? 'max-lg:bg-primary-navy' : ''}`}
                    >
                        <button
                            type="button"
                            aria-expanded={open}
                            aria-label={`Show ${name}`}
                            onClick={() => choose(i)}
                            onFocus={() => choose(i)}
                            className={`absolute inset-0 hidden w-full items-center justify-center lg:flex ${open ? 'pointer-events-none opacity-0' : 'cursor-pointer'}`}
                        >
                            <span aria-hidden="true" className="rotate-180 text-7xl font-extrabold uppercase tracking-wider [writing-mode:vertical-rl] xl:text-8xl">{name}</span>
                            <span aria-hidden="true" className="absolute inset-x-0 bottom-8 mx-auto w-max border-2 border-white px-4 py-2 text-sm font-bold uppercase tracking-wider">Hover to view</span>
                        </button>
                        <div className={`px-6 py-12 transition-[opacity,visibility] duration-300 motion-reduce:transition-none lg:absolute lg:bottom-0 lg:left-0 lg:w-[min(60vw,720px)] lg:p-12 xl:p-16 ${open ? 'lg:visible lg:opacity-100 lg:delay-200' : 'lg:invisible lg:opacity-0'}`}>
                            <h2 className="mb-6 text-6xl font-extrabold uppercase leading-none tracking-tight sm:text-7xl xl:text-8xl">{pillar.title}</h2>
                            <p className="mb-6 max-w-[48ch] text-lg leading-relaxed xl:text-xl">{pillar.body}</p>
                            <p className="max-w-[40ch] text-xl font-bold xl:text-2xl">{pillar.sub}</p>
                        </div>
                    </div>
                );
            })}
            <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause the columns changing' : 'Play the columns in turn'}
                className="absolute right-4 top-4 z-10 hidden h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#050910] motion-reduce:!hidden lg:flex"
            >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-white">
                    <path d={playing ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5l11 7-11 7z'} />
                </svg>
            </button>
        </section>
    );
}
