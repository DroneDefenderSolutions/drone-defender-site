import Image from 'next/image';
import ContactTrigger from './ContactTrigger';

export const container = 'mx-auto max-w-[1200px] px-6';
export const sectionPad = 'py-20 lg:py-28';
export const h2 = 'text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl';
export const lead = 'max-w-[60ch] text-lg leading-relaxed';
/* The one obvious action on any section (hover effect lives in globals.css) */
export const redButton =
    'btn-engage group inline-flex min-h-[60px] w-full items-center justify-center gap-3 px-10 text-base font-bold uppercase tracking-wider active:scale-[0.98] sm:w-auto';

export function ButtonArrow() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">
            <path d="M4 12h15M13 5l7 7-7 7" />
        </svg>
    );
}


/* One opening for every inner page: headline bottom-left, photograph behind if there is one */
export function PageHero({ title, intro, action, image, position = 'center', variant = 'photo', top = false }: {
    title: React.ReactNode;
    intro: string;
    action: string;
    image?: { src: string; alt: string };
    position?: string;
    /* 'split' = solid navy advisory panel beside the picture (consultancy); 'photo' = full-bleed picture */
    variant?: 'photo' | 'split';
    /* words over the sky at the top, when the subject of the picture sits low */
    top?: boolean;
}) {
    const heading = 'mb-6 max-w-[16ch] text-4xl font-bold uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-[clamp(3rem,min(5vw,10vh),4.5rem)]';
    if (variant === 'split' && image) {
        return (
            <section className="flex flex-col bg-primary-navy lg:min-h-[min(640px,calc(100svh-90px))] lg:flex-row">
                <div className="order-2 flex flex-col justify-center px-6 py-14 sm:px-12 lg:order-1 lg:w-[48%] lg:px-16">
                    <h1 className={`${heading} lg:!text-[clamp(2.5rem,min(4.2vw,9vh),4rem)]`}>{title}</h1>
                    <p className="mb-8 max-w-[46ch] text-lg leading-relaxed text-white">{intro}</p>
                    <div><ContactTrigger className={redButton}>{action} <ButtonArrow /></ContactTrigger></div>
                </div>
                <div className="relative order-1 aspect-[4/3] w-full sm:aspect-video lg:order-2 lg:aspect-auto lg:w-[52%]">
                    <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 1024px) 100vw, 52vw" className="object-cover" style={{ objectPosition: position }} />
                </div>
            </section>
        );
    }
    return (
        <section className={`relative flex min-h-[min(640px,calc(100svh-90px))] overflow-hidden bg-[#050910] ${top ? 'items-start max-sm:min-h-[620px]' : 'items-end'}`}>
            {image && (
                <>
                    <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
                    {/* Shade only behind the words: from the bottom on phones, from the left on wide screens */}
                    <div className={`absolute inset-0 ${top ? 'bg-gradient-to-b from-[#050910]/90 via-[#050910]/55 via-55% to-transparent to-80% lg:bg-gradient-to-br lg:from-[#050910]/90 lg:via-[#050910]/45 lg:via-35% lg:to-transparent lg:to-60%' : 'bg-gradient-to-t from-[#050910] via-[#050910]/65 to-transparent lg:bg-gradient-to-r lg:from-[#050910]/90 lg:via-[#050910]/45 lg:via-40% lg:to-transparent lg:to-70%'}`} />
                </>
            )}
            <div className={`${container} relative w-full ${top ? 'py-10 lg:py-12' : 'py-14 lg:py-20'}`}>
                <h1 className="mb-6 max-w-[16ch] text-4xl font-bold uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-[clamp(3rem,min(5vw,10vh),4.5rem)]">
                    {title}
                </h1>
                <p className="mb-8 max-w-[46ch] text-lg leading-relaxed text-white [text-shadow:0_1px_8px_rgba(5,9,16,0.7)]">{intro}</p>
                <ContactTrigger className={redButton}>{action} <ButtonArrow /></ContactTrigger>
            </div>
        </section>
    );
}

/* Ruled rows: scan the names down the left, read across */
export function Rows({ items, mark = 'bg-blue-700' }: { items: { title: string; desc: string }[]; mark?: string }) {
    return (
        <dl className="border-t-4 border-primary-navy">
            {items.map((item) => (
                <div key={item.title} className="group relative grid gap-3 border-b-2 border-primary-navy/25 py-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
                    <span aria-hidden="true" className="absolute -bottom-0.5 left-0 h-1 w-full origin-left scale-x-0 bg-blue-700 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-x-100 motion-reduce:transition-none" />
                    <dt className="flex gap-4 text-2xl font-bold leading-snug text-primary-navy">
                        <span aria-hidden="true" className={`mt-2 h-4 w-4 shrink-0 ${mark}`} />
                        {item.title}
                    </dt>
                    <dd className="max-w-[60ch] text-lg leading-relaxed text-slate-800">{item.desc}</dd>
                </div>
            ))}
        </dl>
    );
}

export function CtaBand({ title, text, action, tone = 'bg-primary-navy' }: { title: string; text: string; action: string; tone?: string }) {
    return (
        <section className={tone}>
            <div className={`${container} flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20`}>
                <div>
                    <h2 className={`${h2} mb-3 text-white`}>{title}</h2>
                    <p className={`${lead} text-slate-200`}>{text}</p>
                </div>
                <ContactTrigger className={`${redButton} shrink-0`}>{action} <ButtonArrow /></ContactTrigger>
            </div>
        </section>
    );
}
