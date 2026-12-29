import React from 'react';
import Image from 'next/image';
import { h2 } from './ui';

interface SplitSectionProps {
    imageSrc: string;
    imageAlt: string;
    imagePosition?: 'left' | 'right';
    title: string;
    children: React.ReactNode;
}

export default function SplitSection({ imageSrc, imageAlt, imagePosition = 'left', title, children }: SplitSectionProps) {
    return (
        <section className="bg-white">
            <div className="flex flex-col lg:flex-row">
                <div className={`relative aspect-[4/3] w-full sm:aspect-video lg:aspect-auto lg:min-h-[560px] lg:w-1/2 ${imagePosition === 'right' ? 'lg:order-2' : ''}`}>
                    <Image src={imageSrc} alt={imageAlt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                </div>
                <div className="flex w-full flex-col justify-center px-6 py-16 sm:px-12 lg:w-1/2 lg:px-16 xl:px-24">
                    <h2 className={`${h2} mb-6 max-w-[18ch] text-primary-navy`}>{title}</h2>
                    <div className="max-w-[56ch] space-y-5 text-lg leading-relaxed text-slate-800 [&_p]:!text-lg [&_p]:!font-normal [&_p]:!text-slate-800">{children}</div>
                </div>
            </div>
        </section>
    );
}
