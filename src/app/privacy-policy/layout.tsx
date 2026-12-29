import { pageMeta } from '../../lib/seo';

export const metadata = {
    ...pageMeta('/privacy-policy', "Privacy Policy", "How Drone Defender handles personal information."),
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
