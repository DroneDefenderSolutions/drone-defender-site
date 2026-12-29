import type { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/seo';

/* Everyone, AI crawlers included, may read the public pages */
export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: '*', allow: '/', disallow: '/documents/' },
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
