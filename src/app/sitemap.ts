import type { MetadataRoute } from 'next';
export default function sitemap():MetadataRoute.Sitemap { return ['fr','en'].map(locale=>({url:`https://malthusnana.com/${locale}`,lastModified:new Date(),changeFrequency:'monthly',priority:1})); }
