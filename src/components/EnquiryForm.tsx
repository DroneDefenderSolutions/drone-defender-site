'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTACT_EMAIL } from '@/lib/contact-config';

interface EnquiryFormProps {
    /** The page the form was opened from, e.g. "/training". */
    page: string;
    /** The label of the button that opened it, e.g. "Start Consultation". */
    source: string;
    onClose: () => void;
}

const NEEDS = ['Consultancy', 'Training', 'Both', 'Something Else'];

const SITES = [
    'Critical Infrastructure',
    'Airport / Aviation',
    'Correctional Facility',
    'Corporate',
    'Private Estate / VIP',
    'Police / Government',
    'Other',
];

// Some mail apps truncate very long mailto links, so the message is capped.
const MESSAGE_MAX = 1500;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
    'w-full p-3 bg-soft-steel/30 border border-line-grey rounded text-text-body focus:border-primary-navy focus:outline-none transition-colors';
const labelClass = 'block text-sm font-medium text-primary-navy mb-2';
const primaryButtonClass =
    'px-8 py-3 min-h-[44px] bg-primary-navy text-white font-bold uppercase tracking-wider rounded shadow hover:bg-red-600 transition duration-300';
const backButtonClass = 'min-h-[44px] px-2 text-sm text-text-muted hover:text-primary-navy transition-colors';

const stepMotion = {
    initial: { opacity: 0, x: 16 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -16 },
    transition: { duration: 0.2 },
};

function optionClass(selected: boolean) {
    return `border rounded font-bold uppercase tracking-wider transition-colors duration-200 hover:bg-primary-navy hover:text-white hover:border-primary-navy ${
        selected ? 'bg-primary-navy text-white border-primary-navy' : 'border-line-grey text-primary-navy'
    }`;
}

// Pre-selects the likely answer. The visitor still sees the choice and can change it.
function needFromPage(page: string) {
    if (page.startsWith('/consultancy')) return 'Consultancy';
    if (page.startsWith('/training')) return 'Training';
    return '';
}

