import { pageMeta } from '../../lib/seo';

export const metadata = {
    ...pageMeta('/terms-of-service', "Terms of Service", "The terms for using the Drone Defender website."),
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
