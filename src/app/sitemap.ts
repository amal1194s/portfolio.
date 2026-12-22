import type { MetadataRoute } from 'next';
import { projects, siteMeta } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const workRoutes = projects.map((project) => ({
    url: `${siteMeta.siteUrl}/work/${project.slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: siteMeta.siteUrl,
      lastModified: new Date(),
    },
    ...workRoutes,
  ];
}