export default function EnquiryForm({ page, source, onClose }: EnquiryFormProps) {
    const [step, setStep] = useState(1);
    const [need, setNeed] = useState(needFromPage(page));
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [site, setSite] = useState('');
    const [message, setMessage] = useState('');
    const [urgent, setUrgent] = useState(false);
    const [error, setError] = useState('');
    const [mailtoHref, setMailtoHref] = useState('');

    const goTo = (next: number) => {
        setError('');
        setStep(next);
    };

    // Show the error and put the cursor in the field that needs fixing
    const fail = (text: string, fieldId: string) => {
        setError(text);
        document.getElementById(fieldId)?.focus();
    };

    const handleDetails = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return fail('Please enter your name.', 'enquiry-name');
        if (!EMAIL_REGEX.test(email.trim())) return fail('Please enter a valid email address.', 'enquiry-email');
        goTo(3);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return fail('Please add a short message.', 'enquiry-message');
        setError('');

        const subject = `${urgent ? '[URGENT] ' : ''}Website enquiry: ${need} - ${name.trim()}`;
        const body = [
            `Name: ${name.trim()}`,
            `Email: ${email.trim()}`,
            `Phone: ${phone.trim() || '-'}`,
            `Interested in: ${need}`,
            `Type of site: ${site || '-'}`,
            `Time sensitive: ${urgent ? 'Yes' : 'No'}`,
            '',
            message.trim().replace(/\r?\n/g, '\r\n'),
            '',
            `Sent from: ${page} (${source})`,
        ].join('\r\n');
        const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        setMailtoHref(href);
        window.location.assign(href);
    };

    if (mailtoHref) {
        return (
            <div className="text-center py-10" role="status">
                <h2 className="text-2xl font-bold text-primary-navy mb-3">Your enquiry is ready</h2>
                <p className="text-text-muted mb-6 max-w-md mx-auto">
                    Your email app should now be open with everything filled in. <strong>Just press send</strong> and we will be in touch.
                </p>
                <p className="text-sm text-text-muted mb-8">
                    Nothing opened?{' '}
                    <a href={mailtoHref} className="text-primary-navy underline">Try again</a>
                    {' '}or write to{' '}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary-navy underline break-words">{CONTACT_EMAIL}</a>.
                </p>
                <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2 min-h-[44px] border border-line-grey text-primary-navy font-semibold rounded hover:bg-soft-steel/50 transition-colors"
                >
                    Close Window
                </button>
            </div>
        );
    }

    return (
        <>
            <h2 className="text-3xl font-bold text-primary-navy mb-2 pr-10">Direct Enquiry</h2>
            <p className="text-text-muted mb-6">All enquiries are reviewed directly by the Principal Consultant.</p>

            <div className="flex items-center gap-2 mb-8" role="img" aria-label={`Step ${step} of 3`}>
                {[1, 2, 3].map((n) => (
                    <span
                        key={n}
                        className={`h-1 rounded-full transition duration-300 ${n === step ? 'w-10 bg-primary-navy' : 'w-5 bg-line-grey'}`}
                    />
                ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
                {step === 1 && (
                    <motion.div key="need" {...stepMotion}>
                        <p className="text-lg font-semibold text-primary-navy mb-4">What do you need help with?</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {NEEDS.map((option) => (
                                <button
                                    key={option}
                                    type="button"
                                    aria-pressed={need === option}
                                    onClick={() => {
                                        setNeed(option);
                                        goTo(2);
                                    }}
                                    className={`py-5 px-3 text-sm ${optionClass(need === option)}`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.form key="details" {...stepMotion} onSubmit={handleDetails} noValidate className="space-y-5">
                        <div>
                            <label htmlFor="enquiry-name" className={labelClass}>Your name</label>
                            <input id="enquiry-name" type="text" autoComplete="name" autoFocus value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
                        </div>
                        <div>
                            <label htmlFor="enquiry-email" className={labelClass}>Your work email</label>
                            <input id="enquiry-email" type="email" autoComplete="email" spellCheck={false} placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                        </div>
                        <div>
                            <label htmlFor="enquiry-phone" className={labelClass}>Phone (optional)</label>
                            <input id="enquiry-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
                        </div>
                        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
                        <div className="flex items-center justify-between pt-2">
                            <button type="submit" className={primaryButtonClass}>Next</button>
                            <button type="button" onClick={() => goTo(1)} className={backButtonClass}>Back</button>
                        </div>
                    </motion.form>
                )}

                {step === 3 && (
                    <motion.form key="message" {...stepMotion} onSubmit={handleSubmit} noValidate className="space-y-5">
                        <fieldset>
                            <legend className={labelClass}>What type of site is it? (optional)</legend>
                            <div className="flex flex-wrap gap-2">
                                {SITES.map((option) => (
                                    <button
                                        key={option}
                                        type="button"
                                        aria-pressed={site === option}
                                        onClick={() => setSite(site === option ? '' : option)}
                                        className={`min-h-[44px] px-3 text-xs ${optionClass(site === option)}`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </fieldset>
                        <div>
                            <label htmlFor="enquiry-message" className={labelClass}>How can we help?</label>
                            <textarea
                                id="enquiry-message"
                                rows={4}
                                maxLength={MESSAGE_MAX}
                                placeholder="I am reaching out because…"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className={`${inputClass} resize-none`}
                            />
                        </div>
                        <label className="flex items-center gap-3 text-sm text-text-muted">
                            <input type="checkbox" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} className="w-4 h-4" />
                            This matter is time sensitive
                        </label>
                        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
                        <div className="flex items-center justify-between pt-2">
                            <button type="submit" className={primaryButtonClass}>Send Enquiry</button>
                            <button type="button" onClick={() => goTo(2)} className={backButtonClass}>Back</button>
                        </div>
                    </motion.form>
                )}
            </AnimatePresence>
        </>
    );
}
