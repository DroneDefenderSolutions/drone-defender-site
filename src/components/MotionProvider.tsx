'use client';

import { MotionConfig } from 'framer-motion';

// Visitors who ask their device for reduced motion get fades, not movement
export default function MotionProvider({ children }: { children: React.ReactNode }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
