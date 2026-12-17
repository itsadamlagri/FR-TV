// app/sitemap.ts
import { MetadataRoute } from 'next';
import { CONSTANTS, STATIC_ROUTES } from '@/lib/seo';
import { blogPosts } from '@/lib/blog';
import { channelsData } from '@/lib/channels-data';

// Seules les pages indexables figurent ici. « lastmod » n’est indiqué que lorsqu’une
// vraie date existe (articles de blog) ; les pages statiques n’en ont pas.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = CONSTANTS.SITE_URL;

  const staticPages = Object.entries(STATIC_ROUTES)
    .filter(([, indexable]) => indexable)
    .map(([path]) => ({ url: path === '/' ? baseUrl : `${baseUrl}${path}` }));

  const channelPages = channelsData.map((category) => ({
    url: `${baseUrl}/chaines/${category.slug}`,
  }));

  const blogPostPages = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.date,
  }));

  return [...staticPages, ...channelPages, ...blogPostPages];
}
