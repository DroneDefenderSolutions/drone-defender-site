import type { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
    return ['', '/consultancy', '/training', '/sectors', '/about', '/privacy-policy', '/terms-of-service'].map((path) => ({ url: `${SITE_URL}${path}` }));
}
