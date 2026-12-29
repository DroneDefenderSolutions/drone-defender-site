'use client';

import { ButtonArrow } from './ui';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import AnimatedNavLink from './AnimatedNavLink';
import EnquiryForm from './EnquiryForm';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [isContactOpen, setIsContactOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [contactSource, setContactSource] = useState('Enquire');

    const pathname = usePathname();
    const dialogRef = useRef<HTMLDivElement>(null);

    // While the enquiry pop-up is open: move focus into it, keep Tab inside, lock the page,
    // and hand focus back to the button that opened it on close
    useEffect(() => {
        if (!isContactOpen) return;
        const opener = document.activeElement as HTMLElement | null;
        const dialog = dialogRef.current;
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        dialog?.focus();

        const trap = (e: KeyboardEvent) => {
            if (e.key !== 'Tab' || !dialog) return;
            const items = dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, textarea');
            const first = items[0];
            const last = items[items.length - 1];
            const outside = !dialog.contains(document.activeElement) || document.activeElement === dialog;
            if (e.shiftKey && (outside || document.activeElement === first)) {
                e.preventDefault();
                last?.focus();
            } else if (!e.shiftKey && (outside || document.activeElement === last)) {
                e.preventDefault();
                first?.focus();
            }
        };
        window.addEventListener('keydown', trap);
        return () => {
            window.removeEventListener('keydown', trap);
            document.body.style.overflow = overflow;
            opener?.focus();
        };
    }, [isContactOpen]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsContactOpen(false);
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    useEffect(() => {
        const handleOpenContact = (e: Event) => {
            setContactSource((e as CustomEvent<string>).detail || 'Enquire');
            setIsContactOpen(true);
        };
        window.addEventListener('open-contact-modal', handleOpenContact);
        return () => window.removeEventListener('open-contact-modal', handleOpenContact);
    }, []);

    const navItems = [
        { name: 'Consultancy', href: '/consultancy' },
        { name: 'Training', href: '/training' },
    ];

    const handleEnquireClick = (e: React.MouseEvent) => {
        e.preventDefault();
        setContactSource('Enquire');
        setIsContactOpen(true);
    };

    const closeOverlay = () => setIsContactOpen(false);

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition duration-300 ${scrolled ? 'bg-primary-navy shadow-lg py-0' : 'bg-primary-navy py-0'
                    }`}
                style={{ height: '90px' }}
            >
                <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center z-10 pl-2 shrink-0"
                        scroll={true}
                        onClick={() => {
                            window.scrollTo({ top: 0, behavior: 'instant' });
                            setIsMenuOpen(false);
                        }}
                    >
                        <Image
                            src="/logos/drone-defender-white.png"
                            alt="Drone Defender"
                            width={350}
                            height={105}
                            className="h-[50px] sm:h-[65px] lg:h-[80px] w-auto transition"
                            priority
                        />
                    </Link>

                    {/* Center Navigation */}
                    <nav className="hidden lg:flex items-center gap-16 absolute left-1/2 transform -translate-x-1/2 h-full">
                        {navItems.map((item) => (
                            <AnimatedNavLink
                                key={item.href}
                                href={item.href}
                                label={item.name.toUpperCase()}
                            />
                        ))}
                    </nav>

                    {/* Enquire Button - Desktop only */}
                    <div className="hidden lg:flex items-center gap-4 z-10">
                        <button
                            onClick={handleEnquireClick}
                            className="btn-engage group flex items-center gap-2 px-8 py-3 text-base font-bold uppercase tracking-wider active:scale-[0.98]"
                        >
                            Enquire <ButtonArrow />
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden text-white p-2 z-50 min-h-[44px] min-w-[44px] flex items-center justify-center"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle Menu"
                        aria-expanded={isMenuOpen}
                    >
                        <div className="space-y-1.5 w-6">
                            <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                            <span className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                            <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                        </div>
                    </button>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-[#050910] z-40 transition-[opacity,visibility] duration-300 lg:hidden ${isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
                    }`}
            >
                <div className="flex flex-col items-center justify-center h-full gap-12 text-center p-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-white text-3xl font-bold uppercase tracking-[0.2em] transform transition active:scale-95"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <button
                        onClick={(e) => {
                            handleEnquireClick(e);
                            setIsMenuOpen(false);
                        }}
                        className="btn-engage px-12 py-4 text-xl font-bold uppercase tracking-wider active:scale-95"
                    >
                        Enquire
                    </button>
                </div>
            </div>

            {/* FULL PAGE CONTACT OVERLAY */}
            {isContactOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center">
                    <div
                        className="absolute inset-0 bg-deep-background/90 backdrop-blur-sm transition-opacity"
                        onClick={closeOverlay}
                    />
                    <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Enquiry form" className="focus:outline-none overscroll-contain relative w-full max-w-2xl bg-white rounded-lg shadow-2xl p-8 md:p-12 m-4 animate-fade-in-up overflow-y-auto max-h-[90vh]">
                        <button
                            onClick={closeOverlay}
                            aria-label="Close"
                            className="absolute top-6 right-6 text-text-muted hover:text-primary-navy transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <EnquiryForm page={pathname} source={contactSource} onClose={closeOverlay} />
                    </div>
                </div>
            )}
        </>
    );
}
