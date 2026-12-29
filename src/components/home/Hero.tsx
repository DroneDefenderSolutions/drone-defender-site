'use client';

import { useState, useEffect, useRef } from 'react';
import ContactTrigger from '../ContactTrigger';
import { ButtonArrow, redButton } from '../ui';

export default function Hero() {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        // Visitors who ask for reduced motion see the still image and can press play
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.pause();
        // Autoplay can start before React attaches onPlay, so read the real state once
        setIsPlaying(!video.paused);
    }, []);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
        }
    };

    return (
        <section className="
            relative w-full overflow-hidden bg-[#050910]
            /* Mobile: Dynamic Viewport Height minus header */
            min-h-[calc(100svh-90px)]
            /* Tablet: Tighter than desktop */
            md:min-h-[600px]
            /* Desktop: fill the screen, grow if the video needs more */
            lg:min-h-[max(440px,calc(100vh-90px))]
        ">
            <div className="flex flex-col lg:min-h-[max(440px,calc(100vh-90px))]">
            <div className="flex flex-col lg:flex-row lg:flex-1">

                {/* Left Side: Content Box */}
                <div className="
                    w-full lg:w-[44%] xl:w-[40%] flex items-center justify-center lg:justify-end 
                    px-6 py-12 sm:py-16 md:py-20 lg:py-0 
                    z-20 order-1 lg:order-none
                ">
                    <div className="max-w-xl lg:mr-8">
                        <h1 className="text-white text-4xl sm:text-5xl md:text-5xl lg:text-[clamp(2.5rem,min(5vw,9.5vh),4.5rem)] font-bold tracking-tight leading-[0.95] mb-6 sm:mb-8 uppercase">
                            Counter-UAS <br />
                            Consultancy <br />
                            <span className="text-[#3B82F6]"> & Training</span>
                        </h1>

                        <p className="text-white text-base sm:text-lg md:text-lg lg:text-xl leading-relaxed mb-8 sm:mb-10 border-l-2 border-[#3B82F6] pl-6 max-w-md lg:max-w-none">
                            Independent consultancy and specialist training <br className="hidden sm:block" />
                            for high-risk environments.
                        </p>

                        <ContactTrigger className={redButton}>
                            Start Consultation <ButtonArrow />
                        </ContactTrigger>
                    </div>
                </div>

                {/* Right Side: video */}
                <div className="w-full lg:w-[56%] xl:w-[60%] flex flex-col justify-center order-2 lg:order-none">
                    {/* 16:9 to match the footage, so nothing is cropped at any screen size */}
                    <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-[#050910] lg:ml-auto lg:max-w-[calc((100vh-90px)*16/9)]">

                        <video
                            ref={videoRef}
                            src="/videos/drone-defender-hero.mp4?v=2"
                            poster="/videos/drone-defender-hero-poster.jpg?v=2"
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            onPlay={() => setIsPlaying(true)}
                            onPause={() => setIsPlaying(false)}
                            className="absolute inset-0 w-full h-full object-contain"
                        />

                        <button
                            type="button"
                            onClick={togglePlay}
                            aria-label={isPlaying ? 'Pause video' : 'Play video'}
                            className="absolute bottom-3 left-3 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
                        >
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                                {isPlaying ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" /> : <path d="M8 5l11 7-11 7z" />}
                            </svg>
                        </button>
                    </div>
                </div>

            </div>

            </div>
        </section>
    );
}
