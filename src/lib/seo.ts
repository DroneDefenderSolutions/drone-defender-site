export const SITE_URL = 'https://www.dronedefender.solutions';
export const SITE_NAME = 'Drone Defender';

/* Title, description, canonical address and share text for one page */
export function pageMeta(path: string, title: string, description: string) {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: { type: 'website' as const, locale: 'en_GB', siteName: SITE_NAME, url: path, title: `${title} | ${SITE_NAME}`, description, images: ['/og.jpg'] },
    };
}
