import { pageMeta } from '../../lib/seo';

export const metadata = {
    ...pageMeta('/capability-statement', "Capability Statement", "Access to the Drone Defender capability statement for access key holders."),
    robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
