'use client';

import React from 'react';

interface ContactTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
}

export default function ContactTrigger({ className, children, onClick, ...props }: ContactTriggerProps) {
    return (
        <button
            onClick={(e) => {
                window.dispatchEvent(new CustomEvent('open-contact-modal', { detail: e.currentTarget.dataset.source ?? e.currentTarget.textContent?.trim() }));
                if (onClick) onClick(e);
            }}
            className={className}
            {...props}
        >
            {children}
        </button>
    );
}
