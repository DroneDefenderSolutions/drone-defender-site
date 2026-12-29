import { pageMeta } from '../../lib/seo';

export const metadata = {
    ...pageMeta('/portfolio', "Portfolio of Previous Work", "Access to the Drone Defender portfolio of previous work for access key holders."),
    robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
